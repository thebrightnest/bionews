import type { APIRoute } from 'astro';
import { runAllMonitors } from '../../lib/monitor';

export const POST: APIRoute = async () => {
  const summary = await runAllMonitors();
  return new Response(JSON.stringify(summary), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
