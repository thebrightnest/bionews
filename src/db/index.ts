import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import type { BioEvent, EventChange, EventFilterParams, MonitorSource } from '../lib/types';

const DB_DIR = path.resolve(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'bionews.db');

let _db: DatabaseSync | null = null;

export function getDb(): DatabaseSync {
  if (_db) return _db;

  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  _db = new DatabaseSync(DB_PATH);
  _db.exec('PRAGMA journal_mode = WAL;');
  _db.exec('PRAGMA foreign_keys = ON;');

  initSchema(_db);
  return _db;
}

function initSchema(db: DatabaseSync): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      organizer TEXT NOT NULL,
      description TEXT NOT NULL,
      discipline TEXT NOT NULL,
      event_type TEXT NOT NULL,
      format TEXT NOT NULL,
      country TEXT NOT NULL,
      city TEXT NOT NULL,
      venue TEXT,
      lat REAL,
      lng REAL,
      start_date TEXT NOT NULL,
      end_date TEXT NOT NULL,
      abstract_deadline TEXT,
      registration_deadline TEXT,
      website_url TEXT NOT NULL,
      source_name TEXT NOT NULL,
      source_url TEXT NOT NULL,
      content_hash TEXT NOT NULL,
      is_featured INTEGER DEFAULT 0,
      last_checked_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_events_start_date ON events(start_date);
    CREATE INDEX IF NOT EXISTS idx_events_country ON events(country);
    CREATE INDEX IF NOT EXISTS idx_events_discipline ON events(discipline);

    CREATE TABLE IF NOT EXISTS monitor_sources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      url TEXT NOT NULL,
      adapter TEXT NOT NULL,
      enabled INTEGER DEFAULT 1,
      last_run_at TEXT,
      last_status TEXT DEFAULT 'pending',
      last_message TEXT,
      events_found INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS event_changes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
      change_type TEXT NOT NULL,
      summary TEXT NOT NULL,
      detected_at TEXT NOT NULL
    );
  `);
}

export function queryEvents(filters: EventFilterParams = {}): BioEvent[] {
  const db = getDb();
  const clauses: string[] = [];
  const params: (string | number)[] = [];

  if (filters.q && filters.q.trim()) {
    const term = `%${filters.q.trim()}%`;
    clauses.push('(title LIKE ? OR organizer LIKE ? OR description LIKE ? OR city LIKE ? OR country LIKE ? OR discipline LIKE ?)');
    params.push(term, term, term, term, term, term);
  }

  if (filters.country && filters.country !== 'all') {
    clauses.push('country = ?');
    params.push(filters.country);
  }

  if (filters.discipline && filters.discipline !== 'all') {
    clauses.push('discipline = ?');
    params.push(filters.discipline);
  }

  if (filters.format && filters.format !== 'all') {
    clauses.push('format = ?');
    params.push(filters.format);
  }

  if (filters.eventType && filters.eventType !== 'all') {
    clauses.push('event_type = ?');
    params.push(filters.eventType);
  }

  if (filters.dateFrom) {
    clauses.push('end_date >= ?');
    params.push(filters.dateFrom);
  }

  if (filters.dateTo) {
    clauses.push('start_date <= ?');
    params.push(filters.dateTo);
  }

  if (filters.hasOpenDeadline) {
    const today = new Date().toISOString().slice(0, 10);
    clauses.push('(abstract_deadline >= ? OR registration_deadline >= ?)');
    params.push(today, today);
  }

  const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const sql = `SELECT * FROM events ${whereSql} ORDER BY is_featured DESC, start_date ASC`;

  const stmt = db.prepare(sql);
  return stmt.all(...params) as unknown as BioEvent[];
}

export function getEventBySlug(slug: string): BioEvent | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM events WHERE slug = ?').get(slug);
  return (row as unknown as BioEvent) ?? null;
}

export function getEventChanges(eventId?: number, limit = 25): EventChange[] {
  const db = getDb();
  if (eventId !== undefined) {
    return db
      .prepare(
        `SELECT ec.*, e.title as event_title, e.slug as event_slug
         FROM event_changes ec
         JOIN events e ON e.id = ec.event_id
         WHERE ec.event_id = ?
         ORDER BY ec.detected_at DESC
         LIMIT ?`
      )
      .all(eventId, limit) as unknown as EventChange[];
  }

  return db
    .prepare(
      `SELECT ec.*, e.title as event_title, e.slug as event_slug
       FROM event_changes ec
       JOIN events e ON e.id = ec.event_id
       ORDER BY ec.detected_at DESC
       LIMIT ?`
    )
    .all(limit) as unknown as EventChange[];
}

export function getFilterOptions(): {
  countries: string[];
  disciplines: string[];
  formats: string[];
  eventTypes: string[];
} {
  const db = getDb();
  const countries = (db.prepare('SELECT DISTINCT country FROM events ORDER BY country ASC').all() as { country: string }[]).map(
    (r) => r.country
  );
  const disciplines = (
    db.prepare('SELECT DISTINCT discipline FROM events ORDER BY discipline ASC').all() as { discipline: string }[]
  ).map((r) => r.discipline);
  const formats = (db.prepare('SELECT DISTINCT format FROM events ORDER BY format ASC').all() as { format: string }[]).map(
    (r) => r.format
  );
  const eventTypes = (
    db.prepare('SELECT DISTINCT event_type FROM events ORDER BY event_type ASC').all() as { event_type: string }[]
  ).map((r) => r.event_type);

  return { countries, disciplines, formats, eventTypes };
}

export function getMonitorSources(): MonitorSource[] {
  const db = getDb();
  return db.prepare('SELECT * FROM monitor_sources ORDER BY id ASC').all() as unknown as MonitorSource[];
}

export function getDashboardStats(): {
  totalEvents: number;
  countriesCount: number;
  openDeadlinesCount: number;
  activeSourcesCount: number;
} {
  const db = getDb();
  const today = new Date().toISOString().slice(0, 10);
  const totalEvents = (db.prepare('SELECT COUNT(*) as c FROM events').get() as { c: number }).c;
  const countriesCount = (db.prepare('SELECT COUNT(DISTINCT country) as c FROM events').get() as { c: number }).c;
  const openDeadlinesCount = (
    db
      .prepare('SELECT COUNT(*) as c FROM events WHERE abstract_deadline >= ? OR registration_deadline >= ?')
      .get(today, today) as { c: number }
  ).c;
  const activeSourcesCount = (
    db.prepare('SELECT COUNT(*) as c FROM monitor_sources WHERE enabled = 1').get() as { c: number }
  ).c;

  return { totalEvents, countriesCount, openDeadlinesCount, activeSourcesCount };
}
