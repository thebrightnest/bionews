import type { APIRoute } from 'astro';
import { buildRobotsTxt, resolveSiteUrl } from '../lib/seo';

export const GET: APIRoute = ({ site, url }) =>
  new Response(buildRobotsTxt(resolveSiteUrl(site, url)), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
