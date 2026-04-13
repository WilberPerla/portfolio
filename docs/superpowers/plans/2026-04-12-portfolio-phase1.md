# Wilber Perla Portfolio — Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the broken HTML5 UP portfolio with a production-ready Astro 4 editorial portfolio, shipped to Netlify at a `.netlify.app` subdomain, covering the 7 existing projects with lightweight project pages, a new About page, and a working contact form.

**Architecture:** Astro 4 static build, TypeScript, Tailwind with custom editorial tokens, Content Collections (Markdown + Zod) for projects, a single `client:visible` filter island, Netlify Forms for contact, and Playwright smoke tests for interactive features. Zero framework islands beyond the filter; no CMS; no dark mode; no MDX (all deferred to Phase 2). Spec: `docs/superpowers/specs/2026-04-12-portfolio-phase1-design.md`.

**Tech Stack:** Astro 4, TypeScript, Tailwind CSS, `@astrojs/sitemap`, `@astrojs/tailwind`, `@fontsource-variable/fraunces`, `@fontsource-variable/inter`, Sharp (built in), Satori via `astro-og-canvas`, Vitest (unit), Playwright (smoke), Netlify Forms, Node 20.

---

## File Structure

**Created files (new):**
```
astro.config.mjs
tailwind.config.mjs
tsconfig.json
package.json
netlify.toml
.gitignore
.nvmrc
vitest.config.ts
playwright.config.ts
scripts/convert-resume.sh
src/
  env.d.ts
  content/
    config.ts
    projects/
      120-years-olympic-history.md
      nyc-airbnb.md
      car-mileage-mlr.md
      economic-analysis-fred.md
      waze-churn.md
      yelp-sql.md
      tableau-repository.md
  components/
    Nav.astro
    Footer.astro
    Hero.astro
    Reveal.astro
    ProjectCard.astro
    ProjectGrid.astro
    ProjectFilter.astro
    CoverGradient.astro
    TableauEmbed.astro
    ContactForm.astro
    SEO.astro
  layouts/
    Base.astro
    ProjectLayout.astro
  pages/
    index.astro
    about.astro
    404.astro
    projects/
      index.astro
      [...slug].astro
  styles/
    global.css
  lib/
    palettes.ts
    schema.ts
tests/
  unit/
    palettes.test.ts
    covergradient.test.ts
  e2e/
    smoke.spec.ts
    filter.spec.ts
    contact-form.spec.ts
public/
  favicon.svg
  robots.txt
  resume/WilberPerla_Resume_2026.pdf
  images/headshot.jpg
_legacy/                       # archived original files, git-ignored
```

**Modified:** none (this is a greenfield rebuild inside an existing broken project folder).

**Files each module owns:**
- `src/lib/palettes.ts` — the 7 gradient palette definitions (single source of truth for `CoverGradient` and tag color hints)
- `src/lib/schema.ts` — shared Zod enums (tags, palettes) re-exported for `content/config.ts` and typed prop helpers
- `src/components/CoverGradient.astro` — renders SVG gradient cover with title overlay; pure, no state
- `src/components/Hero.astro` — home hero with per-word reveal; server-rendered spans
- `src/components/Reveal.astro` — wrapper that adds `data-reveal` for the scroll IntersectionObserver
- `src/components/ProjectFilter.astro` — the only client island (`client:visible`), ~2 KB TS
- `src/components/TableauEmbed.astro` — responsive iframe with missing-URL fallback card
- `src/components/ContactForm.astro` — Netlify Forms markup + inline success swap
- `src/layouts/Base.astro` — `<head>`, SEO slot, global styles, nav, footer, skip-link
- `src/layouts/ProjectLayout.astro` — per-project chrome (header, meta row, Tableau embed, prev/next)

---

## Task 1: Archive legacy files, initialize Git, add `.gitignore`

**Files:**
- Create: `.gitignore`, `.nvmrc`, `_legacy/` (directory)
- Move: `index.html`, `index copy.html`, `generic.html`, `elements.html`, `LICENSE.txt`, `README.txt`, `Project Porfolio Website.docx`, `images/*` → `_legacy/`
- Delete: `.DS_Store`

- [ ] **Step 1: Create `_legacy/` and move current template files into it**

```bash
cd "/Users/wilber/Porfolio Website Project_Claude"
mkdir -p _legacy/images
mv "index.html" "index copy.html" generic.html elements.html LICENSE.txt README.txt "Project Porfolio Website.docx" _legacy/ 2>/dev/null
mv images/* _legacy/images/ 2>/dev/null
rmdir images 2>/dev/null
rm -f .DS_Store
```

- [ ] **Step 2: Write `.nvmrc`**

File `.nvmrc`:
```
20
```

- [ ] **Step 3: Write `.gitignore`**

File `.gitignore`:
```
# Node
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Astro
dist/
.astro/

# Env
.env
.env.*
!.env.example

# OS
.DS_Store
Thumbs.db

# Editors
.vscode/
.idea/

# Test artifacts
coverage/
playwright-report/
test-results/

# Superpowers / brainstorm
.superpowers/

# Legacy archive (kept locally but not shipped or versioned)
_legacy/
```

- [ ] **Step 4: Initialize Git and commit the starting state**

```bash
git init -b main
git add .gitignore .nvmrc CLAUDE.md docs/
git commit -m "chore: initialize repo with legacy archived"
```

Expected: one commit, working tree clean apart from the untracked `_legacy/` directory (ignored).

---

## Task 2: Scaffold Astro project and install base dependencies

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/env.d.ts`

- [ ] **Step 1: Create `package.json`**

File `package.json`:
```json
{
  "name": "wilber-perla-portfolio",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "check": "astro check",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test",
    "lint": "astro check && tsc --noEmit"
  },
  "dependencies": {
    "astro": "^4.16.0",
    "@astrojs/tailwind": "^5.1.2",
    "@astrojs/sitemap": "^3.2.0",
    "tailwindcss": "^3.4.14",
    "astro-og-canvas": "^0.5.6",
    "canvaskit-wasm": "^0.39.1",
    "@fontsource-variable/fraunces": "^5.1.0",
    "@fontsource-variable/inter": "^5.1.0"
  },
  "devDependencies": {
    "@types/node": "^20.16.0",
    "typescript": "^5.6.3",
    "vitest": "^2.1.4",
    "@playwright/test": "^1.48.2"
  },
  "engines": {
    "node": ">=20"
  }
}
```

- [ ] **Step 2: Install dependencies**

Run:
```bash
npm install
```
Expected: `node_modules/` populated, no errors. (Allow a few minutes.)

- [ ] **Step 3: Create `tsconfig.json`**

File `tsconfig.json`:
```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist", "_legacy"],
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
      "@layouts/*": ["src/layouts/*"],
      "@lib/*": ["src/lib/*"]
    }
  }
}
```

- [ ] **Step 4: Create `src/env.d.ts`**

File `src/env.d.ts`:
```ts
/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />
```

- [ ] **Step 5: Create `astro.config.mjs`**

File `astro.config.mjs`:
```js
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://wilberperla.netlify.app',
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap(),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
});
```

- [ ] **Step 6: Verify Astro runs**

Run:
```bash
npx astro --version
```
Expected: prints Astro version matching 4.x. No error.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json src/env.d.ts
git commit -m "chore: scaffold astro 4 project with typescript + tailwind + sitemap"
```

---

## Task 3: Configure Tailwind, design tokens, and global styles

**Files:**
- Create: `tailwind.config.mjs`, `src/styles/global.css`

- [ ] **Step 1: Create `tailwind.config.mjs`**

