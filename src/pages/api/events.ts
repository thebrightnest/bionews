import type { APIRoute } from 'astro';
import { queryEvents } from '../../db/index';

export const GET: APIRoute = ({ url }) => {
  const events = queryEvents({
    q: url.searchParams.get('q') ?? undefined,
    country: url.searchParams.get('country') ?? undefined,
    discipline: url.searchParams.get('discipline') ?? undefined,
    format: url.searchParams.get('format') ?? undefined,
    eventType: url.searchParams.get('eventType') ?? undefined,
    hasOpenDeadline: url.searchParams.get('openDeadlines') === 'true',
  });

  return new Response(JSON.stringify({ count: events.length, events }), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
