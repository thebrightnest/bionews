import * as cheerio from 'cheerio';
import { lookupEuropeanCity } from '../geo';
import type { EventFormat, EventType } from '../types';
import type { IncomingEvent } from '../upsert';

export async function fetchHtml(url: string, timeoutMs = 10000): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'BioNewsEuropeMonitor/1.0 (+https://github.com/bionews-europe)',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

export function inferDiscipline(text: string): string {
  const t = text.toLowerCase();
  if (/(genom|genetic|dna|sequencing|crispr|epigen)/.test(t)) return 'Genetics & Genomics';
  if (/(microbi|bacteri|virol|pathogen|antimicrobial|fungi)/.test(t)) return 'Microbiology';
  if (/(neuro|brain|synap|cognit|neural)/.test(t)) return 'Neuroscience';
  if (/(immun|vaccin|antibod|t-cell|cytokine)/.test(t)) return 'Immunology';
  if (/(bioinform|computational|data|ai|machine learning|single-cell|omics)/.test(t)) return 'Bioinformatics';
  if (/(ecolog|evolut|biodivers|climate|marine|plant)/.test(t)) return 'Ecology & Evolution';
  if (/(biotech|pharma|therapeutic|diagnostic|bioprocess)/.test(t)) return 'Biotechnology';
  if (/(cell|organoid|imaging|microscop|stem cell|tissue)/.test(t)) return 'Cell Biology';
  return 'Molecular Biology';
}

export function inferEventType(text: string): EventType {
  const t = text.toLowerCase();
  if (t.includes('congress')) return 'Congress';
  if (t.includes('symposium')) return 'Symposium';
  if (t.includes('workshop')) return 'Workshop';
  if (t.includes('course') || t.includes('training')) return 'Course';
  return 'Conference';
}

export function inferFormat(text: string): EventFormat {
  const t = text.toLowerCase();
  if (t.includes('hybrid')) return 'Hybrid';
  if (t.includes('online') || t.includes('virtual')) return 'Online';
  return 'In-person';
}

export function normalizeIsoDate(raw?: string | null): string | null {
  if (!raw) return null;
  const isoMatch = raw.match(/\d{4}-\d{2}-\d{2}/);
  if (isoMatch) return isoMatch[0];
  const parsed = Date.parse(raw);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toISOString().slice(0, 10);
  }
  return null;
}

export function extractJsonLdEvents(
  html: string,
  sourceName: string,
  sourceUrl: string,
  defaultOrganizer: string
): IncomingEvent[] {
  const $ = cheerio.load(html);
  const results: IncomingEvent[] = [];

  $('script[type="application/ld+json"]').each((_, el) => {
    const raw = $(el).text().trim();
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      const items = Array.isArray(parsed) ? parsed : parsed['@graph'] ? parsed['@graph'] : [parsed];
      for (const item of items) {
        if (!item || (item['@type'] !== 'Event' && !String(item['@type']).includes('Event'))) continue;
        const title = String(item.name || '').trim();
        const start = normalizeIsoDate(item.startDate);
        if (!title || !start) continue;

        const end = normalizeIsoDate(item.endDate) ?? start;
        const locName =
          typeof item.location === 'string'
            ? item.location
            : item.location?.address?.addressLocality ||
              item.location?.name ||
              item.location?.address?.addressCountry ||
              '';
        const countryRaw =
          typeof item.location === 'object' ? item.location?.address?.addressCountry || '' : '';

        const geo = lookupEuropeanCity(`${locName} ${countryRaw}`);
        if (!geo && !countryRaw) continue;

        const desc = String(item.description || title)
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 400);

        const organizer =
          typeof item.organizer === 'string'
            ? item.organizer
            : item.organizer?.name || defaultOrganizer;

        const combined = `${title} ${desc}`;
        results.push({
          title,
          organizer,
          description: desc || `${title} organized by ${organizer}.`,
          discipline: inferDiscipline(combined),
          event_type: inferEventType(combined),
          format: inferFormat(`${combined} ${item.eventAttendanceMode || ''}`),
          country: geo?.country || String(countryRaw || 'Europe'),
          city: geo?.city || String(locName || 'TBA'),
          venue: typeof item.location === 'object' ? item.location?.name ?? null : null,
          lat: geo?.lat ?? null,
          lng: geo?.lng ?? null,
          start_date: start,
          end_date: end,
          website_url: item.url ? new URL(String(item.url), sourceUrl).toString() : sourceUrl,
          source_name: sourceName,
          source_url: sourceUrl,
        });
      }
    } catch {
      // Ignore malformed JSON-LD blocks
    }
  });

  return results;
}
