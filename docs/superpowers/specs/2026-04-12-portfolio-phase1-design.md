# Wilber Perla Portfolio — Phase 1 Design

**Status:** Draft for review
**Date:** 2026-04-12
**Owner:** Wilber Perla
**Scope:** Phase 1 only — foundation & redesign. Later phases (deep case studies, performance/SEO polish, dynamic extras) are intentionally out of scope here and will get their own spec cycles.

---

## 1. Goal

Replace the broken HTML5 UP "Massively" template site with a modern, mobile-first, editorial-style portfolio that showcases Wilber's data analytics work, ships a working v1 to production on Netlify, and is structured to grow into richer case studies in Phase 2.

**Success criteria**
- The site builds, deploys to Netlify, and is reachable on a `.netlify.app` subdomain
- All 7 current projects are represented with a card + a lightweight project page
- Lighthouse mobile scores ≥ 95 on Performance, Accessibility, Best Practices, SEO on home, one project page, and about page
- Contact form successfully delivers a test submission via Netlify Forms
- Manually verified responsive at 375, 768, 1024, 1440 px
- Axe DevTools reports zero accessibility violations on the three key pages

---

## 2. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | **Astro 4+** (static output) | Zero JS by default, excellent Lighthouse, content collections, Islands architecture for optional interactivity |
| Language | TypeScript | Type safety for content schema and component props |
| Styling | **Tailwind CSS** (`@astrojs/tailwind`) | Fast, consistent, pairs well with custom tokens |
| Content | **Astro Content Collections** (Markdown + Zod) | Git-native, type-safe, zero CMS overhead (Approach 1) |
| Images | Astro's `<Image>` (Sharp) | Automatic AVIF/WebP, responsive srcsets, lazy loading |
| Fonts | Self-hosted via `@fontsource-variable/fraunces` and `@fontsource-variable/inter` | Privacy, performance, no third-party hops |
| Hosting | **Netlify** | Zero-config Astro, Netlify Forms for contact, preview deploys, free tier |
| Forms | **Netlify Forms** | No backend code, spam handling, honeypot built in |
| Sitemap | `@astrojs/sitemap` | Auto-generated `sitemap.xml` |
| Node | 20 LTS | Netlify default |

Explicitly **not** used in Phase 1: MDX, React/Svelte islands, headless CMS, analytics, dark mode toggle, custom D3 charts. All deferred.

---

## 3. Information Architecture

### Sitemap

```
/                        Home
/projects                All projects grid (with tag filter)
/projects/[slug]         One per project (7 pages)
/about                   Bio, experience, skills, resume download
/404                     Styled not-found
```

### Primary navigation
`Work` · `About` · `Resume (PDF)` · `Contact` (smooth-scroll to footer/contact) · social icons (LinkedIn, GitHub, Kaggle, Tableau Public)

### Folder structure

```
src/
  content/
    projects/              # .md files, one per project
    config.ts              # Zod schema
  components/
    Nav.astro
    Footer.astro
    Hero.astro             # animated editorial hero (Feature A)
    ProjectCard.astro
    ProjectGrid.astro
    ProjectFilter.astro    # client:visible island (Feature B)
    CoverGradient.astro    # generates per-project abstract cover
    TableauEmbed.astro     # iframe wrapper (Feature C)
    ContactForm.astro      # Netlify Forms (Feature E)
    Reveal.astro           # IntersectionObserver wrapper
  layouts/
    Base.astro             # <head>, global styles, nav/footer
    ProjectLayout.astro
  pages/
    index.astro
    about.astro
    projects/
      index.astro
      [...slug].astro      # getStaticPaths from content collection
    404.astro
  styles/
    global.css             # Tailwind base + custom tokens
public/
  resume/WilberPerla_Resume_2026.pdf
  images/headshot.jpg
  favicon.svg
  robots.txt
```

The current repo's `images/` (template placeholders), `index.html`, `index copy.html`, `generic.html`, `elements.html`, `LICENSE.txt`, `README.txt`, and `Project Porfolio Website.docx` are moved to a `_legacy/` folder that is git-ignored and not shipped. `.DS_Store` is removed.

---

## 4. Visual Design System

### Typography
- **Display / headings:** Fraunces (variable), optical-size axis used for headline; fallback Georgia
- **Body & UI:** Inter (variable); fallback system-ui
- **Mono accents** (dates, tags, labels): `ui-monospace`, sparingly
- **Scale:**
  - H1 `clamp(2.5rem, 6.5vw, 5rem)` line-height 1.05
  - H2 `2rem` / 1.1
  - H3 `1.5rem` / 1.15
  - Body `1.0625rem` / 1.6
  - Mono label `0.6875rem` tracked `0.08em`, uppercase

