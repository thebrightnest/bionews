import { getDb, getMonitorSources } from '../db/index';
import { ADAPTERS } from './scrapers/adapters';
import { upsertEvent } from './upsert';

export interface MonitorRunSummary {
  ranAt: string;
  sourcesChecked: number;
  inserted: number;
  updated: number;
  errors: number;
  details: Array<{
    source: string;
    status: 'ok' | 'error';
    message: string;
    eventsFound: number;
  }>;
}

export async function runAllMonitors(): Promise<MonitorRunSummary> {
  const db = getDb();
  const sources = getMonitorSources().filter((s) => s.enabled === 1);
  const ranAt = new Date().toISOString();

  let inserted = 0;
  let updated = 0;
  let errors = 0;
  const details: MonitorRunSummary['details'] = [];

  for (const src of sources) {
    const adapter = ADAPTERS[src.adapter];
    if (!adapter) {
      const msg = `No adapter registered for "${src.adapter}"`;
      db.prepare(
        'UPDATE monitor_sources SET last_run_at = ?, last_status = ?, last_message = ? WHERE id = ?'
      ).run(ranAt, 'error', msg, src.id);
      errors++;
      details.push({ source: src.name, status: 'error', message: msg, eventsFound: 0 });
      continue;
    }

    try {
      const result = await adapter(src.name, src.url);
      for (const ev of result.events) {
        const res = upsertEvent(ev);
        if (res.action === 'inserted') inserted++;
        if (res.action === 'updated') updated++;
      }

      db.prepare(
        'UPDATE monitor_sources SET last_run_at = ?, last_status = ?, last_message = ?, events_found = ? WHERE id = ?'
      ).run(ranAt, 'ok', result.message, result.events.length, src.id);

      details.push({
        source: src.name,
        status: 'ok',
        message: result.message,
        eventsFound: result.events.length,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      db.prepare(
        'UPDATE monitor_sources SET last_run_at = ?, last_status = ?, last_message = ? WHERE id = ?'
      ).run(ranAt, 'error', msg, src.id);
      errors++;
      details.push({ source: src.name, status: 'error', message: msg, eventsFound: 0 });
    }
  }

  return {
    ranAt,
    sourcesChecked: sources.length,
    inserted,
    updated,
    errors,
    details,
  };
}
