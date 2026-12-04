---
name: Ribo (BioNews Europe)
description: "Bioengineering, translated. A ribosome-inspired visual system pairing lilac/violet/ink editorial clarity with amber mRNA ribbons and coral amino-acid accents."
colors:
  lilac: "#7F77DD"
  violet: "#534AB7"
  ink: "#26215C"
  mrna-amber: "#EF9F27"
  amino-coral: "#D85A30"
  mist: "#EEEDFE"
  haze: "#AFA9EC"
  coral-light: "#F0997B"
  page-light: "#FBFAFF"
  surface-white: "#FFFFFF"
  text-light: "#1C1838"
  muted-light: "#5E5A78"
  line-light: "#E4E1F5"
  dont-red: "#B4232C"
  page-dark: "#14112B"
  surface-dark: "#1D1940"
  text-dark: "#F1EFFC"
  muted-dark: "#B3AED6"
  line-dark: "#332E5E"
typography:
  display:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  editorial:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0em"
  body:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  xs: "4px"
  sm: "8px"
  md: "14px"
  lg: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "28px"
  xl: "72px"
components:
  button-primary:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
  button-secondary:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  chip-codon:
    backgroundColor: "{colors.mrna-amber}"
    textColor: "{colors.text-light}"
    rounded: "{rounded.xs}"
    padding: "2px 6px"
  chip-amino:
    backgroundColor: "{colors.amino-coral}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.xs}"
    padding: "2px 6px"
---

# Design System: Ribo (BioNews Europe)

## Overview

**Creative North Star: "The Ribosome Translator"**

Ribo (*"Bioengineering, translated."*) is built around a single biological metaphor: the ribosome reads genetic code and translates it into working protein. Every visual element in the system—from the split two-subunit wordmark to the wavy mRNA section dividers and coral amino-acid beads—embodies that translation from raw scientific literature into clear, human knowledge for the next generation of biologists.

Replacing the earlier green/botanical palette, Ribo sets itself apart from conventional green-and-blue science branding through a disciplined purple architecture (`lilac`, `violet`, and deep `ink`) paired with `mrna-amber` for code and `amino-coral` for output. This guideline governs the **Web App & Directory** (Astro conference directory, filters, Leaflet map, `/monitor`), the **Editorial Blog & Weekly Newsletter**, and **Social & Visual Templates** (`1080×1350` and `1080×1920`), alongside the authoritative SVG logo family in `docs/brand/logos/`.

**Key Characteristics:**
- Clean purple-tinted off-white ground (`#FBFAFF`) and crisp white cards (`#FFFFFF`) with `1px solid #E4E1F5` borders (plus full dark-mode parity on `#14112B` / `#1D1940`)
- Three-voice typography: `IBM Plex Sans` for headlines and body, `Newsreader Italic` for taglines and editorial quotes, and `IBM Plex Mono` for labels, DOIs, and biological sequences
- Three signature graphic motifs derived directly from the logo: the wavy amber **mRNA ribbon**, coral **amino-acid beads** (lists in threes, like codons), and **The Cut** two-tone split display heading
- Strictly flat, unshadowed surfaces—drop shadows, glows, and green brand mash-ups are explicitly prohibited
- Nine-variant SVG logo system (`docs/brand/logos/`) generated from a single geometry via `docs/brand/build-logos.mjs`

## Colors

Purple does the talking: roughly **60%** white or mist (`#FFFFFF` / `#EEEDFE`), **25%** purples (`#7F77DD` / `#534AB7`), **10%** ink (`#26215C`), and **5%** amber and coral (`#EF9F27` / `#D85A30`).

### Primary
- **Lilac** (`lilac`): Large subunit color, display accents, and `The Cut` upper half. (`3.8:1` on white—use for large headings `24px+` and graphics only.)
- **Violet** (`violet`): Small subunit color, interactive links, headings, `The Cut` lower half, and primary buttons with white text (`6.9:1` on white).
- **Ink** (`ink`): Deep indigo-purple for high-contrast body headings, dark-mode surfaces, and reversed logo panels (`14.4:1` on white).

### Secondary
- **mRNA Amber** (`mrna-amber`): Genetic code, wavy section dividers, key-term underlines, progress bars, and codon highlights. (`2.2:1` on white—decoration and tinted highlights only on light surfaces; `6.6:1+` on `ink` in dark mode.)
- **Amino Coral** (`amino-coral`): Protein output, amino-acid bullet beads, calls to action, and urgent deadline indicators. (`3.9:1` on white—large text, icons, and beads only; never small body copy.)

### Tertiary
- **Haze** (`haze`) & **Coral Light** (`coral-light`): Dark-mode equivalents for `lilac` and `amino-coral` on `ink` / `surface-dark` (`6.6:1+` contrast).
- **Dont Red** (`dont-red`): Misuse indicators and critical error states (`#B4232C` on light, `#F28B8B` on dark).