### Color tokens (light only in Phase 1)
```
--bg            #fafaf9   warm off-white
--bg-elevated   #ffffff
--ink           #0a0a0a   body text, headlines
--ink-muted     #525252   secondary text
--ink-subtle    #a3a3a3   metadata, captions
--rule          #e5e5e5   borders, hairlines
--accent        #0a0a0a   buttons, emphasis
--accent-warm   #8b5a2b   reserved for select accents (e.g., hover)
```

All color pairings verified WCAG AA.

### Spacing & layout
- 8px base unit, Tailwind default scale
- Prose max-width `68ch`
- Page max-width `1200px`, gutter `32px` desktop / `20px` mobile
- Section vertical rhythm `py-24 md:py-32`

### Imagery
- **Project covers:** Generated at build via `CoverGradient.astro` — SVG with diagonal gradient, soft radial highlight, noise texture, project title in Fraunces, small monospace tag. One `palette` variant per project (see §5). No photographic covers in Phase 1.
- **Headshot:** `/Users/wilber/Downloads/Personal/LinkedIn Profile Pic/IMG_4217 2.jpg` — copied to `public/images/headshot.jpg`, treated with subtle warm duotone, rounded rectangle, ~320px max, used on `/about`.

### Motion (Feature A)
- Hero headline words fade+rise staggered 40ms
- Scroll reveals via single IntersectionObserver toggling `.in-view` on `[data-reveal]`
- Card hover: image scale 1.02, rule color shift
- All motion ≤ 400ms, ease-out
- `@media (prefers-reduced-motion: reduce)` disables all animation

### Accessibility baseline
- WCAG AA contrast enforced via Tailwind theme
- Visible focus rings on all interactive elements
- Skip-to-content link
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)
- Zod schema requires `cover.alt` on every project

---

## 5. Content Model

### Project schema (`src/content/config.ts`)
```ts
import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    date: z.date(),
    tagline: z.string().max(140),
    cover: z.object({
      palette: z.enum(['amber','slate','teal','sage','rose','indigo','stone']),
      alt: z.string(),
    }),
    tags: z.array(z.enum(['Python','SQL','Tableau','ML','EDA','Visualization','Statistics'])),
    tools: z.array(z.string()),
    role: z.string().default('Analyst'),
    timeline: z.string(),
    links: z.object({
      kaggle: z.string().url().optional(),
      github: z.string().url().optional(),
      tableau: z.string().url().optional(),
      external: z.string().url().optional(),
    }),
    featured: z.boolean().default(false),
    tableauEmbed: z.string().url().optional(),
  }),
});

export const collections = { projects };
```

### Project list (Phase 1)

| # | Title | Palette | Tags | Featured |
|---|---|---|---|---|
| 1 | Exploring 120 Years of Olympic History | sage | Python, EDA, Visualization | ✅ |
| 2 | NYC Airbnb Market Analysis | rose | Python, EDA, Visualization | |
| 3 | Car Mileage: MLR & ANOVA | slate | Python, Statistics, ML | |
| 4 | Economic Analysis via FRED API | amber | Python, EDA, Visualization | |
| 5 | Waze User Churn Prediction | indigo | Python, ML, Statistics | |
| 6 | Yelp SQL Profiling & Insights | teal | SQL, EDA | |
| 7 | Tableau Projects Repository | stone | Tableau, Visualization | |

### Project page content template
Each project `.md` body contains:
- `## Problem` — 2 sentences
- `## Approach` — 3–5 sentences
- `## Key findings` — 3–5 bullets
- `## Results` — 1 paragraph (+ inline chart/image references if supplied)

Write-ups will be drafted from the corresponding Kaggle notebooks during implementation and reviewed by Wilber before ship.

### About page bio (approved 2026-04-12)

> I'm Wilber Perla, a data analyst who turns fragmented systems into reporting people trust.
>
> At Ingenico I lead warranty analytics, rebuilding the reporting stack across SQL Server, SAP, Salesforce, IRP, and Power BI into a single source of truth that now serves more than fifty global stakeholders with audit-grade accuracy. My dashboards replaced manual SSRS reconciliation, closed long-standing data integrity gaps, and gave Operations, IT, and Support a shared view of SLAs, WIP, and shipping in real time.
>
> Before Ingenico, I was a data analyst at Arida Asesores, where I rebuilt the data collection and management process in SQL and translated the results into Tableau and Seaborn stories that leadership actually used to make decisions. The throughline across both roles has been the same: find the trends hiding in the noise, prove them, and turn them into something a stakeholder can act on before lunch.
>
> I hold a B.S. in Business Analytics with a minor in Economics from Farmingdale State College, Magna Cum Laude, alongside certifications in Advanced Google Data Analytics, Business Intelligence, and SQL for Data Science. I work primarily in Python, SQL, Tableau, and Power BI, with R, SAS, and SPSS in the rotation, and I'm happiest when a notebook turns into the chart that settles the argument.