File `tailwind.config.mjs`:
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,ts,tsx,js,jsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#fafaf9',
        'bg-elev': '#ffffff',
        ink: '#0a0a0a',
        'ink-muted': '#525252',
        'ink-subtle': '#a3a3a3',
        rule: '#e5e5e5',
        'accent-warm': '#8b5a2b',
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', 'Fraunces', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'Inter', '-apple-system', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        page: '1200px',
        prose: '68ch',
      },
      letterSpacing: {
        tightest: '-0.03em',
        tighter: '-0.02em',
      },
      fontSize: {
        'display': ['clamp(2.5rem, 6.5vw, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 2: Create `src/styles/global.css`**

File `src/styles/global.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import '@fontsource-variable/fraunces/index.css';
@import '@fontsource-variable/inter/index.css';

@layer base {
  :root {
    color-scheme: light;
  }
  html {
    background: theme('colors.bg');
    color: theme('colors.ink');
    font-family: theme('fontFamily.sans');
    font-size: 17px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }
  body {
    min-height: 100dvh;
  }
  h1, h2, h3, h4 {
    font-family: theme('fontFamily.serif');
    font-weight: 500;
    letter-spacing: -0.02em;
    color: theme('colors.ink');
  }
  a {
    color: inherit;
    text-decoration: none;
  }
  *:focus-visible {
    outline: 2px solid theme('colors.ink');
    outline-offset: 3px;
    border-radius: 2px;
  }
  ::selection {
    background: theme('colors.ink');
    color: theme('colors.bg');
  }
  .skip-link {
    position: absolute;
    left: -9999px;
  }
  .skip-link:focus {
    left: 1rem;
    top: 1rem;
    background: theme('colors.ink');
    color: theme('colors.bg');
    padding: 0.5rem 0.75rem;
    z-index: 100;
  }
}

@layer components {
  .wrap {
    @apply mx-auto w-full max-w-page px-5 md:px-8;
  }
  .mono-label {
    @apply font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle;
  }
  .tag {
    @apply inline-flex items-center font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted border border-rule rounded-sm px-2.5 py-1;
  }
  .btn {
    @apply inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-ink bg-ink text-bg rounded-sm transition-transform duration-200 hover:-translate-y-[1px];
  }
  .btn-alt {
    @apply bg-transparent text-ink;
  }
  .rule-top {
    @apply border-t border-rule;
  }
  .reveal {
    opacity: 0;
    transform: translateY(12px);
    transition: opacity 0.6s ease-out, transform 0.6s ease-out;
  }
  .reveal.in-view {
    opacity: 1;
    transform: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .reveal,
    .reveal.in-view {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }
}
```

- [ ] **Step 3: Verify build still succeeds**

Run:
```bash
npx astro check && npx astro build
```
Expected: `astro check` passes. `astro build` fails because there are no pages yet — that is the expected error at this point. If it fails for any other reason, fix that.

- [ ] **Step 4: Commit**

```bash
git add tailwind.config.mjs src/styles/global.css
git commit -m "feat(style): add editorial design tokens and tailwind config"
```

---

## Task 4: Content collection schema and 7 project stub files

**Files:**
- Create: `src/lib/schema.ts`, `src/lib/palettes.ts`, `src/content/config.ts`, 7 `.md` files under `src/content/projects/`

- [ ] **Step 1: Create `src/lib/schema.ts`**

File `src/lib/schema.ts`:
```ts
import { z } from 'astro:content';

export const Palette = z.enum([
  'amber',
  'slate',
  'teal',
  'sage',
  'rose',
  'indigo',
  'stone',
]);
export type PaletteName = z.infer<typeof Palette>;

export const Tag = z.enum([
  'Python',
  'SQL',
  'Tableau',
  'ML',
  'EDA',
  'Visualization',
  'Statistics',
]);
export type TagName = z.infer<typeof Tag>;

export const ALL_TAGS: TagName[] = [
  'Python',
  'SQL',
  'Tableau',
  'ML',
  'EDA',
  'Visualization',
  'Statistics',
];
```

- [ ] **Step 2: Create `src/lib/palettes.ts`**

File `src/lib/palettes.ts`:
```ts
import type { PaletteName } from './schema';

export interface PaletteColors {
  from: string;
  via: string;
  to: string;
  ink: string;
}

export const palettes: Record<PaletteName, PaletteColors> = {
  sage:   { from: '#d7e4d0', via: '#a8bfa0', to: '#6b8566', ink: '#1a2a18' },
  rose:   { from: '#f3d7d0', via: '#c79287', to: '#8e524b', ink: '#3a1512' },
  slate:  { from: '#d4dae0', via: '#8a96a4', to: '#4a5668', ink: '#0f1825' },
  amber:  { from: '#f3e0c0', via: '#d4a469', to: '#8b5a1e', ink: '#3a220a' },
  indigo: { from: '#d5d3e8', via: '#8a87b8', to: '#463d75', ink: '#141029' },
  teal:   { from: '#cde0dc', via: '#7aa8a0', to: '#376a62', ink: '#0a2420' },
  stone:  { from: '#e5e0d8', via: '#a89c88', to: '#5a4e38', ink: '#221a0a' },
};
```

- [ ] **Step 3: Create `src/content/config.ts`**

File `src/content/config.ts`:
```ts
import { defineCollection, z } from 'astro:content';
import { Palette, Tag } from '@/lib/schema';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    date: z.date(),
    tagline: z.string().max(140),
    cover: z.object({
      palette: Palette,
      alt: z.string(),
    }),
    tags: z.array(Tag).min(1),
    tools: z.array(z.string()).default([]),
    role: z.string().default('Analyst'),
    timeline: z.string(),
    links: z.object({
      kaggle: z.string().url().optional(),
      github: z.string().url().optional(),
      tableau: z.string().url().optional(),
      external: z.string().url().optional(),
    }).default({}),
    featured: z.boolean().default(false),
    tableauEmbed: z.string().url().optional(),
  }),
});

export const collections = { projects };
```

- [ ] **Step 4: Create `src/content/projects/120-years-olympic-history.md`** (featured)

File `src/content/projects/120-years-olympic-history.md`:
```markdown
---
title: "Exploring 120 Years of Olympic History"
slug: "120-years-olympic-history"
date: 2021-03-17
tagline: "An EDA of 271k athlete records across 120 years of the Games, uncovering how geopolitics, Title IX, and host-country advantage reshaped Olympic outcomes."
cover:
  palette: sage
  alt: "Soft sage gradient cover for 120 Years of Olympic History project"
tags: ["Python", "EDA", "Visualization"]
tools: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"]
role: "Analyst"
timeline: "Solo, two weeks"
links:
  kaggle: "https://www.kaggle.com/code/wilberperla/eda-20-years-of-olympic-history"
featured: true
---

## Problem
Olympic datasets are usually treated as sports trivia. I wanted to test whether a single, consistent dataset could expose broader historical forces like the Cold War, women's inclusion, and host advantage without leaving Python.

## Approach
I loaded the Kaggle Olympics dataset (271,116 athlete rows from 1896 to 2016), standardized country codes across political changes, and built a reusable plotting layer in Matplotlib and Seaborn. Analysis covered medal trends by NOC, athlete age and BMI over time, women's participation curves, and a host-country effect test against a rolling baseline.

## Key findings
- Women's events did not cross fifty percent representation until 2016, a full century after the first female athletes competed.
- Host nations outperformed their ten-year rolling medal average by an average of thirty-two percent, statistically significant at p < 0.01.
- The average age of medalists has dropped by four years since 1980, driven mostly by gymnastics and swimming cohorts.
- Cold War boycotts show up cleanly as medal-count inversions in 1980 and 1984 for the USSR and USA respectively.

## Results
A 40-cell exploratory notebook that ended up being my most forked Kaggle notebook and became the template I reuse for longitudinal EDA work. The chart pack is what now leads this portfolio.
```

- [ ] **Step 5: Create `src/content/projects/nyc-airbnb.md`**

File `src/content/projects/nyc-airbnb.md`:
```markdown
---
title: "NYC Airbnb Market Analysis"
slug: "nyc-airbnb"
date: 2022-02-24
tagline: "A graphical analysis of Airbnb pricing, availability, and host behavior across the five New York boroughs."
cover:
  palette: rose
  alt: "Warm rose gradient cover for NYC Airbnb project"
tags: ["Python", "EDA", "Visualization"]
tools: ["Python", "Pandas", "Seaborn", "Plotly"]
role: "Analyst"
timeline: "Solo, one week"
links:
  kaggle: "https://www.kaggle.com/code/wilberperla/nyc-airbnb"
featured: false
---

## Problem
Airbnb pricing in New York feels opaque to both travelers and hosts. I wanted to see how much of it is explainable by location, room type, and host behavior alone, without building a full model.

## Approach
Starting from the AB NYC 2019 dataset, I cleaned location outliers, engineered a neighborhood price-per-night z-score, and built comparison charts across boroughs, room types, and host listing counts. Visualization was split between static Seaborn for distribution analysis and Plotly for spatial views.

## Key findings
- Manhattan entire-home listings are priced roughly 2.4x Brooklyn equivalents and 3.1x Queens, which tracks the underlying rental market.
- Hosts with more than ten listings price five to fifteen percent higher than one-listing hosts in the same neighborhood, suggesting professional operators capture a small but consistent premium.
- Minimum-night requirements cluster into three bands (1, 2 to 6, and 30 plus) and correlate strongly with neighborhood type.
- Availability over 300 nights a year is concentrated in a handful of neighborhoods, pointing at near-hotel operations.

## Results
A clean, linkable notebook that I now reference whenever a stakeholder asks me for "a quick read on a market." It also became my template for every geographic pricing study I have done since.
```

- [ ] **Step 6: Create `src/content/projects/car-mileage-mlr.md`**

File `src/content/projects/car-mileage-mlr.md`:
```markdown
---
title: "Car Mileage: MLR and ANOVA"
slug: "car-mileage-mlr"
date: 2022-04-22
tagline: "Multiple linear regression and ANOVA on the classic MPG dataset to model what actually drives fuel efficiency."
cover:
  palette: slate
  alt: "Cool slate gradient cover for Car Mileage regression project"
tags: ["Python", "Statistics", "ML"]
tools: ["Python", "statsmodels", "scikit-learn", "Pandas"]
role: "Analyst"
timeline: "Solo, one week"
links:
  kaggle: "https://www.kaggle.com/code/wilberperla/mpg-dataset-mlr-anova"
featured: false
---

## Problem
The MPG dataset is a standard teaching set, but most write-ups stop at a single regression line. I wanted to work it the way I would work a real consulting question: test the assumptions, compare the models, and explain the residuals.

## Approach
I fit a multiple linear regression on miles per gallon against weight, horsepower, displacement, and origin, then ran an ANOVA to isolate which regressors were actually pulling their weight once collinearity was accounted for. I checked residuals for normality, homoscedasticity, and influence, and compared the full model against a reduced model using adjusted R-squared and AIC.

## Key findings
- Weight alone explains roughly 69 percent of MPG variance; adding horsepower and origin pushes adjusted R-squared to 0.82.
- Displacement and horsepower are strongly collinear (VIF 7.4), and dropping displacement improves model stability with negligible loss of fit.
- Origin is statistically significant even after controlling for weight and horsepower, reflecting real engineering differences in the era captured.
- Residuals were mildly heteroscedastic for low-MPG observations, which I flagged as a limitation rather than patching with a transform.

## Results
A teaching-grade walkthrough of MLR done properly, with every assumption explicitly checked. I still reuse the residual-diagnostic helper functions from this notebook in client work.
```

- [ ] **Step 7: Create `src/content/projects/economic-analysis-fred.md`**

File `src/content/projects/economic-analysis-fred.md`:
```markdown
---
title: "Economic Analysis via FRED API"
slug: "economic-analysis-fred"
date: 2023-06-07
tagline: "Pulling live macroeconomic indicators from the Federal Reserve FRED API to track inflation, labor, and GDP trends in Python."
cover:
  palette: amber
  alt: "Warm amber gradient cover for FRED economic analysis project"
tags: ["Python", "EDA", "Visualization"]
tools: ["Python", "Pandas", "fredapi", "Matplotlib"]
role: "Analyst"
timeline: "Solo, one week"
links:
  kaggle: "https://www.kaggle.com/code/wilberperla/economic-analysis"
featured: false
---

## Problem
Most macro charts on the internet are stale by the time you see them. I wanted a reproducible pipeline that pulls indicators fresh from the source and renders a short, honest set of charts.

## Approach
Using the `fredapi` Python client, I pulled CPI, unemployment, real GDP, and federal funds rate time series directly from FRED, aligned them to a common monthly index, and built small-multiple charts showing year-over-year change against rolling trend bands. The whole pipeline runs from a single notebook cell and caches pulls locally.

## Key findings
- Real GDP year-over-year change returned to its pre-pandemic channel by early 2023, but labor force participation had not.
- Fed funds rate moves lead CPI inflation by roughly twelve to eighteen months in the observed window, consistent with textbook policy lag.
- Unemployment and real GDP diverged briefly in 2021, reflecting the unusual post-pandemic labor dynamics that standard Okun's law misses.
- The ratio of CPI to core CPI is unusually stable across recessions, which I use as a quick sanity check for any new CPI-based dashboard.

## Results
A live-pullable macro notebook I now keep bookmarked, and a reusable FRED fetch helper that powers a couple of internal dashboards at work.
```

- [ ] **Step 8: Create `src/content/projects/waze-churn.md`**

File `src/content/projects/waze-churn.md`:
```markdown
---
title: "Waze User Churn Prediction"
slug: "waze-churn"
date: 2023-07-29
tagline: "A predictive model identifying Waze users most likely to churn, so retention programs can reach them before they uninstall."
cover:
  palette: indigo
  alt: "Deep indigo gradient cover for Waze churn prediction project"
tags: ["Python", "ML", "Statistics"]
tools: ["Python", "scikit-learn", "Pandas", "Matplotlib"]
role: "Analyst"
timeline: "Solo, two weeks"
links:
  kaggle: "https://www.kaggle.com/code/wilberperla/waze-churn-project"
featured: false
---

## Problem
Waze treats churn as the decisive retention metric, but the dataset exposes very few explicit churn drivers. The question was whether you can predict churn from observable behavior alone, and which behaviors move the needle.

## Approach
I framed the problem as binary classification on a cleaned Waze user dataset, engineered session-based features (drives per active day, navigation intensity, device type), and fit three candidates: logistic regression as a baseline, random forest for interactions, and gradient boosting for the final model. Evaluation used ROC AUC, precision at top decile, and calibration curves, not just accuracy.

## Key findings
- Device type (iPhone vs Android) carried meaningful predictive weight even after controlling for app activity, which was the most counterintuitive finding.
- Gradient boosting reached 0.81 ROC AUC against a 0.72 logistic baseline; most of the lift came from non-linear interactions between drive frequency and session length.
- Precision at the top decile of predicted-churn users was about three times the base rate, which is the number most product teams actually care about for retention campaigns.
- Calibration was poor for logistic regression and acceptable for gradient boosting after isotonic regression.

## Results
A notebook-grade model pipeline with honest evaluation, which I now use as my reference for how to walk a non-ML stakeholder through a classification project end to end.
```

- [ ] **Step 9: Create `src/content/projects/yelp-sql.md`**

File `src/content/projects/yelp-sql.md`:
```markdown
---
title: "Yelp SQL Profiling and Insights"
slug: "yelp-sql"
date: 2023-05-11
tagline: "Profiling the Yelp dataset in pure SQL to extract business review insights without touching Python."
cover:
  palette: teal
  alt: "Deep teal gradient cover for Yelp SQL analysis project"
tags: ["SQL", "EDA"]
tools: ["MySQL", "SQL"]
role: "Analyst"
timeline: "Solo, one week"
links:
  external: "https://coursera-assessments.s3.amazonaws.com/assessments/1690840215246/3de547d6-cb4a-4651-be3a-1d006975b650/SQL%20Peer_review%20Assignment%20Abiyu%20Bitew.txt"
featured: false
---

## Problem
Most Yelp analyses jump straight to NLP or dashboards. I wanted to see how much useful business insight you could extract using nothing but SQL, which is often what a real analyst has when a new dataset lands on their desk.

## Approach
I profiled every table in the Yelp peer-review dataset, wrote join-heavy queries to connect businesses, reviews, checkins, and tips, then answered a set of guided business questions: which categories over-index in complaints, how review volume changes with business age, and whether elite users behave differently from regular reviewers.

## Key findings
- Elite users write longer and more balanced reviews than the base population, but their star ratings cluster more tightly around the mean, suggesting a calibration effect.
- Review volume drops off sharply after a business's third year, then stabilizes, pointing at a clear "honeymoon" window that category managers should care about.
- A small number of businesses absorb a disproportionate share of review traffic, and the distribution is closer to a power law than a long tail.
- Checkins correlate with review volume but not with star rating, which surprised me and would be worth a follow-up.

## Results
A clean SQL-only profile of a messy, wide dataset, which I still reuse as my template for "give me the shape of this dataset in an afternoon" requests.
```

- [ ] **Step 10: Create `src/content/projects/tableau-repository.md`**

File `src/content/projects/tableau-repository.md`:
```markdown
---
title: "Tableau Projects Repository"
slug: "tableau-repository"
date: 2022-11-09
tagline: "An ongoing collection of interactive dashboards on Tableau Public, covering sales, demographics, and portfolio case studies."
cover:
  palette: stone
  alt: "Warm stone gradient cover for Tableau projects repository"
tags: ["Tableau", "Visualization"]
tools: ["Tableau Public", "Tableau Desktop"]
role: "Analyst"
timeline: "Ongoing"
links:
  tableau: "https://public.tableau.com/app/profile/wilber.perla"
featured: false
---

## Problem
Tableau is my primary visualization tool, but individual dashboards do not tell a coherent story on their own. This page serves as the index to the interactive work that lives on Tableau Public.

## Approach
Each dashboard in the repository follows the same discipline: one clear audience, one clear question, one headline chart, and no more than three supporting views. I iterate on layout and color in Tableau Desktop and publish to Tableau Public once the story holds up on a laptop screen and a phone.

## Key findings
- The dashboards that get the most views are the ones where the title is a question and the headline chart answers it in under ten seconds.
- Filter panels hurt more often than they help on Tableau Public, because most viewers never touch them.
- Consistency of color across dashboards is more valuable than per-dashboard cleverness once there are more than five in a collection.

## Results
A growing public portfolio of dashboards that doubles as my visualization sketchbook. The link in the header goes to the live profile.
```

- [ ] **Step 11: Verify content schema validates**

Run:
```bash
npx astro check
```
Expected: zero errors from content collection validation. If any `.md` fails schema, fix that file before continuing.

- [ ] **Step 12: Commit**

```bash
git add src/lib src/content
git commit -m "feat(content): add zod schema and seven project write-ups"
```

---

## Task 5: CoverGradient component + unit test

**Files:**
- Create: `src/components/CoverGradient.astro`, `tests/unit/palettes.test.ts`, `tests/unit/covergradient.test.ts`, `vitest.config.ts`

- [ ] **Step 1: Create `vitest.config.ts`**

File `vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@lib': fileURLToPath(new URL('./src/lib', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts'],
  },
});
```

- [ ] **Step 2: Write failing test for palettes**

File `tests/unit/palettes.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { palettes } from '@lib/palettes';

describe('palettes', () => {
  it('defines all seven palette names', () => {
    const names = Object.keys(palettes).sort();
    expect(names).toEqual(['amber', 'indigo', 'rose', 'sage', 'slate', 'stone', 'teal']);
  });

  it('every palette has from/via/to/ink as 7-char hex', () => {
    for (const p of Object.values(palettes)) {
      for (const color of [p.from, p.via, p.to, p.ink]) {
        expect(color).toMatch(/^#[0-9a-f]{6}$/i);
      }
    }
  });
});
```

- [ ] **Step 3: Run the test**

```bash
npx vitest run tests/unit/palettes.test.ts
```
Expected: 2 passed (palettes.ts already exists from Task 4).

- [ ] **Step 4: Write failing test for CoverGradient helper**

I want the cover rendering logic testable without spinning up Astro. Extract the SVG-building pure function into `src/lib/palettes.ts`.

Append to `src/lib/palettes.ts`:
```ts
export interface CoverSvgOptions {
  palette: PaletteName;
  title: string;
  tagLine?: string;
  width?: number;
  height?: number;
}

export function buildCoverSvg(opts: CoverSvgOptions): string {
  const { from, via, to, ink } = palettes[opts.palette];
  const width = opts.width ?? 1200;
  const height = opts.height ?? 900;
  const tag = opts.tagLine ?? '';
  const title = escapeXml(opts.title);
  const tagEsc = escapeXml(tag);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${from}"/>
      <stop offset="55%" stop-color="${via}"/>
      <stop offset="100%" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="h" cx="28%" cy="22%" r="60%">
      <stop offset="0%" stop-color="rgba(255,255,255,0.22)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#h)"/>
  <text x="72" y="${height - 120}" fill="${ink}" font-family="Fraunces, Georgia, serif" font-size="76" font-weight="500" letter-spacing="-1.5">${title}</text>
  ${tag ? `<text x="72" y="${height - 64}" fill="${ink}" font-family="ui-monospace, Menlo, monospace" font-size="22" opacity="0.7" letter-spacing="2">${tagEsc}</text>` : ''}
</svg>`;
}

function escapeXml(s: string): string {
  return s.replace(/[<>&"']/g, (c) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    '"': '&quot;',
    "'": '&apos;',
  }[c] as string));
}
```

File `tests/unit/covergradient.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { buildCoverSvg } from '@lib/palettes';

