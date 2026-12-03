import type { APIRoute } from 'astro';
import { queryEvents } from '../db/index';
import { absoluteUrl, buildSitemapXml, resolveSiteUrl, type SitemapEntry } from '../lib/seo';

export const GET: APIRoute = ({ site, url }) => {
  const siteUrl = resolveSiteUrl(site, url);
  const events = queryEvents();
  const latest = events.reduce((max, ev) => (ev.updated_at > max ? ev.updated_at : max), '');

  const entries: SitemapEntry[] = [
    { loc: absoluteUrl('/', siteUrl), lastmod: latest || undefined },
    { loc: absoluteUrl('/monitor', siteUrl) },
    ...events.map((ev) => ({ loc: absoluteUrl(`/events/${ev.slug}`, siteUrl), lastmod: ev.updated_at })),
  ];

  return new Response(buildSitemapXml(entries), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
};