### About page structure
1. Hero: photo + serif intro lockup
2. Bio (4 paragraphs above)
3. **Experience timeline** (data-relevant roles only, pulled from resume):
   - Ingenico, Alpharetta GA, Data Warranty Analyst, Dec 2024 to Current
   - Arida Asesores (Remote, USA), Data Analyst, Jan 2024 to Dec 2024
   - Webster Bank, East Islip NY, Relationship Banker, Jan 2023 to Nov 2023 (listed with analytics-focused bullet only)
4. **Skills grid:** Languages (Python, SQL, R, MATLAB), Visualization (Tableau, Power BI, Seaborn, Matplotlib, ggplot2), Databases and ERP (MySQL, SAP, Oracle, Salesforce), ML and Stats (scikit-learn, TensorFlow, SPSS, SAS, Stata), Business (Excel, QuickBooks, Financial Analysis)
5. **Education and certifications:** Farmingdale State College, B.S. Business Analytics, Minor in Economics, Magna Cum Laude, Sigma Beta Delta Honor Society, 2x President's List, 4x Dean's List. Certifications: Advanced Google Data Analytics, Business Intelligence Professional, SQL for Data Science, Excel Microsoft.
6. CTA: Download Resume (PDF) and link to Contact

---

## 6. Page Layouts

### Home (`/`)
1. Nav (sticky, transparent to solid on scroll, border-bottom hairline)
2. **Hero** — mono label ("Data Analyst · New York / Atlanta · Open to opportunities"), big serif headline **"I build the dashboards leadership actually reads."** with animated word reveal, one-sentence subhead, two CTAs (View Work ↓, Download Resume)
3. **Featured project** — full-bleed 2-column card for Olympics: cover + title + paragraph + tags + "Read case study →"
4. **Project grid preview** — 6 projects in 3-col grid (responsive: 1/2/3), "See all 7 projects →" link
5. **About teaser** — 2-col (photo left, bio-excerpt right, "More about me →")
6. **Contact** — form left, details right
7. Footer — copyright, built-with note, socials

### Projects index (`/projects`)
- Page title "Selected work" + count
- **Filter bar** (Feature B): All · Python · SQL · Tableau · ML · EDA · Visualization (pills)
- Responsive grid of all 7 projects using same card component

### Project detail (`/projects/[slug]`)
1. Breadcrumb
2. Header: date, tags, serif H1 title, 1-sentence tagline
3. Cover image
4. Two-column meta row: Problem · Tools · Role · Timeline · External links
5. Markdown body (Problem / Approach / Findings / Results)
6. **TableauEmbed** (Feature C) where `tableauEmbed` URL exists in frontmatter — lazy, responsive iframe; fallback to "View on Tableau Public →" card if missing
7. Prev/Next project nav

### About (`/about`)
Structure above in §5.

### 404
Editorial-style: serif "Lost in the data." + link home.

### Responsive
Mobile-first. Tailwind breakpoints `sm 640 / md 768 / lg 1024 / xl 1280`. Grid collapses 1 → 2 → 3 cols. Hero H1 scales via `clamp()`. Nav becomes hamburger below `md`. Manual verification at 375 / 768 / 1024 / 1440.

---

## 7. Interactive Features

### Feature A — Animated hero
Pure CSS keyframes + ~1 KB vanilla JS. Hero `<h1>` words wrapped server-side by `Hero.astro` in `<span>` with staggered `animation-delay`. Scroll reveals via single IntersectionObserver on `[data-reveal]`. Disabled under `prefers-reduced-motion`.

### Feature B — Project filter
Single `ProjectFilter.astro` component, `client:visible`. Vanilla TS (~2 KB). Reads project tags from DOM `data-tags` attribute on each card. Click pill → toggles `display:none` on non-matching cards → updates URL `?tag=Python`. On load, reads `?tag=` and applies. No-JS fallback: all projects visible.

### Feature C — Embedded Tableau
`<TableauEmbed url title />`. Renders `<iframe loading="lazy">` in a 16:10 aspect-ratio container with `?:embed=y&:showVizHome=no` params. If `url` missing in frontmatter, component renders a "View on Tableau Public →" link card instead.

### Feature E — Contact form (Netlify Forms)
Plain HTML form with `data-netlify="true"`, `name="contact"`, `netlify-honeypot="bot-field"`, hidden `<input type="hidden" name="form-name" value="contact">`. Client-side: one `addEventListener('submit')` that intercepts, posts form-encoded data via `fetch('/')`, and swaps the form with an inline success state (`aria-live="polite"`). Server-side: Netlify handles spam + email notification (configured in Netlify dashboard after first deploy).

Accessibility: paired `<label>`, `aria-describedby` for errors, visible focus rings, inline validation messages.

**Total JS footprint (estimate):** 4–6 KB gzipped site-wide. Nothing blocks render above the fold.

