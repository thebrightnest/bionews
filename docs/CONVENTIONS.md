# Ribo (BioNews Europe) — Engineering Conventions

## Directory Structure
- `src/pages/`: Astro SSR routes (`/`, `/monitor`, `/events/[slug]`, `/rss.xml`) and API endpoints (`src/pages/api/`).
- `src/layouts/`: Shared page shells (`BaseLayout.astro`).
- `src/db/`: SQLite schema, queries (`index.ts`), and seed data (`seed.ts`) using `node:sqlite`.
- `src/lib/`: Pure formatting/geo helpers, types, upsert logic, and automated source scrapers (`src/lib/scrapers/`).
- `src/scripts/`: Standalone CLI scripts (`run-monitor.ts`).
- `tests/`: Unit and integration tests executed with `tsx --test`.

## Naming & Code Style
- **Files:** `kebab-case.ts` for modules/scripts, `PascalCase.astro` for layouts/components, `*.test.ts` for tests.
- **Line length:** 100 characters max (Prettier-enforced via `make format`, non-blocking in `validate`).
- **Types:** Strict TypeScript (`astro/tsconfigs/strict`). No `any`; validate external scraped HTML/JSON at scraper boundaries.

## Database & Migrations
- Uses Node's built-in `node:sqlite` (`DatabaseSync`) with WAL mode in `data/`.
- Schema initialization is idempotent (`CREATE TABLE IF NOT EXISTS`) in `src/db/index.ts`. Dedicated migration tooling is intentionally omitted for this single-node SQLite store; additive schema changes must remain backward-compatible.

## Error Handling & Observability
- API routes return structured JSON with explicit HTTP status codes (`200`, `400`, `500`).
- `/api/health` verifies database connectivity for smoke checks and uptime probes.
- Scraper adapters catch per-source failures and record status/messages in `monitor_sources` rather than crashing the full monitor run.
