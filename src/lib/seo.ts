import type { BioEvent } from './types';

export const SITE_NAME = 'Ribo Europe';
export const DEFAULT_TITLE = 'Ribo Europe: Biology Conferences, Symposia & Deadlines';
export const DEFAULT_DESCRIPTION =
  'Live directory of European biology conferences, congresses, symposia and workshops, with abstract and registration deadlines, a map, and iCal/RSS feeds.';
export const DEFAULT_OG_IMAGE = '/og/og-default.png';
export const DEFAULT_OG_IMAGE_ALT =
  'Ribo Europe: European biology conferences, symposia and deadlines. Bioengineering, translated.';
export const THEME_COLOR = '#26215C';

const DESCRIPTION_MAX = 160;

/** Base URL used for canonical/OG links: the configured site, else the request origin. */
export function resolveSiteUrl(configured: URL | string | undefined, requestUrl: URL): URL {
  if (configured) return new URL('/', configured);
  return new URL('/', requestUrl.origin);
}

/** Absolute URL for a path (or pass-through for an absolute URL), without query or hash. */
export function absoluteUrl(pathOrUrl: string, base: URL): string {
  const url = new URL(pathOrUrl, base);
  url.search = '';
  url.hash = '';
  return url.href;
}

/** Collapse whitespace and trim to a search-snippet length on a word boundary. */
export function clampDescription(text: string, max = DESCRIPTION_MAX): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const trimmed = (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.–-]+$/, '');
  return `${trimmed}…`;
}

/** Page <title>: "Page — Ribo Europe", or the default home title. */
export function buildPageTitle(pageTitle?: string): string {
  if (!pageTitle) return DEFAULT_TITLE;
  return pageTitle.endsWith(SITE_NAME) ? pageTitle : `${pageTitle} — ${SITE_NAME}`;
}

/** Meta description for an event detail page. */
export function buildEventDescription(event: BioEvent): string {
  const where = [event.city, event.country].filter(Boolean).join(', ');
  const lead = `${event.event_type} in ${where}, ${event.start_date} to ${event.end_date}.`;
  return clampDescription(`${lead} ${event.description}`);
}

const ATTENDANCE_MODE: Record<BioEvent['format'], string> = {
  'In-person': 'https://schema.org/OfflineEventAttendanceMode',
  Online: 'https://schema.org/OnlineEventAttendanceMode',
  Hybrid: 'https://schema.org/MixedEventAttendanceMode',
};

type JsonLd = Record<string, unknown>;

function buildEventLocation(event: BioEvent): JsonLd | JsonLd[] {
  const place: JsonLd = {
    '@type': 'Place',
    name: event.venue ?? `${event.city}, ${event.country}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: event.city,
      addressCountry: event.country,
    },
  };
  if (event.lat !== null && event.lng !== null) {
    place.geo = { '@type': 'GeoCoordinates', latitude: event.lat, longitude: event.lng };
  }
  const virtual: JsonLd = { '@type': 'VirtualLocation', url: event.website_url };
  if (event.format === 'Online') return virtual;
  if (event.format === 'Hybrid') return [place, virtual];
  return place;
}

/** schema.org Event structured data for an event detail page. */
export function buildEventJsonLd(event: BioEvent, pageUrl: string, imageUrl: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: clampDescription(event.description, 500),
    startDate: event.start_date,
    endDate: event.end_date,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: ATTENDANCE_MODE[event.format],
    location: buildEventLocation(event),
    organizer: { '@type': 'Organization', name: event.organizer, url: event.website_url },
    image: [imageUrl],
    url: pageUrl,
    sameAs: event.website_url,
  };
}

/** schema.org WebSite structured data for the home page. */
export function buildWebsiteJsonLd(siteUrl: URL): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: 'Ribo',
    url: siteUrl.href,
    description: DEFAULT_DESCRIPTION,
    inLanguage: 'en',
  };
}

/** JSON for a <script type="application/ld+json"> body, safe against "</script>" breakouts. */
export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

export interface SitemapEntry {
  loc: string;
  lastmod?: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** sitemap.xml document for the given entries. lastmod is reduced to a YYYY-MM-DD date. */
export function buildSitemapXml(entries: SitemapEntry[]): string {
  const urls = entries
    .map((entry) => {
      const lastmod = entry.lastmod ? `<lastmod>${escapeXml(entry.lastmod.slice(0, 10))}</lastmod>` : '';
      return `  <url><loc>${escapeXml(entry.loc)}</loc>${lastmod}</url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** robots.txt: crawl pages, skip raw API responses, point at the sitemap. */
export function buildRobotsTxt(siteUrl: URL): string {
  return ['User-agent: *', 'Allow: /', 'Disallow: /api/', '', `Sitemap: ${absoluteUrl('/sitemap.xml', siteUrl)}`, ''].join('\n');
}