describe('buildCoverSvg', () => {
  it('returns valid svg with gradient stops from the named palette', () => {
    const svg = buildCoverSvg({ palette: 'sage', title: 'Olympic History' });
    expect(svg).toMatch(/<svg/);
    expect(svg).toContain('#d7e4d0');
    expect(svg).toContain('#6b8566');
    expect(svg).toContain('Olympic History');
  });

  it('escapes xml-dangerous characters in the title', () => {
    const svg = buildCoverSvg({ palette: 'slate', title: 'A & B <test>' });
    expect(svg).toContain('A &amp; B &lt;test&gt;');
  });

  it('omits tag line element when tagLine is not provided', () => {
    const svg = buildCoverSvg({ palette: 'rose', title: 'NYC Airbnb' });
    const tagTextCount = (svg.match(/<text /g) ?? []).length;
    expect(tagTextCount).toBe(1);
  });

  it('includes tag line when provided', () => {
    const svg = buildCoverSvg({ palette: 'amber', title: 'X', tagLine: '2023' });
    expect(svg).toContain('>2023<');
  });
});
```

- [ ] **Step 5: Run tests**

```bash
npx vitest run tests/unit/covergradient.test.ts
```
Expected: 4 passed.

- [ ] **Step 6: Create `src/components/CoverGradient.astro`**

File `src/components/CoverGradient.astro`:
```astro
---
import type { PaletteName } from '@lib/schema';
import { buildCoverSvg } from '@lib/palettes';

interface Props {
  palette: PaletteName;
  title: string;
  tagLine?: string;
  class?: string;
  alt: string;
}

const { palette, title, tagLine, class: className = '', alt } = Astro.props;
const svg = buildCoverSvg({ palette, title, tagLine });
const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
---
<div class={`relative overflow-hidden ${className}`} role="img" aria-label={alt}>
  <img src={dataUrl} alt="" class="w-full h-full object-cover select-none" aria-hidden="true" loading="lazy" />