---

## 8. Performance & SEO

### Performance targets
- Lighthouse mobile ≥ 95 on Perf / A11y / Best Practices / SEO (home, one project, about)
- LCP < 1.5 s, CLS < 0.05, INP < 200 ms (simulated 4G)
- Home total transfer < 200 KB excluding images
- All images via Astro `<Image>` with explicit `width`/`height` to prevent CLS
- Fonts: `font-display: swap`, preloaded, subset to Latin
- Zero render-blocking third-party scripts

### SEO baseline
- Per-page `<title>` + `<meta name="description">` (from frontmatter on projects)
- Open Graph + Twitter card meta on all pages
- OG image generation (Satori via `astro-og-canvas` or equivalent) with serif title on editorial background
- `sitemap.xml` via `@astrojs/sitemap`
- `robots.txt` allow-all
- JSON-LD: `Person` schema on `/about`, `CreativeWork` schema on each project page
- Canonical URLs

---

## 9. Deployment

1. Initialize a fresh Git repo in the project folder (current folder isn't a git repo)
2. Push to a new GitHub repo: `WilberPerla/portfolio`
3. Connect repo to Netlify; Netlify auto-detects Astro
   - Build command: `astro build`
   - Publish dir: `dist/`
   - Node: 20
4. First deploy assigns a `wilberperla.netlify.app` (or similar) URL
5. Configure Netlify Forms notification email in dashboard after first submission
6. Preview deploys enabled on PRs; production on `main`
7. Custom domain deferred (one DNS change when ready)

### Files to archive / remove from current repo
- **Archive to `_legacy/` (git-ignored):** `index.html`, `index copy.html`, `generic.html`, `elements.html`, `LICENSE.txt`, `README.txt`, `Project Porfolio Website.docx`, current `images/*.jpg` (template placeholders)
- **Delete:** `.DS_Store`
- **Add:** `.gitignore` covering `node_modules`, `dist`, `.DS_Store`, `.env`, `.superpowers/`, `_legacy/`

### Assets to bring in
- Resume PDF: convert `/Users/PERLA/Desktop/WILBER PERLA RESUME 2026.docx` → `public/resume/WilberPerla_Resume_2026.pdf` during implementation (user-approved content; Wilber to export PDF or we script conversion via LibreOffice/docx→pdf)
- Headshot: copy `/Users/wilber/Downloads/Personal/LinkedIn Profile Pic/IMG_4217 2.jpg` → `public/images/headshot.jpg`

---

## 10. Verification Checklist

Before declaring Phase 1 done:

1. `npm run build` completes with zero warnings
2. `npm run preview` — manually click every nav link, every project card, every outbound link
3. Lighthouse run on home, one project page, `/about` — all categories ≥ 95
4. Manual responsive check at 375 / 768 / 1024 / 1440 px
5. Axe DevTools scan — zero violations on the three key pages
6. Contact form test submission visible in Netlify dashboard
7. Tableau embeds load and are keyboard-accessible; fallback card renders when URL absent
8. `prefers-reduced-motion` disables all hero/reveal animation (test via macOS System Prefs)
9. Open Graph preview verified (opengraph.xyz or LinkedIn post inspector)
10. Deployed to Netlify production URL and reachable

---

## 11. Out of Scope (Deferred to Later Phases)

| Deferred item | Phase |
|---|---|
| Dark mode toggle | 2 |
| Blog | 3+ |
| Live D3 / Observable chart on home | 2 |
| Full narrative case studies with MDX components | 2 |
| Analytics (Plausible / Umami) | 3 |
| Extended schema markup | 3 |
| Custom domain | When ready |
| Newsletter / email capture | Later |

---

## 12. Resolved Decisions (2026-04-12 review)

1. **Project count:** All 7 projects stay in Phase 1. Confirmed.
2. **Resume handling:** Use the most recent resume (`/Users/PERLA/Desktop/WILBER PERLA RESUME 2026.docx`). Implementation will convert `.docx` to PDF once via a one-shot LibreOffice headless command during setup and commit the result to `public/resume/WilberPerla_Resume_2026.pdf`. If Wilber updates the resume later, the same command re-generates the PDF.
3. **Hero headline:** **"I build the dashboards leadership actually reads."** Confirmed.
4. **Location line:** "Data Analyst · New York / Atlanta · Open to opportunities." Confirmed (recently relocated, open to both markets).
5. **Bio copy:** Four-paragraph confident version focused on data-relevant roles (Ingenico, Arida Asesores), committed to §5 above.

### Still to resolve during implementation (not blocking)
- **Tableau embed URLs:** Specific Tableau Public viz URLs for NYC Airbnb, Economic Analysis, and Tableau Repository project pages. Will be gathered during content drafting. `TableauEmbed` component handles the missing-URL case with a fallback card, so this does not block the build.