### Neutral
- **Page Light** (`page-light`): Primary light-mode background (`#FBFAFF`).
- **Surface White** (`surface-white`): Card, input, and specimen surface (`#FFFFFF`).
- **Mist** (`mist`): Lavender-tinted secondary surface for callouts and badge backgrounds (`#EEEDFE`).
- **Text Light / Muted Light / Line Light**: Deep indigo body ink (`#1C1838`), secondary metadata (`#5E5A78`), and `1px` borders (`#E4E1F5`).
- **Dark Mode Neutrals**: `page-dark` (`#14112B`), `surface-dark` (`#1D1940`), `text-dark` (`#F1EFFC`), `muted-dark` (`#B3AED6`), `line-dark` (`#332E5E`).

### Named Rules
**The 60/25/10/5 Proportion Rule.** Keep 60% of every layout in white or mist, 25% in lilac/violet, 10% in deep ink, and 5% in mRNA amber and amino coral. Never let amber or coral dominate a page.

**The Contrast & No-Green Rule.** Never use `mrna-amber` for text on white (`2.2:1`), and never use `amino-coral` for small body text (`3.9:1`). Never recolor the logo or primary UI in green—science branding defaults to green/blue, and Ribo owns purple.

## Typography

**Display & Body Font:** `IBM Plex Sans` (fallback: `system-ui, sans-serif`)
**Editorial Voice Font:** `Newsreader Italic` (fallback: `Georgia, serif`)
**Label & Sequence Font:** `IBM Plex Mono` (fallback: `ui-monospace, monospace`)

**Character:** Clear, modern, and unpretentious—like a friend who aced bioengineering. `IBM Plex Sans` anchors all UI and body reading, `Newsreader Italic` adds editorial warmth to taglines and quotes, and `IBM Plex Mono` frames DOIs, preprints, and codon sequences.

### Hierarchy
- **Display** (600 weight, `2.5rem` / 40px, `1.1` line-height, `-0.02em` tracking): Hero headlines and large editorial titles.
- **Headline** (600 weight, `1.875rem` / 30px, `1.2` line-height, `-0.01em` tracking): Major section headings (32px+ eligible for `The Cut` split treatment, max one per page).
- **Title** (600 weight, `1.125rem` / 18px, `1.2` line-height): Card titles, event names, and subsection headings.
- **Editorial** (400 italic weight, `1.75rem`–`2.125rem`, `1.2`–`1.3` line-height): Brand tagline (*"Bioengineering, translated."*), pull quotes, and editorial commentary in `Newsreader Italic`.
- **Body** (400 weight, `1rem` / 16px, `1.65` line-height, `64ch` max measure): Long-form explainers, newsletter prose, and event descriptions.
- **Label** (500 weight, `0.75rem` / 12px, `1.2` line-height, `+0.08em` tracking, uppercase): Section kickers, DOI strings, preprint tags, and tabular counts in `IBM Plex Mono`.

### Named Rules
**The Wordmark Isolation Rule.** The `ribo` wordmark is custom lettering and is **never** typed out in any font. Always render from `docs/brand/logos/*.svg` with a minimum clear space of half the x-height (height of the `"o"`) on every side.

## Layout

- **Web App & Directory:** Max-width `1040px`–`1280px` centered container with `24px`–`40px` horizontal padding and generous vertical rhythm (`72px` major section spacing). Navigation uses `ribo-logo-compact.svg` (min `80px` wide) or `ribo-symbol.svg` (`32px` min), paired with clean filter bars and split-pane directory/map views.
- **Editorial Blog & Weekly Newsletter:** `64ch` max reading measure on `#FBFAFF` (`#FFFFFF` cards) with wavy amber **mRNA ribbon** SVG dividers (`2.5px` stroke) between major sections and 3-item **amino-acid bead** lists.
- **Social & Visual Templates (`1080×1350` & `1080×1920`):** Use `#26215C` reversed ink panels (`ribo-logo-reversed.svg` or `ribo-logo-on-dark.svg`) or `#FBFAFF` / `#EEEDFE` light canvases, keeping half-x-height clear space around the mark and `The Cut` treatment on lead cover headlines.

## Elevation & Depth

Surfaces are **flat by default** (`1px solid #E4E1F5` in light mode, `1px solid #332E5E` in dark mode). Hierarchy comes from tonal stepping (`#FBFAFF` page → `#FFFFFF` card → `#EEEDFE` mist) and `3px` top accent bars on story columns (`lilac`, `amber`, `coral`).

### Named Rules
**The Zero-Shadow Rule.** Never apply drop shadows, outer glows, or blur effects to cards or logos. Depth is strictly tonal and border-driven.

## Shapes

Approachable, modern scientific geometry: smooth rounded containers paired with circular amino-acid beads and wavy mRNA paths.

- **Cards & Panels:** `16px` radius (`rounded-lg`) with `1px solid` borders.
- **Swatches & Tiles:** `14px` radius (`rounded-md`).
- **Buttons, Inputs & Ratio Bars:** `8px` radius (`rounded-sm`).
- **Inline Sequence Chips (`.codon`, `.aa`):** `4px` radius (`rounded-xs`) with subtle tinted fills (`amber` at 24% / `coral` at 18%).
- **Amino-Acid Beads & Loaders:** `9999px` full circles (`10px`–`12px` diameter) in `amino-coral` (`#D85A30` / `#F0997B` on dark).

