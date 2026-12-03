import type { APIRoute } from 'astro';
import { getDashboardStats } from '../../db/index';

export const GET: APIRoute = async () => {
  try {
    const stats = getDashboardStats();
    return new Response(
      JSON.stringify({
        status: 'ok',
        db: 'connected',
        totalEvents: stats.totalEvents,
        timestamp: new Date().toISOString(),
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        status: 'error',
        error: err instanceof Error ? err.message : 'Database check failed',
        timestamp: new Date().toISOString(),
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
