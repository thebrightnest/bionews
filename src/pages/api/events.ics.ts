import type { APIRoute } from 'astro';
import { getEventBySlug, queryEvents } from '../../db/index';
import { SITE_NAME } from '../../lib/seo';

function escapeIcs(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

function toIcsDate(iso: string): string {
  return iso.replace(/-/g, '');
}

export const GET: APIRoute = ({ url }) => {
  const slug = url.searchParams.get('slug');
  const events = slug ? [getEventBySlug(slug)].filter((e): e is NonNullable<typeof e> => e !== null) : queryEvents();

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${SITE_NAME}//Biology Events Monitor//EN`,
    'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:${SITE_NAME}: biology conferences`,
  ];

  for (const ev of events) {
    lines.push(
      'BEGIN:VEVENT',
      // Keep the old UID domain: changing it would duplicate events in subscribed calendars.
      `UID:${ev.slug}@bionews.europe`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
      `DTSTART;VALUE=DATE:${toIcsDate(ev.start_date)}`,
      `DTEND;VALUE=DATE:${toIcsDate(ev.end_date)}`,
      `SUMMARY:${escapeIcs(ev.title)}`,
      `LOCATION:${escapeIcs(`${ev.venue ? ev.venue + ', ' : ''}${ev.city}, ${ev.country}`)}`,
      `DESCRIPTION:${escapeIcs(`${ev.discipline} (${ev.format}) — ${ev.description}\n${ev.website_url}`)}`,
      `URL:${ev.website_url}`,
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');

  return new Response(lines.join('\r\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': slug ? `attachment; filename="${slug}.ics"` : 'inline; filename="ribo-europe.ics"',
    },
  });
};