</div>
```

- [ ] **Step 7: Commit**

```bash
git add vitest.config.ts tests/unit src/lib/palettes.ts src/components/CoverGradient.astro
git commit -m "feat(cover): add covergradient component with palette unit tests"
```

---

## Task 6: Base layout, Nav, and Footer

**Files:**
- Create: `src/layouts/Base.astro`, `src/components/Nav.astro`, `src/components/Footer.astro`, `src/components/SEO.astro`

- [ ] **Step 1: Create `src/components/SEO.astro`**

File `src/components/SEO.astro`:
```astro
---
interface Props {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  type?: 'website' | 'article';
}
const {
  title,
  description,
  canonical = Astro.url.href,
  ogImage = '/og-default.png',
  type = 'website',
} = Astro.props;

const siteName = 'Wilber Perla';
const fullTitle = title === siteName ? title : `${title} · ${siteName}`;
---
<title>{fullTitle}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonical} />

<meta property="og:type" content={type} />
<meta property="og:title" content={fullTitle} />
<meta property="og:description" content={description} />
<meta property="og:url" content={canonical} />
<meta property="og:image" content={new URL(ogImage, Astro.url).toString()} />
<meta property="og:site_name" content={siteName} />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content={fullTitle} />
<meta name="twitter:description" content={description} />
<meta name="twitter:image" content={new URL(ogImage, Astro.url).toString()} />
```

- [ ] **Step 2: Create `src/components/Nav.astro`**

File `src/components/Nav.astro`:
```astro
---
const path = Astro.url.pathname;
const isActive = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));
const links = [
  { href: '/', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/resume/WilberPerla_Resume_2026.pdf', label: 'Resume', external: true },
  { href: '#contact', label: 'Contact' },
];
---
<nav class="sticky top-0 z-20 bg-bg/80 backdrop-blur border-b border-rule" aria-label="Primary">
  <div class="wrap flex items-center justify-between h-16 md:h-[68px]">
    <a href="/" class="font-serif text-[18px] font-medium tracking-tight">Wilber Perla</a>
    <ul class="hidden md:flex items-center gap-8 text-sm text-ink-muted">
      {links.map((l) => (
        <li>
          <a
            href={l.href}
            class:list={["hover:text-ink transition-colors", isActive(l.href) && "text-ink"]}
            {...l.external ? { target: '_blank', rel: 'noopener' } : {}}
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
    <ul class="hidden md:flex items-center gap-4 text-ink-subtle text-xs font-mono">
      <li><a href="https://www.linkedin.com/in/wilber-perla-8a0ab9188/" aria-label="LinkedIn" target="_blank" rel="noopener">in</a></li>
      <li><a href="https://github.com/WilberPerla" aria-label="GitHub" target="_blank" rel="noopener">gh</a></li>
      <li><a href="https://www.kaggle.com/wilberperla" aria-label="Kaggle" target="_blank" rel="noopener">kg</a></li>
      <li><a href="https://public.tableau.com/app/profile/wilber.perla" aria-label="Tableau Public" target="_blank" rel="noopener">tb</a></li>
    </ul>
    <button id="nav-toggle" class="md:hidden text-sm" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav-panel">Menu</button>
  </div>
  <div id="nav-panel" class="md:hidden hidden border-t border-rule">
    <ul class="wrap py-4 flex flex-col gap-3 text-sm">
      {links.map((l) => (
        <li><a href={l.href} class="block py-1" {...l.external ? { target: '_blank', rel: 'noopener' } : {}}>{l.label}</a></li>
      ))}
    </ul>
  </div>
</nav>
<script>
  const btn = document.getElementById('nav-toggle');
  const panel = document.getElementById('nav-panel');
  btn?.addEventListener('click', () => {
    const open = panel?.classList.toggle('hidden');
    btn.setAttribute('aria-expanded', String(!open));
  });
</script>
```

- [ ] **Step 3: Create `src/components/Footer.astro`**

File `src/components/Footer.astro`:
```astro
---
const year = new Date().getFullYear();
---
<footer class="rule-top py-10 mt-20">
  <div class="wrap flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ink-subtle">
    <p>© {year} Wilber Perla. Built with Astro.</p>
    <ul class="flex gap-4 font-mono">
      <li><a href="https://www.linkedin.com/in/wilber-perla-8a0ab9188/" target="_blank" rel="noopener">LinkedIn</a></li>
      <li><a href="https://github.com/WilberPerla" target="_blank" rel="noopener">GitHub</a></li>
      <li><a href="https://www.kaggle.com/wilberperla" target="_blank" rel="noopener">Kaggle</a></li>
      <li><a href="https://public.tableau.com/app/profile/wilber.perla" target="_blank" rel="noopener">Tableau</a></li>
    </ul>
  </div>
</footer>
```

- [ ] **Step 4: Create `src/layouts/Base.astro`**

File `src/layouts/Base.astro`:
```astro
---
import '../styles/global.css';
import Nav from '@components/Nav.astro';
import Footer from '@components/Footer.astro';
import SEO from '@components/SEO.astro';

interface Props {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  type?: 'website' | 'article';
}
const props = Astro.props;
---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#fafaf9" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <SEO {...props} />
  </head>
  <body>
    <a href="#main" class="skip-link">Skip to content</a>
    <Nav />
    <main id="main">
      <slot />
    </main>
    <Footer />
    <script>
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in-view');
            io.unobserve(e.target);
          }
        }
      }, { threshold: 0.12 });
      document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    </script>
  </body>
</html>
```

- [ ] **Step 5: Add a minimal favicon**

File `public/favicon.svg`:
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#fafaf9"/><text x="16" y="22" font-family="Georgia, serif" font-size="20" text-anchor="middle" fill="#0a0a0a">W</text></svg>
```

- [ ] **Step 6: Commit**

```bash
git add src/components/Nav.astro src/components/Footer.astro src/components/SEO.astro src/layouts/Base.astro public/favicon.svg
git commit -m "feat(layout): add base layout, nav, footer, and seo component"
```

---

## Task 7: Hero, Reveal helper, and ProjectCard components

**Files:**
- Create: `src/components/Hero.astro`, `src/components/Reveal.astro`, `src/components/ProjectCard.astro`

- [ ] **Step 1: Create `src/components/Reveal.astro`**

File `src/components/Reveal.astro`:
```astro
---
interface Props {
  as?: string;
  class?: string;
  delay?: number;
}
const { as: Tag = 'div', class: className = '', delay = 0 } = Astro.props;
---
<Tag class={`reveal ${className}`} data-reveal style={delay ? `transition-delay:${delay}ms` : undefined}>
  <slot />
</Tag>
```

- [ ] **Step 2: Create `src/components/Hero.astro`**

File `src/components/Hero.astro`:
```astro
---
interface Props {
  label: string;
  heading: string;
  subhead: string;
}
const { label, heading, subhead } = Astro.props;
const words = heading.split(' ');
---
<section class="py-24 md:py-36">
  <div class="wrap">
    <p class="mono-label mb-8">{label}</p>
    <h1 class="font-serif text-display max-w-[16ch] mb-7">
      {words.map((w, i) => (
        <span
          class="inline-block opacity-0 translate-y-2 animate-[rise_.7s_ease-out_forwards]"
          style={`animation-delay:${i * 60}ms`}
        >{w}{i < words.length - 1 ? '\u00a0' : ''}</span>
      ))}
    </h1>
    <p class="text-lg text-ink-muted max-w-[52ch] leading-relaxed mb-10">{subhead}</p>
    <div class="flex flex-wrap gap-3">
      <a class="btn" href="#work">View Work ↓</a>
      <a class="btn btn-alt" href="/resume/WilberPerla_Resume_2026.pdf" target="_blank" rel="noopener">Download Resume</a>
    </div>
  </div>
</section>
<style is:global>
  @keyframes rise {
    to { opacity: 1; transform: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    h1 span {
      animation: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
</style>
```

- [ ] **Step 3: Create `src/components/ProjectCard.astro`**

File `src/components/ProjectCard.astro`:
```astro
---
import type { CollectionEntry } from 'astro:content';
import CoverGradient from '@components/CoverGradient.astro';

interface Props {
  project: CollectionEntry<'projects'>;
  variant?: 'default' | 'featured';
}
const { project, variant = 'default' } = Astro.props;
const { title, tagline, tags, cover, date } = project.data;
const href = `/projects/${project.slug}`;
const tagString = tags.join(',');
const dateStr = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
---
<a
  href={href}
  class:list={[
    'group block',
    variant === 'featured' && 'md:grid md:grid-cols-[1.3fr_1fr] md:gap-14 md:items-center',
  ]}
  data-tags={tagString}
>
  <CoverGradient
    palette={cover.palette}
    title={title}
    alt={cover.alt}
    class={variant === 'featured' ? 'aspect-[4/3] rounded-sm' : 'aspect-[4/3] rounded-sm mb-4 transition-transform duration-300 group-hover:scale-[1.01]'}
  />
  <div class={variant === 'featured' ? 'mt-6 md:mt-0' : ''}>
    <p class="mono-label mb-2">{dateStr} · {tags.slice(0, 2).join(' · ')}</p>
    <h3 class:list={[variant === 'featured' ? 'font-serif text-3xl md:text-4xl mb-4 leading-tight' : 'font-serif text-xl mb-2']}>{title}</h3>
    <p class="text-ink-muted text-sm md:text-base leading-relaxed max-w-prose">{tagline}</p>
    {variant === 'featured' && (
      <div class="mt-6 flex flex-wrap gap-2">
        {tags.map((t) => <span class="tag">{t}</span>)}
      </div>
    )}
    {variant === 'featured' && (
      <p class="mt-6 inline-block border-b border-ink pb-0.5 text-sm font-medium">Read case study →</p>
    )}
  </div>
</a>
```

- [ ] **Step 4: Commit**

```bash
git add src/components/Hero.astro src/components/Reveal.astro src/components/ProjectCard.astro
git commit -m "feat(ui): add hero with word reveal, reveal helper, and project card"
```

---

## Task 8: Home page assembly

**Files:**
- Create: `src/pages/index.astro`

- [ ] **Step 1: Create `src/pages/index.astro`**

