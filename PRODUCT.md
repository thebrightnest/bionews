# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary Users:** Early-career biologists, BSc/MSc/PhD students, and life-science researchers in Europe (including Portuguese-speaking students and researchers navigating European mobility, such as Daniela Rocha's own BSc-to-fellowship/PhD trajectory).
- **Secondary Users:** Science communicators, lab coordinators, and life-science educators tracking European symposia, workshops, summer schools, and funding/abstract deadlines.
- **Usage Scene:** Checking upcoming European conferences, filtering by discipline, country, or open abstract/early-bird deadlines, inspecting geographic distribution on a map, exporting calendar entries, and reading curated scientific digests or social summaries across desktop and mobile.

## Product Purpose

BioNews Europe is a live directory and automated monitor of biology-related conferences, congresses, symposia, summer schools, and workshops across Europe. It turns scattered institutional event pages into a single, filterable, deadline-aware discovery hub—paired with editorial science-communication surfaces (blog/weekly newsletter and social templates) that translate complex life-science topics and opportunities clearly.

Success means a researcher or student can find relevant European biology meetings in seconds, never miss an abstract or early-bird deadline, and subscribe via iCal, RSS, or JSON without friction.

## Positioning

Unlike generic event aggregators or static society calendars, BioNews Europe combines automated multi-source scraping and status monitoring with life-science-specific taxonomy (molecular biology, synthetic biology, genomics, microbiology, neuroscience, bioinformatics, ecology/evolution) and direct calendar/feed syndication (iCal, RSS, JSON API).

## Operating Context

- **Core Web Application (`src/`):** Astro 5 SSR/Node application with SQLite-backed event storage (`src/db/`), automated scrapers (`src/lib/scrapers/`), Leaflet.js interactive geographic map, multi-faceted filtering, and a live Monitor Status dashboard (`/monitor`).
- **Syndication & Integration:** `/api/events`, `/api/events.ics` (iCalendar), and `/rss.xml` feeds.
- **Extended Editorial & Social Surfaces:** Design guidelines also govern the connected editorial blog/weekly newsletter format (5-part structure: Header, Top Story, Quick Bites, Deep Dive, Upcoming Events & Opportunities) and 1080×1350 / 9:16 social templates.

## Capabilities and Constraints

- **Confirmed Capabilities:** Interactive directory and Leaflet map (`/`), automated source health monitor (`/monitor`), multi-criteria filtering (search query, discipline, country, deadline status, timeframe), iCal/RSS/JSON exports.
- **Technical Stack:** Astro 5, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), Leaflet 1.9.4, Cheerio, SQLite (`data/`).
- **Editorial & Scientific Rigor Constraints:** Accurate taxonomic/nomenclature conventions (italicized binomial species names, italicized gene symbols vs. roman proteins), explicit preprint caveats where applicable, and verifiable primary source links/DOIs.
- **Scope Boundary:** This product record governs **BioNews Europe** (the European biology events directory, monitor, and its associated editorial/social design system), distinct from standalone Portuguese-only student social channels unless explicitly bridged.

## Brand Commitments

- **Name & Brandbook:** **Ribo** (*"Bioengineering, translated."* — Brandbook v1.1 in `docs/brand/index.html`, Editor: Daniela Rocha), governing the BioNews Europe directory, editorial/newsletter surfaces, and social templates. Write `Ribo` (capital R) in running text and `ribo` (lowercase) in the logo; never `RIBO`, `Ribo's site`, or `The Ribo`.
- **Logo Assets:** Nine-variant SVG logo system in `docs/brand/logos/` generated from `docs/brand/build-logos.mjs`.
- **Positioning (Brandbook v1.1):** For a new generation of scientists and engineers (roughly under 35–40), Ribo explains the latest in bioengineering for health, lists the events worth attending in Europe, and shows how science can be told better. The promise is *Read, Meet, Tell*; this directory is the **Meet** pillar. Ribo covers the field worldwide; only the events are European.
- **Editorial Voice:** *"A friend who aced bioengineering"* — curious, warm, precise, a little funny, and accessible without gatekeeping. Plain international English for second-language readers; preprints always labelled.
- **Mascot:** Ribo the ribosome (`docs/brand/mascot/`), with expressions mapped to content types; the Polysome expression marks events.
- **Open brand decisions (from the brandbook):** lead product (newsletter or events directory first), whether BioNews stays a separate Portuguese-language brand, and a visible credibility/verification method. The directory's scope and copy ("European biology conferences") are not yet aligned with the bioengineering-for-health positioning.

## Evidence on Hand

- Live Astro codebase in `src/pages/index.astro`, `src/layouts/BaseLayout.astro`, `src/styles/global.css`, `src/lib/scrapers/`, and `src/db/seed.ts`.
- Ribo Brandbook v1.1 (`docs/brand/index.html`), logo generator (`docs/brand/build-logos.mjs`), SVG logo family (`docs/brand/logos/`), mascot set (`docs/brand/mascot/`), and web icons and share image (`docs/brand/build-web-assets.mjs`).
- Reference profile and editorial architecture in `/Users/pedrorocha/Downloads/daniela-profile-and-bionews-setup.md` (Daniela Gonçalves Rocha's scientific background, BioEvents Europe spec, and editorial/newsletter/social format structures).
- *Absences:* No live analytics data connected in this repo, and no custom photography assets committed yet.

## Product Principles

1. **Precision Over Noise:** Dates, locations, abstract deadlines, and source status must be scannable at a glance without decorative clutter.
2. **Scientific Credibility:** Typography, hierarchy, and terminology must honor life-science conventions (tabular numbers for deadlines/counts, clear taxonomic and source attribution).
3. **Deadline-First Utility:** Upcoming abstract, early-bird, and registration cutoffs are primary decision triggers and deserve clear visual priority.
4. **Open Syndication:** Every core view should remain effortlessly portable—via iCal, RSS, JSON, or shareable editorial/social formats.
5. **Cross-Surface Coherence:** The directory UI, long-form editorial/newsletter reading experience, and social cards should feel like one unmistakable scientific publication family.

## Accessibility & Inclusion

- Minimum WCAG AA contrast across all text, badges, map pins, and status indicators.
- Mobile-first legibility for newsletter and social reading contexts, alongside keyboard-accessible filtering and semantic landmarks (`<search>`, `<nav>`, `<main>`, `aria-current`) in the web app.
