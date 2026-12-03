---
name: BioNews Europe
description: "A living European life-sciences conference index, editorial digest, and visual system inspired by Nordic botanical herbaria and specimen indices."
colors:
  lichen-slate: "#1A2421"
  chlorophyll-sage: "#2D6A4F"
  seafoam-tint: "#95D5B2"
  terracotta-wax: "#C84B31"
  terracotta-tint: "#FCEAE6"
  cobalt-citation: "#1D4ED8"
  archival-cotton: "#F7F5EF"
  herbarium-cream: "#EFECE3"
  specimen-white: "#FFFFFF"
  hairline-stone: "#D6D1C4"
  moss-muted: "#52605B"
  sage-wash: "#E6F0EB"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "2.375rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.005em"
  body:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "4px"
  md: "6px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.lichen-slate}"
    textColor: "{colors.archival-cotton}"
    rounded: "{rounded.xs}"
    padding: "10px 18px"
  button-primary-hover:
    backgroundColor: "{colors.chlorophyll-sage}"
  button-secondary:
    backgroundColor: "{colors.specimen-white}"
    textColor: "{colors.lichen-slate}"
    rounded: "{rounded.xs}"
    padding: "10px 16px"
  stamp-urgent:
    backgroundColor: "{colors.terracotta-tint}"
    textColor: "{colors.terracotta-wax}"
    rounded: "{rounded.xs}"
    padding: "4px 8px"
  tag-discipline:
    backgroundColor: "{colors.sage-wash}"
    textColor: "{colors.lichen-slate}"
    rounded: "{rounded.xs}"
    padding: "4px 8px"
---

# Design System: BioNews Europe

## Overview

**Creative North Star: "The Nordic Herbarium & Specimen Index"**

BioNews Europe treats European life-science discovery with the quiet authority of a curated botanical collection and the precision of a modern research index. Instead of generic light-gray SaaS cards or clinical hospital minimalism, the system pairs warm archival cotton grounds with deep lichen-slate structural framing, crisp 1px hairline rules, and high-contrast specimen tags that surface abstract deadlines and taxonomic disciplines at a glance.

This guideline governs three connected surfaces as one coherent publication family: the **Web App & Directory** (Astro conference directory, multi-facet filters, Leaflet map, and `/monitor` status dashboard), the **Editorial Blog & Weekly Newsletter** (5-part reading architecture with Top Story, Quick Bites, and Deep Dive), and **Social & Visual Templates** (1080×1350 Instagram cards, carousels, and 9:16 Reels). Across all three, typography and color do real informational work—separating editorial narrative from tabular scientific metadata.

**Key Characteristics:**
- Warm archival cotton ground paired with a committed deep lichen-slate navigation shell
- Editorial serif headings (`Newsreader`) contrasted against tabular monospace metadata (`IBM Plex Mono`)
- Flat, unshadowed surfaces structured by crisp 1px solid and dashed hairline dividers
- Terracotta-wax (`#C84B31`) reserved strictly for urgent abstract cutoffs, critical monitor alerts, and breaking-discovery callouts
- Scientific nomenclature discipline: italicized binomials (*Escherichia coli*), italicized genes (*TP53*), roman proteins (p53), and tabular-numeral countdowns

## Colors

A grounded botanical-archival palette where warm paper neutrals carry the workspace, deep forest-slate anchors navigation, chlorophyll-sage signals active/healthy states, and terracotta-wax marks deadline urgency.

### Primary
- **Lichen Slate** (`lichen-slate`): Primary structural ink, sticky top navigation bar background, primary action buttons, and active map pins.
- **Chlorophyll Sage** (`chlorophyll-sage`): Active navigation tabs, verified monitor health indicators, open early-bird statuses, and primary interactive focus states.
- **Seafoam Tint** (`seafoam-tint`): Muted accent reserved for subtle borders and secondary labels inside dark `lichen-slate` shells.

### Secondary
- **Terracotta Wax** (`terracotta-wax`): Urgent abstract deadline stamps (≤14 days), closing countdowns, degraded/error monitor states, and breaking-discovery social headers.
- **Terracotta Tint** (`terracotta-tint`): Soft warm wash behind urgent deadline stamps and alert callout boxes.

### Tertiary
- **Cobalt Citation** (`cobalt-citation`): Hyperlinked DOIs, primary literature citations, and external conference registration links.