## Components

### Buttons
- **Shape:** `8px` radius.
- **Primary:** `violet` (`#534AB7`) fill, `#FFFFFF` text, `10px 18px` padding, `IBM Plex Sans` 500/600 weight.
- **Hover / Focus:** Transitions to `ink` (`#26215C`) with a `2px` `lilac` focus-visible ring (`2px` offset).
- **Secondary:** `surface-white` (`#FFFFFF`) fill, `1px solid #E4E1F5` border, `ink` text; hovers to `mist` (`#EEEDFE`).

### Logo Lockups (`docs/brand/logos/`)
- **Primary / On-Dark:** `ribo-logo-primary.svg` (min `120px`), `ribo-logo-on-dark.svg` on `#26215C` ink.
- **Compact:** `ribo-logo-compact.svg` (no amino acids; navbars & footers, min `80px`).
- **Mono / Reversed:** `ribo-logo-mono-ink.svg` (print/stamps), `ribo-logo-mono-white.svg` (over photos/video), `ribo-logo-reversed.svg` (ink panel).
- **Symbol / App Icon / Favicon:** `ribo-symbol.svg` (min `32px`), `ribo-app-icon.svg`, `ribo-favicon.svg` (`16px`).

### Signature Graphic Elements
- **mRNA Ribbon Divider:** Full-width `14px`-tall wavy SVG path in `#EF9F27` (`2.5px` stroke) separating major sections.
- **Amino-Acid Bead List & Loader:** Unordered lists using `10px` `#D85A30` circular beads (grouped in threes); 4-dot staggered bounce loader (`@keyframes pop`, disabled under `prefers-reduced-motion`).
- **The Cut Heading:** Dual-clipped two-tone display title (`lilac` top 52%, `violet` bottom 40% with horizontal gap) at `32px+`, maximum once per page.
- **Codon / Amino Chips:** Inline `IBM Plex Mono` sequence tags (`4px` radius) tinted with amber (`24%`) or coral (`18%`).

### Cards / Containers
- **Corner Style:** `16px` radius.
- **Background:** `surface-white` (`#FFFFFF`) on `page-light` (`#FBFAFF`), or `surface-dark` (`#1D1940`) on `page-dark` (`#14112B`).
- **Border:** `1px solid #E4E1F5` (light) / `1px solid #332E5E` (dark).

### Mascot (`docs/brand/mascot/`)
- **What it is:** the logo's ribosome as a character. Lilac large subunit on top, violet small subunit below, amber mRNA between them, coral amino-acid chain out of the top.
- **Expressions map to content:** Reading (explainers, default), Big discovery (major results), Myth-busting (hype checks, preprint caveats), Polysome (events and conferences), Explaining (science-communication guides).
- **Rules:** no arms, legs, clothes or props; palette colours only (keep the white eyes on dark); never inside or next to the logo; off serious topics (patient harm, misconduct, deaths); minimum 48px tall, else use the symbol.
- **Where:** social posts and covers, newsletter section markers, empty states, loading screens, 404 pages, stickers and event badges. A 3D waving version lives in `docs/brand/mascot/ribo-hi-3d.html`.

### Voice & Editorial Copy
- **Persona:** *"A friend who aced bioengineering"* — curious, warm, precise, a little funny, zero gatekeeping.
- **Principles (brandbook §04):** plain international English for second-language readers (short sentences, no idioms, technical terms kept and explained once); conversational, not academic (first and second person, active voice); visual and mobile first (one idea per screen); honest about the work (failed experiments, doubts and careers, not only breakthroughs).
- **Rigour:** Lead with why it matters, cite exact numbers (*"In mice, 7 of 10 treated animals"*), and explicitly flag preprints (*"Preprint, not yet peer reviewed"*).
- **Naming:** `Ribo` (capital R) in prose, `ribo` (lowercase) in logo; never `RIBO`, `Ribo's site`, or `The Ribo`.

## Do's and Don'ts

### Do:
- **Do** generate logo variants only by editing `docs/brand/build-logos.mjs` and running `node docs/brand/build-logos.mjs`.
- **Do** maintain half-x-height clear space around every logo placement and respect minimum widths (`120px` primary, `80px` compact, `32px` symbol).
- **Do** use `ribo-logo-mono-white.svg` over photography, video, or busy backgrounds.
- **Do** pair `IBM Plex Mono` (`tabular-nums`) with explicit `PREPRINT` flags and primary DOIs.

### Don't:
- **Don't** swap the two subunits (the lighter `lilac` large subunit always sits on top), remove the cut, or move the mRNA ribbon outside the cut.
- **Don't** recolor the brand in green or create brand mash-ups—stay strictly within the Ribo purple/amber/coral palette.
- **Don't** stretch, squash, rotate, or add drop shadows/glows to the logo or UI cards.
- **Don't** use `mrna-amber` (`2.2:1`) or `amino-coral` (`3.9:1`) for small body text on white backgrounds.