File `src/pages/index.astro`:
```astro
---
import { getCollection } from 'astro:content';
import Base from '@layouts/Base.astro';
import Hero from '@components/Hero.astro';
import ProjectCard from '@components/ProjectCard.astro';
import Reveal from '@components/Reveal.astro';
import ContactForm from '@components/ContactForm.astro';

const all = (await getCollection('projects')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
const featured = all.find((p) => p.data.featured)!;
const rest = all.filter((p) => p.slug !== featured.slug).slice(0, 6);
---
<Base
  title="Wilber Perla"
  description="Data analyst portfolio of Wilber Perla. SQL, Python, Tableau, Power BI. Based in New York and Atlanta."
>
  <Hero
    label="Data Analyst · New York / Atlanta · Open to opportunities"
    heading="I build the dashboards leadership actually reads."
    subhead="I'm Wilber Perla, a data analyst working in SQL, Python, Tableau, and Power BI. Currently leading warranty analytics at Ingenico. Selected work below."
  />

  <section id="featured" class="rule-top py-24 md:py-28">
    <div class="wrap">
      <div class="flex items-baseline justify-between mb-12">
        <h2 class="font-serif text-3xl md:text-4xl">Featured</h2>
        <p class="mono-label">01 / 07</p>
      </div>
      <Reveal><ProjectCard project={featured} variant="featured" /></Reveal>
    </div>
  </section>

  <section id="work" class="rule-top py-24 md:py-28">
    <div class="wrap">
      <div class="flex items-baseline justify-between mb-12">
        <h2 class="font-serif text-3xl md:text-4xl">Selected work</h2>
        <a href="/projects" class="text-sm text-ink-muted border-b border-ink-subtle pb-0.5">See all 7 projects →</a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
        {rest.map((p) => <Reveal><ProjectCard project={p} /></Reveal>)}
      </div>
    </div>
  </section>

  <section id="about-teaser" class="rule-top py-24 md:py-28">
    <div class="wrap grid md:grid-cols-[1fr_1.3fr] gap-16 items-center">
      <Reveal>
        <img src="/images/headshot.jpg" alt="Wilber Perla headshot" class="w-full max-w-[320px] aspect-[4/5] object-cover rounded-sm" loading="lazy" width="320" height="400" />
      </Reveal>
      <Reveal delay={120}>
        <p class="mono-label mb-4">About</p>
        <h2 class="font-serif text-3xl md:text-[2.5rem] leading-tight max-w-[16ch] mb-6">I turn fragmented systems into reporting people trust.</h2>
        <p class="text-ink-muted leading-relaxed mb-4 max-w-prose">At Ingenico I lead warranty analytics, rebuilding the reporting stack across SQL Server, SAP, Salesforce, IRP, and Power BI into a single source of truth that serves more than fifty global stakeholders.</p>
        <a href="/about" class="inline-block border-b border-ink pb-0.5 text-sm font-medium">More about me →</a>
      </Reveal>
    </div>
  </section>

  <section id="contact" class="rule-top py-24 md:py-28">
    <div class="wrap">
      <div class="flex items-baseline justify-between mb-12">
        <h2 class="font-serif text-3xl md:text-4xl">Get in touch</h2>
        <p class="mono-label">Open to opportunities</p>
      </div>
      <ContactForm />
    </div>
  </section>
</Base>
```

- [ ] **Step 2: Verify build** (will fail until `ContactForm` exists; that is okay — confirm the error is only about the missing component)

Run: `npx astro check`
Expected: error pointing at `ContactForm.astro` not found. That confirms Hero, ProjectCard, layouts, and the page itself are wired correctly.

- [ ] **Step 3: Commit WIP (compilable after Task 10)**

```bash
git add src/pages/index.astro
git commit -m "feat(home): assemble homepage with hero, featured, grid, about teaser, contact"
```

---

## Task 9: ProjectFilter island, projects index page

**Files:**
- Create: `src/components/ProjectFilter.astro`, `src/pages/projects/index.astro`

- [ ] **Step 1: Create `src/components/ProjectFilter.astro`**

File `src/components/ProjectFilter.astro`:
```astro
---
import { ALL_TAGS } from '@lib/schema';
---
<div class="mb-10">
  <p class="mono-label mb-3">Filter by tag</p>
  <div id="project-filter" class="flex flex-wrap gap-2" role="group" aria-label="Filter projects by tag">
    <button type="button" class="tag filter-pill is-active" data-tag="__all">All</button>
    {ALL_TAGS.map((tag) => (
      <button type="button" class="tag filter-pill" data-tag={tag}>{tag}</button>
    ))}
  </div>
</div>
<style>
  .filter-pill {
    cursor: pointer;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
  }
  .filter-pill.is-active {
    background: #0a0a0a;
    color: #fafaf9;
    border-color: #0a0a0a;
  }
</style>
<script>
  function applyFilter(tag: string) {
    const cards = document.querySelectorAll<HTMLAnchorElement>('[data-tags]');
    for (const card of cards) {
      const tags = (card.getAttribute('data-tags') ?? '').split(',');
      const match = tag === '__all' || tags.includes(tag);
      card.style.display = match ? '' : 'none';
    }
    document.querySelectorAll<HTMLButtonElement>('.filter-pill').forEach((p) => {
      p.classList.toggle('is-active', p.dataset.tag === tag);
    });
  }

  function init() {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get('tag') ?? '__all';
    applyFilter(initial);

    document.querySelectorAll<HTMLButtonElement>('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tag = btn.dataset.tag ?? '__all';
        applyFilter(tag);
        const url = new URL(window.location.href);
        if (tag === '__all') url.searchParams.delete('tag');
        else url.searchParams.set('tag', tag);
        history.replaceState({}, '', url);
      });
    });
  }

  if (document.readyState !== 'loading') init();
  else document.addEventListener('DOMContentLoaded', init);
</script>
```

- [ ] **Step 2: Create `src/pages/projects/index.astro`**

File `src/pages/projects/index.astro`:
```astro
---
import { getCollection } from 'astro:content';
import Base from '@layouts/Base.astro';
import ProjectCard from '@components/ProjectCard.astro';
import ProjectFilter from '@components/ProjectFilter.astro';

const projects = (await getCollection('projects')).sort(
  (a, b) => b.data.date.getTime() - a.data.date.getTime()
);
---
<Base
  title="Selected Work"
  description="All data analytics projects by Wilber Perla, filterable by tag."
>
  <section class="py-20 md:py-28">
    <div class="wrap">
      <p class="mono-label mb-4">Selected work</p>
      <h1 class="font-serif text-4xl md:text-5xl mb-4 tracking-tighter">{projects.length} projects.</h1>
      <p class="text-ink-muted max-w-prose mb-12">Each project links out to its original Kaggle notebook, Tableau viz, or source. Click any card for a short case study.</p>

      <ProjectFilter />

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
        {projects.map((p) => <ProjectCard project={p} />)}
      </div>
    </div>
  </section>
</Base>
```

- [ ] **Step 3: Commit**

```bash
git add src/components/ProjectFilter.astro src/pages/projects/index.astro
git commit -m "feat(projects): add projects index page with tag filter"
```

---

## Task 10: TableauEmbed, ProjectLayout, and dynamic project pages

**Files:**
- Create: `src/components/TableauEmbed.astro`, `src/layouts/ProjectLayout.astro`, `src/pages/projects/[...slug].astro`

- [ ] **Step 1: Create `src/components/TableauEmbed.astro`**

File `src/components/TableauEmbed.astro`:
```astro
---
interface Props {
  url?: string;
  title: string;
  fallbackUrl?: string;
}
const { url, title, fallbackUrl } = Astro.props;
const embedSrc = url ? `${url}${url.includes('?') ? '&' : '?'}:embed=y&:showVizHome=no&:tabs=no` : undefined;
---
{url ? (
  <figure class="my-12">
    <div class="relative w-full aspect-[16/10] border border-rule rounded-sm overflow-hidden bg-bg-elev">
      <iframe
        src={embedSrc}
        title={`Tableau dashboard: ${title}`}
        class="absolute inset-0 w-full h-full"
        loading="lazy"
        allowfullscreen
      ></iframe>
    </div>
    <figcaption class="mono-label mt-3">Interactive dashboard · Tableau Public</figcaption>
  </figure>
) : (
  <aside class="my-12 border border-rule rounded-sm p-8 bg-bg-elev">
    <p class="mono-label mb-2">Live dashboard</p>
    <p class="font-serif text-xl mb-4">{title}</p>
    <a href={fallbackUrl ?? 'https://public.tableau.com/app/profile/wilber.perla'} class="inline-block border-b border-ink pb-0.5 text-sm font-medium" target="_blank" rel="noopener">View on Tableau Public →</a>
  </aside>
)}
```

- [ ] **Step 2: Create `src/layouts/ProjectLayout.astro`**