### Neutral
- **Archival Cotton** (`archival-cotton`): Primary page canvas for the web directory, blog articles, and social card backgrounds.
- **Herbarium Cream** (`herbarium-cream`): Recessed surface for KPI metric tiles, Deep Dive analogy callouts, and secondary containers.
- **Specimen White** (`specimen-white`): Elevated card ground for conference entries, filter bars, and form inputs.
- **Hairline Stone** (`hairline-stone`): Crisp 1px structural borders, table rules, and dashed specimen card footers.
- **Moss Muted** (`moss-muted`): Secondary metadata, city/date captions, and inactive navigation labels.
- **Sage Wash** (`sage-wash`): Background tint for discipline taxonomy chips and verified status pills.

### Named Rules
**The Specimen Stamp Rule.** Terracotta-wax (`#C84B31`) is reserved exclusively for time-critical abstract deadlines, degraded monitor alerts, and breaking-discovery flags. Never use it for decorative icons or neutral buttons—its rarity makes urgency unmistakable.

**The Archival Ground Rule.** Never place pure `#000000` text on `#FFFFFF` across full pages. Anchor the reading and directory canvas in `archival-cotton` (`#F7F5EF`) with `lichen-slate` (`#1A2421`) ink to eliminate clinical glare during long research sessions.

## Typography

**Display Font:** `Newsreader` (fallback: `Georgia, serif`)
**Body Font:** `IBM Plex Sans` (fallback: `ui-sans-serif, system-ui, sans-serif`)
**Label/Mono Font:** `IBM Plex Mono` (fallback: `ui-monospace, SFMono-Regular, monospace`)

**Character:** Scholarly warmth meets laboratory precision. `Newsreader` brings the authority of a European scientific monograph to conference titles and Deep Dive essays, while `IBM Plex Sans` and `IBM Plex Mono` keep filters, dates, coordinates, and counts razor-sharp.

### Hierarchy
- **Display** (600 weight, `2.375rem` / 38px, `1.08` line-height, `-0.015em` tracking): Page hero titles on the directory, lead blog headlines, and Instagram cover headlines.
- **Headline** (600 weight, `1.5rem` / 24px, `1.2` line-height): Section headers, Top Story titles, and newsletter Deep Dive headings.
- **Title** (600 weight, `1.25rem` / 20px, `1.25` line-height): Individual conference card titles and Quick Bite item headers.
- **Body** (400 weight, `0.9375rem` / 15px web · `1rem` / 16px editorial, `1.55` line-height): Conference descriptions, newsletter prose (62–72ch max measure), and study-tip steps.
- **Label** (500 weight, `0.6875rem` / 11px, `1.2` line-height, `+0.08em` tracking, uppercase): Discipline tags, deadline stamps, KPI labels, and coordinate metadata. Always enable `font-variant-numeric: tabular-nums` on counts and dates.

### Named Rules
**The Taxonomic Precision Rule.** Italicize all binomial species names (*Felis catus*, *Escherichia coli*) and gene symbols (*TP53*, *cas9*) in `Newsreader` or `IBM Plex Sans` italic; keep protein names (p53, Cas9) roman. Set all deadline countdowns, KPI totals, and geographic coordinates in `IBM Plex Mono` with tabular numerals.

## Layout

- **Web App & Directory:** Max-width `1280px` centered container with `40px` desktop horizontal padding (`16px` mobile). Top `64px` sticky `lichen-slate` header → archival hero with right-aligned 4-column monospace KPI strip → 5-column filter bar (`2fr 1fr 1fr 1fr auto`) → split-pane workspace (`1.1fr` scrollable specimen card list on the left, `0.9fr` sticky Leaflet map on the right; stacks single-column below `1024px`).
- **Editorial Blog & Weekly Newsletter:** Single-column reading measure capped at `68ch` (`~680px`) on `archival-cotton` (`#F7F5EF`), structured into the 5-part editorial rhythm (Header & Metadata → Top Story → Quick Bites → Deep Dive with `herbarium-cream` *Analogia Prática* box → Upcoming Events & Opportunities). Email clients use a `600px` max-width table-safe container with minimum `15px` body copy.
- **Social & Visual Templates:** `1080×1350px` (4:5 portrait) for feed cards and 5–7 slide carousels, and `1080×1920px` (9:16) for Reels/Stories. Maintain a `72px` safe margin around all edges, placing the `IBM Plex Mono` category stamp at the top-left and source/DOI attribution in a `lichen-slate` footer bar.

## Elevation & Depth

This system is **flat by default**. Depth is communicated through surface value shifts (`archival-cotton` → `herbarium-cream` → `specimen-white`) and 1px hairline borders (`#D6D1C4`), never ambient drop shadows.

