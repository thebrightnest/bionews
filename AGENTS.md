# Ribo (BioNews Europe) — Agent Context

## Overview

The site is **Ribo Europe**, the events directory (the "Meet" pillar) of the Ribo brand; the codebase keeps its earlier name, BioNews Europe (`bionews`). It is a live directory and automated monitor of European biology conferences, congresses, symposia, and workshops. It combines an Astro 5 SSR web application, a SQLite-backed event store (`node:sqlite`), automated source scrapers, a Leaflet.js geographic map, and iCal/RSS/JSON syndication.

**Stack:** Astro 5 (`@astrojs/node`) + TypeScript (strict) + Tailwind CSS v4 + `node:sqlite` + Leaflet 1.9.4 + Cheerio
**Architecture:** SSR pages & JSON/iCal/RSS API routes (`src/pages/`) over a shared DB/scraper library (`src/db/`, `src/lib/`).

## Project Structure

```
src/
├── db/          # node:sqlite connection, queries, seed data
├── layouts/     # BaseLayout.astro (Ribo brand shell)
├── lib/         # format, geo, types, upsert, scrapers/
├── pages/       # index.astro, monitor.astro, events/[slug].astro, api/
├── scripts/     # CLI monitor runner
└── styles/      # global.css design tokens
tests/           # Node test runner suites (tsx --test)
docs/
├── CONVENTIONS.md
├── adr/         # Architecture Decision Records
└── references/  # On-demand task-specific guidelines
```

## Agent-Neutral Workflow State

`.agents/aet-config.json` configures the integration mode for the work queue (`git-refs` is the only task store). Use `aet configure --guided` to choose team mode (committed `.agents/aet-config.json`) or shadow mode (`~/.aet/{slug}/config.json`). Ensure `aet` is on `PATH` (`aet setup link` from the toolkit repo if needed).

## Layer Rules

- **Pages & API routes (`src/pages/`)** call `src/db/` and `src/lib/` helpers; never embed raw SQL in `.astro` templates.
- **Database (`src/db/`)** owns schema initialization and queries; uses `node:sqlite` (`DatabaseSync`).
- **Scrapers (`src/lib/scrapers/`)** normalize external HTML/JSON into typed event inputs and never throw unhandled across the batch.
- **Visual System:** All UI work must follow [DESIGN.md](DESIGN.md) and the [Ribo Brandbook](docs/brand/index.html) ("Bioengineering, translated.").

## Tooling Reference

| Task | Command |
| --- | --- |
| Run dev server | `make dev` (`npm run dev`) |
| Run tests | `make test` (`npm test`) |
| Lint (+ Astro a11y) | `make lint` (`npm run lint`) |
| Format (manual) | `make format` (`npm run format`) |
| Type check | `make type-check` (`npm run type-check`) |
| Security audit | `make security-audit` |
| Smoke check | `make smoke` |
| Full validation | `make validate` |
| Pre-commit hooks | `make hooks` (sets `core.hooksPath .githooks`) |

## AI Assistant Guardrails

### Forbidden
- Never add a dependency without explicit justification and lockfile update (`package-lock.json`)
- Never disable ESLint, `jsx-a11y`, or TypeScript strict rules (`@typescript-eslint/no-explicit-any: error`)
- Never write business/formatting logic without corresponding tests in `tests/`
- Never commit secrets, API keys, `.env`, or `data/*.db` files
- Never put formatting checks into `make validate` or pre-commit blocking gates

### Mandatory
- Always run `make validate` (`lint`, `type-check`, `test`) before claiming a task is complete
- Always verify `tsc --noEmit` passes (`astro/tsconfigs/strict` + `@types/node`)
- Always preserve accessibility attributes (semantic landmarks, `aria-current`, labels, keyboard focus)
- Always keep functions small and single-purpose; extract helpers rather than nesting

### Agentic Workflow Guardrails
- Produce a PRD (`docs/prds/`) before coding features >1 day of work; review `plan.md` before implementing
- **Design-to-implementation hard gate** — After design approval, confirm file scope before editing
- Clear context between planning and implementation; update `.agents/learnings.jsonl` after bugs/misalignments
- Authoritative validation commands live in `.agents/validation-commands.json`

## Context Budget
- Keep `AGENTS.md` under 200 lines; detailed rules live in `docs/references/`
- Load `docs/references/` docs only when working on the relevant task type
- Use subagents for broad codebase research (>50k tokens)

## Reference Docs (load on demand)

| Document | Load When |
| --- | --- |
| `docs/references/testing-strategy.md` | Writing or modifying tests |
| `docs/references/api-conventions.md` | Building or modifying API contracts |
| `docs/references/security-guidelines.md` | Working on auth, data, secrets, or dependencies |
| `docs/references/ui-conventions.md` | Building or modifying UI components |
| `docs/references/worktree-ship-hygiene.md` | Before `aet run` or `aet-ship` |