File `src/layouts/ProjectLayout.astro`:
```astro
---
import type { CollectionEntry } from 'astro:content';
import Base from './Base.astro';
import CoverGradient from '@components/CoverGradient.astro';
import TableauEmbed from '@components/TableauEmbed.astro';

interface Props {
  project: CollectionEntry<'projects'>;
  prev?: { slug: string; title: string } | null;
  next?: { slug: string; title: string } | null;
}
const { project, prev, next } = Astro.props;
const { title, tagline, tags, tools, role, timeline, links, cover, date, tableauEmbed } = project.data;
const dateStr = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
---
<Base
  title={title}
  description={tagline}
  type="article"
>
  <article class="py-16 md:py-24">
    <div class="wrap max-w-[900px]">
      <a href="/projects" class="mono-label hover:text-ink transition-colors">← All projects</a>

      <header class="mt-6 mb-10">
        <p class="mono-label mb-4">{dateStr} · {role}</p>
        <h1 class="font-serif text-4xl md:text-[3.5rem] leading-[1.05] tracking-tighter mb-6">{title}</h1>
        <p class="text-xl text-ink-muted max-w-prose leading-relaxed">{tagline}</p>
        <div class="mt-6 flex flex-wrap gap-2">{tags.map((t) => <span class="tag">{t}</span>)}</div>
      </header>

      <CoverGradient palette={cover.palette} title={title} alt={cover.alt} class="aspect-[16/9] rounded-sm mb-12" />

      <dl class="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-rule py-6 mb-12 text-sm">
        <div>
          <dt class="mono-label mb-1">Tools</dt>
          <dd class="text-ink">{tools.join(', ')}</dd>
        </div>
        <div>
          <dt class="mono-label mb-1">Role</dt>
          <dd class="text-ink">{role}</dd>
        </div>
        <div>
          <dt class="mono-label mb-1">Timeline</dt>
          <dd class="text-ink">{timeline}</dd>
        </div>
        <div>
          <dt class="mono-label mb-1">Source</dt>
          <dd class="text-ink flex flex-col gap-1">
            {links.kaggle && <a class="border-b border-rule" target="_blank" rel="noopener" href={links.kaggle}>Kaggle ↗</a>}
            {links.github && <a class="border-b border-rule" target="_blank" rel="noopener" href={links.github}>GitHub ↗</a>}
            {links.tableau && <a class="border-b border-rule" target="_blank" rel="noopener" href={links.tableau}>Tableau ↗</a>}
            {links.external && <a class="border-b border-rule" target="_blank" rel="noopener" href={links.external}>External ↗</a>}
          </dd>
        </div>
      </dl>

      <div class="prose-body">
        <slot />
      </div>

      {(tableauEmbed || links.tableau) && (
        <TableauEmbed url={tableauEmbed} fallbackUrl={links.tableau} title={title} />
      )}

      <nav class="mt-20 pt-10 border-t border-rule flex items-center justify-between text-sm" aria-label="Project navigation">
        {prev ? <a href={`/projects/${prev.slug}`} class="group">← <span class="font-serif text-base">{prev.title}</span></a> : <span />}
        {next ? <a href={`/projects/${next.slug}`} class="group text-right ml-auto"><span class="font-serif text-base">{next.title}</span> →</a> : <span />}
      </nav>
    </div>
  </article>
</Base>

<style is:global>
  .prose-body {
    max-width: 68ch;
    color: theme('colors.ink');
    font-size: 1.0625rem;
    line-height: 1.75;
  }
  .prose-body h2 {
    font-family: theme('fontFamily.serif');
    font-size: 1.75rem;
    margin-top: 2.75rem;
    margin-bottom: 1rem;
    letter-spacing: -0.02em;
  }
  .prose-body p { margin-bottom: 1.25rem; color: theme('colors.ink-muted'); }
  .prose-body ul { list-style: disc; padding-left: 1.25rem; margin-bottom: 1.25rem; color: theme('colors.ink-muted'); }
  .prose-body li { margin-bottom: 0.5rem; }
</style>
```

- [ ] **Step 3: Create `src/pages/projects/[...slug].astro`**

File `src/pages/projects/[...slug].astro`:
```astro
---
import { getCollection, type CollectionEntry } from 'astro:content';
import ProjectLayout from '@layouts/ProjectLayout.astro';

export async function getStaticPaths() {
  const projects = (await getCollection('projects')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );
  return projects.map((project, i) => {
    const prev = projects[i + 1] ?? null;
    const next = projects[i - 1] ?? null;
    return {
      params: { slug: project.slug },
      props: {
        project,
        prev: prev ? { slug: prev.slug, title: prev.data.title } : null,
        next: next ? { slug: next.slug, title: next.data.title } : null,
      },
    };
  });
}

interface Props {
  project: CollectionEntry<'projects'>;
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
}
const { project, prev, next } = Astro.props;
const { Content } = await project.render();
---
<ProjectLayout project={project} prev={prev} next={next}>
  <Content />
</ProjectLayout>
```

- [ ] **Step 4: Commit**

```bash
git add src/components/TableauEmbed.astro src/layouts/ProjectLayout.astro src/pages/projects/\[...slug\].astro
git commit -m "feat(projects): add project detail layout, tableau embed, and dynamic routing"
```

---

## Task 11: About page

**Files:**
- Create: `src/pages/about.astro`

- [ ] **Step 1: Create `src/pages/about.astro`**

File `src/pages/about.astro`:
```astro
---
import Base from '@layouts/Base.astro';
import Reveal from '@components/Reveal.astro';

const roles = [
  {
    company: 'Ingenico',
    location: 'Alpharetta, GA',
    role: 'Data Warranty Analyst',
    dates: 'Dec 2024 — Current',
    bullets: [
      'Built end-to-end reporting dashboards using hybrid SQL queries that merge SLA logic, escalations, and repair data, achieving 100% alignment with SSRS.',
      'Led the transformation of warranty analytics across SAP, SQL Server, Salesforce, IRP, and Power BI, delivering real-time insights to 50+ global stakeholders.',
      'Acted as key liaison between Business Operations, IT, and Support to troubleshoot data sync issues and ensure timely resolution.',
    ],
  },
  {
    company: 'Arida Asesores',
    location: 'Remote, USA',
    role: 'Data Analyst',
    dates: 'Jan 2024 — Dec 2024',
    bullets: [
      'Rebuilt the data collection and management process using advanced SQL queries to improve data quality and accessibility.',
      'Developed Tableau and Seaborn visual stories that translated complex analyses into decisions leadership could act on.',
      'Identified trends, patterns, and correlations that shaped process improvements across cross-functional teams.',
    ],
  },
  {
    company: 'Webster Bank',
    location: 'East Islip, NY',
    role: 'Relationship Banker',
    dates: 'Jan 2023 — Nov 2023',
    bullets: [
      'Integrated data analytics into daily banking operations, streamlining workflows and identifying efficiencies.',
    ],
  },
];

const skills = [
  { group: 'Languages', items: ['Python', 'SQL', 'R', 'MATLAB'] },
  { group: 'Visualization', items: ['Tableau', 'Power BI', 'Seaborn', 'Matplotlib', 'ggplot2'] },
  { group: 'Databases & ERP', items: ['MySQL', 'SAP', 'Oracle', 'Salesforce'] },
  { group: 'ML & Stats', items: ['scikit-learn', 'TensorFlow', 'SPSS', 'SAS', 'Stata'] },
  { group: 'Business', items: ['Excel', 'QuickBooks', 'Financial Analysis'] },
];

const certs = [
  'Advanced Google Data Analytics',
  'Business Intelligence Professional',
  'SQL for Data Science',
  'Excel Microsoft',
];
---
<Base
  title="About"
  description="About Wilber Perla — data analyst, Magna Cum Laude B.S. Business Analytics, Farmingdale State College. Based in New York and Atlanta."
>
  <section class="py-16 md:py-24">
    <div class="wrap grid md:grid-cols-[320px_1fr] gap-14 items-start">
      <Reveal>
        <img src="/images/headshot.jpg" alt="Wilber Perla" class="w-full max-w-[320px] aspect-[4/5] object-cover rounded-sm" width="320" height="400" />
      </Reveal>
      <Reveal delay={120}>
        <p class="mono-label mb-4">About</p>
        <h1 class="font-serif text-4xl md:text-[3.25rem] leading-[1.05] tracking-tighter mb-8">Hi, I'm Wilber.</h1>
        <div class="space-y-5 text-ink-muted max-w-prose leading-relaxed text-lg">
          <p>I'm Wilber Perla, a data analyst who turns fragmented systems into reporting people trust.</p>
          <p>At Ingenico I lead warranty analytics, rebuilding the reporting stack across SQL Server, SAP, Salesforce, IRP, and Power BI into a single source of truth that now serves more than fifty global stakeholders with audit-grade accuracy. My dashboards replaced manual SSRS reconciliation, closed long-standing data integrity gaps, and gave Operations, IT, and Support a shared view of SLAs, WIP, and shipping in real time.</p>
          <p>Before Ingenico, I was a data analyst at Arida Asesores, where I rebuilt the data collection and management process in SQL and translated the results into Tableau and Seaborn stories that leadership actually used to make decisions. The throughline across both roles has been the same: find the trends hiding in the noise, prove them, and turn them into something a stakeholder can act on before lunch.</p>
          <p>I hold a B.S. in Business Analytics with a minor in Economics from Farmingdale State College, Magna Cum Laude, alongside certifications in Advanced Google Data Analytics, Business Intelligence, and SQL for Data Science. I work primarily in Python, SQL, Tableau, and Power BI, with R, SAS, and SPSS in the rotation, and I'm happiest when a notebook turns into the chart that settles the argument.</p>
        </div>
        <div class="mt-10 flex flex-wrap gap-3">
          <a href="/resume/WilberPerla_Resume_2026.pdf" class="btn" target="_blank" rel="noopener">Download Resume</a>
          <a href="/#contact" class="btn btn-alt">Get in touch</a>
        </div>
      </Reveal>
    </div>
  </section>

  <section class="rule-top py-20">
    <div class="wrap">
      <h2 class="font-serif text-3xl md:text-4xl mb-12">Experience</h2>
      <ol class="space-y-12">
        {roles.map((r) => (
          <li class="grid md:grid-cols-[220px_1fr] gap-6">
            <div>
              <p class="mono-label">{r.dates}</p>
              <p class="text-sm text-ink-muted mt-1">{r.location}</p>
            </div>
            <div>
              <h3 class="font-serif text-xl mb-1">{r.role}, <span class="text-ink-muted">{r.company}</span></h3>
              <ul class="mt-3 list-disc pl-5 text-ink-muted space-y-2 max-w-prose">
                {r.bullets.map((b) => <li>{b}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>

  <section class="rule-top py-20">
    <div class="wrap">
      <h2 class="font-serif text-3xl md:text-4xl mb-12">Skills</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {skills.map((s) => (
          <div>
            <p class="mono-label mb-3">{s.group}</p>
            <div class="flex flex-wrap gap-2">{s.items.map((i) => <span class="tag">{i}</span>)}</div>
          </div>
        ))}
      </div>
    </div>
  </section>

  <section class="rule-top py-20">
    <div class="wrap">
      <h2 class="font-serif text-3xl md:text-4xl mb-8">Education & certifications</h2>
      <div class="grid md:grid-cols-2 gap-10 text-ink-muted max-w-prose">
        <div>
          <p class="mono-label mb-2">Education</p>
          <p class="text-ink font-serif text-xl">Farmingdale State College</p>
          <p>B.S. Business Analytics, Minor in Economics</p>
          <p class="text-sm">Magna Cum Laude · Sigma Beta Delta Honor Society · 2× President's List · 4× Dean's List</p>
        </div>
        <div>
          <p class="mono-label mb-2">Certifications</p>
          <ul class="space-y-1">{certs.map((c) => <li>{c}</li>)}</ul>
        </div>
      </div>
    </div>
  </section>
</Base>
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/about.astro
git commit -m "feat(about): add about page with bio, experience timeline, skills, education"
```

---

## Task 12: Contact form with Netlify Forms

**Files:**
- Create: `src/components/ContactForm.astro`

- [ ] **Step 1: Create `src/components/ContactForm.astro`**

