import * as cheerio from 'cheerio';
import { lookupEuropeanCity } from '../geo';
import type { IncomingEvent } from '../upsert';
import {
  extractJsonLdEvents,
  fetchHtml,
  inferDiscipline,
  inferEventType,
  inferFormat,
  normalizeIsoDate,
} from './base';

export interface AdapterResult {
  events: IncomingEvent[];
  message: string;
}

export type SourceAdapter = (sourceName: string, url: string) => Promise<AdapterResult>;

async function scrapeGenericEventsPage(
  sourceName: string,
  url: string,
  defaultOrganizer: string,
  defaultCity: string,
  defaultCountry: string
): Promise<AdapterResult> {
  const html = await fetchHtml(url);
  const jsonLd = extractJsonLdEvents(html, sourceName, url, defaultOrganizer);
  if (jsonLd.length > 0) {
    return {
      events: jsonLd,
      message: `Parsed ${jsonLd.length} structured JSON-LD event(s)`,
    };
  }

  const $ = cheerio.load(html);
  const discovered: IncomingEvent[] = [];
  const seenTitles = new Set<string>();

  $('article, .event, .event-card, .views-row, li').each((_, el) => {
    if (discovered.length >= 15) return;
    const block = $(el);
    const titleEl = block.find('h2, h3, h4, .title, a').first();
    const title = titleEl.text().replace(/\s+/g, ' ').trim();
    if (!title || title.length < 12 || title.length > 160 || seenTitles.has(title)) return;

    const text = block.text().replace(/\s+/g, ' ').trim();
    const timeEl = block.find('time').first();
    const dateRaw = timeEl.attr('datetime') || timeEl.text() || text;
    const start = normalizeIsoDate(dateRaw);
    if (!start) return;

    const href = block.find('a').first().attr('href');
    let websiteUrl = url;
    if (href) {
      try {
        websiteUrl = new URL(href, url).toString();
      } catch {
        websiteUrl = url;
      }
    }

    const geo = lookupEuropeanCity(text);
    seenTitles.add(title);

    discovered.push({
      title,
      organizer: defaultOrganizer,
      description: text.slice(0, 320),
      discipline: inferDiscipline(`${title} ${text}`),
      event_type: inferEventType(title),
      format: inferFormat(text),
      country: geo?.country ?? defaultCountry,
      city: geo?.city ?? defaultCity,
      lat: geo?.lat ?? null,
      lng: geo?.lng ?? null,
      start_date: start,
      end_date: start,
      website_url: websiteUrl,
      source_name: sourceName,
      source_url: url,
    });
  });

  return {
    events: discovered,
    message:
      discovered.length > 0
        ? `Extracted ${discovered.length} event(s) from HTML`
        : 'Reachable (200 OK); no new parseable upcoming event cards found',
  };
}

export const ADAPTERS: Record<string, SourceAdapter> = {
  embl: (name, url) => scrapeGenericEventsPage(name, url, 'EMBL', 'Heidelberg', 'Germany'),
  embo: (name, url) => scrapeGenericEventsPage(name, url, 'EMBO', 'Heidelberg', 'Germany'),
  febs: (name, url) => scrapeGenericEventsPage(name, url, 'FEBS', 'Maastricht', 'Netherlands'),
  fems: (name, url) => scrapeGenericEventsPage(name, url, 'FEMS', 'Delft', 'Netherlands'),
  elixir: (name, url) => scrapeGenericEventsPage(name, url, 'ELIXIR Europe', 'Cambridge', 'United Kingdom'),
};
