import type { APIRoute } from 'astro';
import { queryEvents } from '../db/index';
import { SITE_NAME, resolveSiteUrl } from '../lib/seo';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = ({ site, url }) => {
  // Public origin, not the request origin (which is https://localhost behind the proxy).
  const origin = resolveSiteUrl(site, url).origin;
  const events = queryEvents().slice(0, 30);

  const items = events
    .map(
      (ev) => `
    <item>
      <title>${escapeXml(`${ev.title} (${ev.city}, ${ev.country})`)}</title>
      <link>${escapeXml(`${origin}/events/${ev.slug}`)}</link>
      <guid isPermaLink="true">${escapeXml(`${origin}/events/${ev.slug}`)}</guid>
      <pubDate>${new Date(ev.created_at).toUTCString()}</pubDate>
      <description>${escapeXml(`${ev.start_date} to ${ev.end_date} · ${ev.discipline} · ${ev.format}. ${ev.description}`)}</description>
    </item>`
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(`${SITE_NAME}: upcoming biology events`)}</title>
    <link>${escapeXml(origin)}</link>
    <description>Monitored biology conferences, congresses, and workshops across Europe.</description>
    <language>en</language>${items}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