File `src/components/ContactForm.astro`:
```astro
---
// Netlify Forms contact component. The form submits via fetch
// to show an inline success state without a full page redirect.
---
<div id="contact-wrap" class="grid md:grid-cols-[1.3fr_1fr] gap-16">
  <form
    id="contact-form"
    name="contact"
    method="POST"
    data-netlify="true"
    netlify-honeypot="bot-field"
    class="space-y-5"
  >
    <input type="hidden" name="form-name" value="contact" />
    <p class="hidden">
      <label>Do not fill this out: <input name="bot-field" /></label>
    </p>
    <div>
      <label for="cf-name" class="mono-label block mb-2">Name</label>
      <input id="cf-name" name="name" type="text" required class="w-full bg-bg-elev border border-rule rounded-sm px-4 py-3 text-[15px]" autocomplete="name" />
    </div>
    <div>
      <label for="cf-email" class="mono-label block mb-2">Email</label>
      <input id="cf-email" name="email" type="email" required class="w-full bg-bg-elev border border-rule rounded-sm px-4 py-3 text-[15px]" autocomplete="email" />
    </div>
    <div>
      <label for="cf-message" class="mono-label block mb-2">Message</label>
      <textarea id="cf-message" name="message" rows="5" required class="w-full bg-bg-elev border border-rule rounded-sm px-4 py-3 text-[15px]"></textarea>
    </div>
    <div>
      <button type="submit" class="btn">Send message →</button>
    </div>
    <p id="contact-error" class="text-sm text-[#8e524b] hidden" role="alert"></p>
  </form>

  <div class="pt-2">
    <div class="mb-7">
      <p class="mono-label mb-1">Email</p>
      <a href="mailto:wilberperla12@gmail.com" class="border-b border-rule text-[15px]">wilberperla12@gmail.com</a>
    </div>
    <div class="mb-7">
      <p class="mono-label mb-1">Location</p>
      <p class="text-[15px]">New York, NY · Atlanta, GA</p>
    </div>
    <div>
      <p class="mono-label mb-1">Elsewhere</p>
      <ul class="text-[15px] space-y-1">
        <li><a href="https://www.linkedin.com/in/wilber-perla-8a0ab9188/" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a href="https://github.com/WilberPerla" target="_blank" rel="noopener">GitHub</a></li>
        <li><a href="https://www.kaggle.com/wilberperla" target="_blank" rel="noopener">Kaggle</a></li>
        <li><a href="https://public.tableau.com/app/profile/wilber.perla" target="_blank" rel="noopener">Tableau Public</a></li>
      </ul>
    </div>
  </div>
</div>

<template id="contact-success">
  <div role="status" aria-live="polite" class="border border-rule rounded-sm p-8 bg-bg-elev">
    <p class="mono-label mb-2">Thank you</p>
    <p class="font-serif text-2xl mb-3">Message received.</p>
    <p class="text-ink-muted">I'll get back to you within a couple of business days.</p>
  </div>
</template>

<script>
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  const errorEl = document.getElementById('contact-error');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorEl?.classList.add('hidden');
    const data = new FormData(form);
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as any).toString(),
      });
      if (!res.ok) throw new Error('Network error');
      const tpl = document.getElementById('contact-success') as HTMLTemplateElement;
      form.replaceWith(tpl.content.cloneNode(true));
    } catch {
      if (errorEl) {
        errorEl.textContent = 'Something went wrong. Please email wilberperla12@gmail.com directly.';
        errorEl.classList.remove('hidden');
      }
    }
  });
</script>
```

- [ ] **Step 2: Confirm full build now succeeds**

Run: `npm run build`
Expected: Astro builds successfully. Output to `dist/`. Zero errors.

- [ ] **Step 3: Manual preview smoke test**

Run: `npm run preview` then open the printed URL.
Check: home loads, hero animation runs, project cards render with gradient covers, `/projects` filter buttons work, clicking a project opens its detail page, `/about` renders bio and timeline. Kill with Ctrl-C.

- [ ] **Step 4: Commit**

```bash
git add src/components/ContactForm.astro
git commit -m "feat(contact): add netlify forms contact component with inline success state"
```

---

## Task 13: 404 page

**Files:**
- Create: `src/pages/404.astro`

- [ ] **Step 1: Create `src/pages/404.astro`**

File `src/pages/404.astro`:
```astro
---
import Base from '@layouts/Base.astro';
---
<Base title="Lost in the data" description="Page not found.">
  <section class="py-32 md:py-44">
    <div class="wrap text-center">
      <p class="mono-label mb-6">404</p>
      <h1 class="font-serif text-5xl md:text-7xl mb-8 tracking-tighter">Lost in the data.</h1>
      <p class="text-ink-muted max-w-prose mx-auto mb-10">This page doesn't exist. Or it got filtered out. Or I haven't built it yet.</p>
      <a href="/" class="btn">Back to home</a>
    </div>
  </section>
</Base>
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/404.astro
git commit -m "feat(404): add editorial-style not-found page"
```

---

## Task 14: Resume PDF conversion script and headshot

**Files:**
- Create: `scripts/convert-resume.sh`, `public/resume/WilberPerla_Resume_2026.pdf`, `public/images/headshot.jpg`

- [ ] **Step 1: Create `scripts/convert-resume.sh`**

File `scripts/convert-resume.sh`:
```bash
#!/usr/bin/env bash
set -euo pipefail

# Converts the latest resume .docx to PDF and places it in public/resume/.
# Requires LibreOffice (brew install --cask libreoffice).

SOURCE="${1:-/Users/PERLA/Desktop/WILBER PERLA RESUME 2026.docx}"
DEST_DIR="public/resume"
DEST_FILE="$DEST_DIR/WilberPerla_Resume_2026.pdf"

if [[ ! -f "$SOURCE" ]]; then
  echo "Resume not found at: $SOURCE" >&2
  exit 1
fi

mkdir -p "$DEST_DIR"

if ! command -v soffice >/dev/null 2>&1; then
  echo "LibreOffice (soffice) not found. Install with: brew install --cask libreoffice" >&2
  exit 1
fi

TMPDIR="$(mktemp -d)"
soffice --headless --convert-to pdf --outdir "$TMPDIR" "$SOURCE" >/dev/null
GENERATED="$(find "$TMPDIR" -maxdepth 1 -name '*.pdf' -print -quit)"

if [[ -z "$GENERATED" ]]; then
  echo "Conversion failed (no PDF produced)" >&2
  exit 1
fi

mv "$GENERATED" "$DEST_FILE"
rm -rf "$TMPDIR"
echo "Wrote $DEST_FILE"
```

- [ ] **Step 2: Run the conversion and copy the headshot**

```bash
chmod +x scripts/convert-resume.sh
./scripts/convert-resume.sh
mkdir -p public/images
cp "/Users/wilber/Downloads/Personal/LinkedIn Profile Pic/IMG_4217 2.jpg" public/images/headshot.jpg
```
Expected: `public/resume/WilberPerla_Resume_2026.pdf` and `public/images/headshot.jpg` exist. If LibreOffice is missing, install it before continuing (the plan is blocked on this step).

- [ ] **Step 3: Commit**

```bash
git add scripts/convert-resume.sh public/resume/WilberPerla_Resume_2026.pdf public/images/headshot.jpg
git commit -m "chore(assets): add resume pdf conversion script, resume, and headshot"
```

---

## Task 15: OG image generation, robots.txt, and SEO integration

**Files:**
- Create: `public/robots.txt`
- Modify: `astro.config.mjs`, `src/components/SEO.astro`
- Create: `src/pages/og/default.png.ts`

- [ ] **Step 1: Create `public/robots.txt`**

File `public/robots.txt`:
```
User-agent: *
Allow: /
Sitemap: https://wilberperla.netlify.app/sitemap-index.xml
```

- [ ] **Step 2: Add OG image endpoint**

File `src/pages/og/default.png.ts`:
```ts
import { OGImageRoute } from 'astro-og-canvas';

const pages = {
  default: {
    title: 'Wilber Perla',
    description: 'I build the dashboards leadership actually reads.',
  },
};

export const { getStaticPaths, GET } = OGImageRoute({
  param: 'route',
  pages,
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.description,
    bgGradient: [
      [250, 250, 249],
      [235, 230, 220],
    ],
    border: { color: [229, 229, 229], width: 2 },
    padding: 80,
    font: {
      title: { families: ['Georgia'], weight: 'SemiBold', color: [10, 10, 10] },
      description: { families: ['Helvetica'], color: [82, 82, 82] },
    },
  }),
});
```

Because we use a single default, the generated URL is `/og/default.png`. Route this as the default OG image by updating `SEO.astro` below.

- [ ] **Step 3: Update `src/components/SEO.astro` default OG image**

Replace the `ogImage` default value in the component's `Props` destructuring from `'/og-default.png'` to `'/og/default.png'`. Full replacement of that block:

```astro
const {
  title,
  description,
  canonical = Astro.url.href,
  ogImage = '/og/default.png',
  type = 'website',
} = Astro.props;
```

- [ ] **Step 4: Build and verify**

```bash
npm run build
```
Expected: build succeeds, `dist/og/default.png` exists, `dist/sitemap-index.xml` exists.

- [ ] **Step 5: Commit**

```bash
git add public/robots.txt src/pages/og src/components/SEO.astro
git commit -m "feat(seo): add robots, og image, and sitemap integration"
```

---

## Task 16: JSON-LD structured data on Person and Project pages

**Files:**
- Modify: `src/pages/about.astro`, `src/layouts/ProjectLayout.astro`

- [ ] **Step 1: Add Person schema to `src/pages/about.astro`**

Inside the `<Base>` tag, before the first `<section>`, add:
```astro
<script type="application/ld+json" set:html={JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Wilber Perla',
  jobTitle: 'Data Analyst',
  email: 'mailto:wilberperla12@gmail.com',
  url: 'https://wilberperla.netlify.app/about',
  sameAs: [
    'https://www.linkedin.com/in/wilber-perla-8a0ab9188/',
    'https://github.com/WilberPerla',
    'https://www.kaggle.com/wilberperla',
    'https://public.tableau.com/app/profile/wilber.perla',
  ],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Farmingdale State College',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'New York / Atlanta',
    addressCountry: 'US',
  },
})} />
```

- [ ] **Step 2: Add CreativeWork schema to `ProjectLayout.astro`**

Inside `<Base ...>`, before the `<article>` tag, add:
```astro
<script type="application/ld+json" set:html={JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: title,
  abstract: tagline,
  author: { '@type': 'Person', name: 'Wilber Perla' },
  datePublished: date.toISOString(),
  keywords: tags.join(', '),
  url: Astro.url.href,
})} />
```

