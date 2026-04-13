# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is Wilber Perla's personal portfolio website — a Data Science/Analyst portfolio built on the **Massively** template by HTML5 UP. The site showcases data projects (Python, SQL, Tableau) and links out to Kaggle notebooks, Tableau Public, and GitHub.

## Previewing the Site

Open any HTML file directly in a browser — no build step or server required. The site is static HTML/CSS/JS.

```bash
open index\ copy.html   # The actual portfolio
open index.html          # Original template (reference only)
```

## File Structure Notes

- **`index copy.html`** — the actual portfolio being built (Wilber's customized version)
- **`index.html`** — the original unmodified template; kept as reference
- **`generic.html`** — "About Me" page (currently still has template placeholder content)
- **`elements.html`** — UI component reference page from the template
- **`images/`** — project screenshots and background images referenced by the portfolio
- **`assets/`** — CSS and JS files (**missing from repo** — must be obtained from the HTML5 UP Massively template download at html5up.net)

## Critical: Missing Assets

The `assets/` directory (containing `css/main.css`, `css/noscript.css`, and all JS files) is **not present** in this repository. The HTML files reference:
- `assets/css/main.css`
- `assets/css/noscript.css`
- `assets/js/jquery.min.js`, `jquery.scrollex.min.js`, `jquery.scrolly.min.js`, `browser.min.js`, `breakpoints.min.js`, `util.js`, `main.js`

These come from the HTML5 UP Massively template and must be present for the site to render correctly.

## Template Architecture

The Massively template uses:
- **Scrollex** (`jquery.scrollex.min.js`) — scroll-triggered animations
- **Scrolly** (`jquery.scrolly.min.js`) — smooth scroll behavior
- **Font Awesome** — icons loaded via `main.css`
- CSS classes like `is-preload`, `fade-in`, `post featured`, `posts` (grid), `image fit`, `image main` control layout
- The `#intro` div has a special full-screen parallax background using `images/bg.jpg`

## Portfolio Content (index copy.html)

- **Nav links**: Projects (index.html), About Me (generic.html), Resume (Google Docs link)
- **Social icons**: LinkedIn, Kaggle, Instagram, GitHub
- **Featured project**: 120 Years of Olympic History (Kaggle EDA)
- **Grid projects**: NYC Airbnb, Car Mileage MLR, Economic Analysis (FRED API), Waze Churn, SQL Yelp Dataset, Tableau Repository
- **Contact footer**: New York, NY — wilberperla12@gmail.com
- Project images are custom (not the template's placeholder pics) — stored in `images/` with descriptive names like `Olympic Game.jpg`, `Waze.jpg`, etc.