### Named Rules
**The Flat-By-Default Rule.** Cards, filter bars, and KPI tiles have zero `box-shadow` at rest. Interactive focus and hover states respond with border color shifts (`hairline-stone` → `chlorophyll-sage`) or crisp `2px` focus rings—never fuzzy elevation lifts.

## Shapes

Architectural, crisp geometry with minimal corner softening (`2px`–`4px` radius). Containers feel like physical index cards and mounted herbarium sheets rather than pillowy SaaS bubbles.

- **Cards & Containers:** `2px` radius (`rounded-xs`), `1px solid #D6D1C4` outer border, and `1px dashed #D6D1C4` internal divider above the metadata footer.
- **Inputs & Buttons:** `2px` radius with `1px solid #D6D1C4` strokes.
- **Specimen Tags & Stamps:** `2px` radius rectangular stamps with `1px` inset borders—never full-pill (`9999px`) badges, preserving the museum-label silhouette.

## Components

Components are tactile, crisp, and built around scannable metadata.

### Buttons
- **Shape:** Crisp rectangular (`2px` radius).
- **Primary:** `lichen-slate` (`#1A2421`) background, `archival-cotton` (`#F7F5EF`) text, `10px 18px` padding, `IBM Plex Sans` 500 weight.
- **Hover / Focus:** Transitions to `chlorophyll-sage` (`#2D6A4F`) with a `2px` solid `#2D6A4F` focus-visible ring (`2px` offset).
- **Secondary / Ghost:** `specimen-white` (`#FFFFFF`) background with `1px solid #D6D1C4` border and `lichen-slate` text; hovers to `herbarium-cream` (`#EFECE3`).

### Chips (Specimen Tags & Stamps)
- **Discipline Tag:** `sage-wash` (`#E6F0EB`) fill, `lichen-slate` text, `1px solid #B7D4C5` border, `IBM Plex Mono` `11px` uppercase.
- **Urgent Deadline Stamp:** `terracotta-tint` (`#FCEAE6`) fill, `terracotta-wax` (`#C84B31`) text, `1px solid #E5A99C` border, `IBM Plex Mono` `11px` uppercase.

### Cards / Containers
- **Corner Style:** `2px` radius.
- **Background:** `specimen-white` (`#FFFFFF`) on `archival-cotton` (`#F7F5EF`) ground.
- **Border:** `1px solid #D6D1C4` (`chlorophyll-sage` on hover/selection).
- **Internal Padding:** `16px 18px` with a `1px dashed #D6D1C4` separator above the footer row.

### Inputs / Fields
- **Style:** `specimen-white` or `#FAF8F3` fill, `1px solid #D6D1C4` border, `2px` radius, `8px 12px` padding.
- **Focus:** Border shifts to `chlorophyll-sage` (`#2D6A4F`) with a `2px` outer ring in `rgba(45, 106, 79, 0.2)`.

### Navigation
- **Style:** Full-width `64px` sticky `lichen-slate` (`#1A2421`) top bar with `2px solid #2D6A4F` bottom rule.
- **Active State:** `chlorophyll-sage` (`#2D6A4F`) fill with `1px solid #95D5B2` border and `archival-cotton` text.
- **Inactive State:** `#CBD5E1` text hovering to `#FFFFFF`.

### Signature Component: Specimen Event Card
- **Structure:** Top metadata row (left: uppercase discipline tag; right: urgent deadline stamp or open status) → `Newsreader` 20px conference title → `1px dashed #D6D1C4` rule → `IBM Plex Mono` 12px footer showing `City, Country · Dates` on the left and `Source · Verification Timestamp` on the right.
- **Editorial & Social Counterpart:** The same top-tag / serif-title / dashed-source-footer anatomy translates directly to `1080×1350` Instagram Discovery cards and Newsletter Top Story blocks.

## Do's and Don'ts

### Do:
- **Do** use `IBM Plex Mono` with `tabular-nums` for all event counts, deadline countdowns, and geographic coordinates.
- **Do** reserve `terracotta-wax` (`#C84B31`) strictly for closing abstract deadlines, critical monitor failures, and breaking-news headers.
- **Do** preserve the `1px dashed #D6D1C4` metadata footer separator on event cards, Deep Dive boxes, and social templates.
- **Do** maintain WCAG AA contrast (≥4.5:1) across all text on `archival-cotton`, `herbarium-cream`, and `lichen-slate`.

### Don't:
- **Don't** use generic `9999px` pill badges or heavy `box-shadow` drop shadows on cards.
- **Don't** place pure `#000000` ink on `#FFFFFF` backgrounds for full-page reading or directory layouts.
- **Don't** mix decorative illustrations or unverified claims into the directory or editorial templates without primary DOI/source attribution.