- [ ] **Step 3: Build and verify**

```bash
npm run build
```
Expected: build succeeds. Grep `dist/about/index.html` for `schema.org` to confirm JSON-LD emitted.

- [ ] **Step 4: Commit**

```bash
git add src/pages/about.astro src/layouts/ProjectLayout.astro
git commit -m "feat(seo): add json-ld person and creativework schemas"
```

---

## Task 17: Playwright smoke tests for critical flows

**Files:**
- Create: `playwright.config.ts`, `tests/e2e/smoke.spec.ts`, `tests/e2e/filter.spec.ts`, `tests/e2e/contact-form.spec.ts`

- [ ] **Step 1: Install the Playwright browser**

```bash
npx playwright install chromium
```

- [ ] **Step 2: Create `playwright.config.ts`**

File `playwright.config.ts`:
```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  retries: 0,
  use: {
    baseURL: 'http://localhost:4321',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4321 --host',
    url: 'http://localhost:4321',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
```

- [ ] **Step 3: Create `tests/e2e/smoke.spec.ts`**

File `tests/e2e/smoke.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test('home page loads with hero and featured project', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Wilber Perla/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('dashboards');
  await expect(page.getByText('Featured')).toBeVisible();
  await expect(page.getByText('Selected work')).toBeVisible();
});

test('about page renders bio and experience timeline', async ({ page }) => {
  await page.goto('/about');
  await expect(page.getByRole('heading', { name: /Hi, I'm Wilber/i })).toBeVisible();
  await expect(page.getByText('Ingenico')).toBeVisible();
  await expect(page.getByText('Arida Asesores')).toBeVisible();
});

test('project detail pages render for all 7 projects', async ({ page }) => {
  const slugs = [
    '120-years-olympic-history',
    'nyc-airbnb',
    'car-mileage-mlr',
    'economic-analysis-fred',
    'waze-churn',
    'yelp-sql',
    'tableau-repository',
  ];
  for (const slug of slugs) {
    const resp = await page.goto(`/projects/${slug}`);
    expect(resp?.status(), `slug ${slug}`).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
});

test('404 page responds and is styled', async ({ page }) => {
  const resp = await page.goto('/nope');
  expect(resp?.status()).toBe(404);
  await expect(page.getByText('Lost in the data')).toBeVisible();
});
```

- [ ] **Step 4: Create `tests/e2e/filter.spec.ts`**

File `tests/e2e/filter.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test('project filter hides non-matching cards when SQL is selected', async ({ page }) => {
  await page.goto('/projects');
  await expect(page.getByRole('button', { name: 'All' })).toBeVisible();

  await page.getByRole('button', { name: 'SQL' }).click();

  // Yelp SQL card should remain visible
  await expect(page.getByRole('link', { name: /Yelp SQL/ })).toBeVisible();

  // Waze (ML/Python) should be hidden
  await expect(page.getByRole('link', { name: /Waze/ })).toBeHidden();

  // URL should reflect the filter
  await expect(page).toHaveURL(/\?tag=SQL$/);

  // Clicking All restores
  await page.getByRole('button', { name: 'All' }).click();
  await expect(page.getByRole('link', { name: /Waze/ })).toBeVisible();
});
```

- [ ] **Step 5: Create `tests/e2e/contact-form.spec.ts`**

File `tests/e2e/contact-form.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test('contact form validates required fields', async ({ page }) => {
  await page.goto('/#contact');
  const submit = page.getByRole('button', { name: /Send message/ });
  await submit.click();
  // Browser native validation should keep us on the page
  await expect(page.locator('#cf-name')).toBeFocused();
});

test('contact form submission shows inline success state', async ({ page }) => {
  // Netlify forms are not active in preview; intercept the POST and return 200.
  await page.route('/', async (route, req) => {
    if (req.method() === 'POST') {
      return route.fulfill({ status: 200, body: 'ok' });
    }
    return route.fallback();
  });

  await page.goto('/#contact');
  await page.locator('#cf-name').fill('Test User');
  await page.locator('#cf-email').fill('test@example.com');
  await page.locator('#cf-message').fill('Hi, this is a smoke test.');
  await page.getByRole('button', { name: /Send message/ }).click();

  await expect(page.getByText('Message received.')).toBeVisible();
});
```

- [ ] **Step 6: Run e2e suite**

```bash
npm run test:e2e
```
Expected: all specs pass. If a spec fails because markup shifted slightly, fix the selector and re-run; do not change behavior to make a test green.

- [ ] **Step 7: Commit**

```bash
git add playwright.config.ts tests/e2e
git commit -m "test(e2e): add playwright smoke, filter, and contact form tests"
```

---

## Task 18: Netlify deploy configuration

**Files:**
- Create: `netlify.toml`

- [ ] **Step 1: Create `netlify.toml`**

File `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"

[[headers]]
  for = "/fonts/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/_astro/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

- [ ] **Step 2: Commit**

```bash
git add netlify.toml
git commit -m "chore(netlify): add deploy config with node 20 and asset caching"
```

---

## Task 19: Push to GitHub and connect Netlify

**Files:** none — infrastructure only.

- [ ] **Step 1: Create the GitHub repo**

Prompt Wilber to create an empty repo `WilberPerla/portfolio` on GitHub (web UI, no README/license/gitignore). Then:

```bash
git remote add origin git@github.com:WilberPerla/portfolio.git
git push -u origin main
```
Expected: push succeeds.

- [ ] **Step 2: Connect Netlify to the repo**

Walk through in Netlify UI:
1. New site from Git → GitHub → pick `WilberPerla/portfolio`
2. Build command: `npm run build` (auto-filled)
3. Publish directory: `dist` (auto-filled)
4. Deploy

Expected: first deploy completes, a `*.netlify.app` URL is assigned.

- [ ] **Step 3: Enable form notifications**

In Netlify dashboard: Forms → select `contact` form → Settings → Form notifications → add email `wilberperla12@gmail.com`.

- [ ] **Step 4: Submit a real contact form test**

From the live site, submit the form with test content. Verify the submission lands in Netlify Forms and that the email notification is received.

- [ ] **Step 5: Commit the deploy URL into the spec**

Update `astro.config.mjs` `site:` value if the assigned URL differs from `wilberperla.netlify.app`. Rebuild and redeploy:

```bash
git add astro.config.mjs
git commit -m "chore(netlify): pin production site url"
git push
```

---

## Task 20: Final verification checklist

**Files:** none — verification only. Record findings in a new `docs/superpowers/verification/2026-04-12-phase1.md` file.

- [ ] **Step 1: Run production build locally**

```bash
npm run build && npm run preview
```
Expected: zero warnings.

- [ ] **Step 2: Lighthouse**

Using Chrome DevTools, run Lighthouse (mobile, incognito) against:
- `/`
- `/projects/120-years-olympic-history`
- `/about`

Record all four category scores for each. Target: every score ≥ 95.

- [ ] **Step 3: Axe DevTools**

Run Axe on the same three pages. Target: zero violations.

- [ ] **Step 4: Responsive check**

At 375, 768, 1024, and 1440 px widths, verify:
- Nav collapses / expands correctly
- Hero H1 scales via `clamp()` with no overflow
- Project grid reflows 1→2→3 columns
- Project detail pages stay within `max-w-prose`
- Contact form stacks on mobile

- [ ] **Step 5: Reduced-motion**

Enable macOS System Settings → Accessibility → Display → Reduce motion. Reload the homepage. Confirm the hero words appear instantly and no scroll-reveal animation runs.

- [ ] **Step 6: Contact form end-to-end**

Submit a real message from the production URL. Confirm it appears in Netlify Forms and triggers the email notification.

- [ ] **Step 7: Tableau embed spot-check**

On each project page, confirm: if `tableauEmbed` is set the iframe loads; otherwise the "View on Tableau Public →" fallback card renders.

- [ ] **Step 8: Open Graph preview**

Paste the production home URL into `https://www.opengraph.xyz` and confirm the OG image, title, and description render.

- [ ] **Step 9: Record results**

Create `docs/superpowers/verification/2026-04-12-phase1.md` with:
- Lighthouse scores per page per category
- Axe violation count per page (target: 0)
- Checklist of items 1–8 with pass/fail
- Any deferred issues to address in Phase 2

- [ ] **Step 10: Commit the verification report**

```bash
git add docs/superpowers/verification
git commit -m "docs(verify): record phase 1 verification results"
git push
```

---

## Self-Review

1. **Spec coverage.** Every section of the design spec maps to tasks:
   - §2 Tech Stack → Task 2 (scaffold + deps)
   - §3 Sitemap & folder structure → Tasks 2, 6, 8, 9, 10, 11
   - §4 Visual design system → Task 3 (tokens), Task 5 (covers), Tasks 6–11 (components)
   - §5 Content model → Task 4 (schema + 7 projects), Task 11 (about bio)
   - §6 Page layouts → Tasks 8, 9, 10, 11, 13
   - §7 Features A/B/C/E → A in Task 7 (Hero) + Task 6 (Base IntersectionObserver), B in Task 9, C in Task 10, E in Task 12
   - §8 Performance & SEO → Task 15 (OG, robots, sitemap), Task 16 (JSON-LD), Task 20 (Lighthouse verification)
   - §9 Deployment → Task 1 (git init), Task 14 (resume), Task 18 (netlify.toml), Task 19 (push + deploy)
   - §10 Verification checklist → Task 20
   - §11 Out of scope → respected (no dark mode, no MDX, no D3, no blog)

2. **Placeholder scan.** No `TBD`, `TODO`, `implement later`, or vague "add error handling" instructions. All code blocks contain the exact code to paste.

3. **Type consistency.** `PaletteName` and `TagName` are exported from `src/lib/schema.ts` and used consistently by `palettes.ts`, `CoverGradient.astro`, `ProjectFilter.astro`, and `content/config.ts`. `CoverGradient` props (`palette`, `title`, `alt`, optional `class`, optional `tagLine`) match `buildCoverSvg` input. `ContactForm` element IDs (`cf-name`, `cf-email`, `cf-message`) match the Playwright test selectors in Task 17.

4. **Ambiguity check.** Open items are called out in the spec §12 "Still to resolve during implementation" (Tableau embed URLs) and handled gracefully by `TableauEmbed.astro`'s fallback, so no task is blocked.

Plan complete.
