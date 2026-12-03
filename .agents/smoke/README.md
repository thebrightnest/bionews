# Smoke Checks

Session-level foundation checks for BioNews Europe. Run once per session via `make smoke`.

## What `checks.sh` Verifies
1. `npm run build` succeeds (Astro SSR + Vite bundle).
2. SQLite database initializes and seeds cleanly (`npx tsx src/db/seed.ts`).
3. Built server boots and responds `200` on `/api/health` and `/api/events`.
4. Records result to `.agents/smoke/last-run.json`.
