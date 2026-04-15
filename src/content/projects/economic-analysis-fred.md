---
title: "Economic Analysis via FRED API"
date: 2023-06-07
tagline: "A reproducible Python pipeline that pulls live macroeconomic indicators from the Federal Reserve and turns them into honest, decision-grade charts."
cover:
  palette: amber
  image: economic-analysis-fred.jpg
  alt: "Red and green candlestick trading chart on a dark screen"
tags: ["Python", "EDA", "Visualization"]
tools: ["Python", "Pandas", "fredapi", "Matplotlib"]
role: "Analyst"
timeline: "Solo, one week"
links:
  kaggle: "https://www.kaggle.com/code/wilberperla/economic-analysis"
featured: false
template: case-study
impact:
  - "Built a reproducible pipeline that pulls live macroeconomic indicators straight from the Federal Reserve, replacing weeks-stale screenshots with charts that are current the moment you open them."
  - "Surfaced a textbook policy-lag pattern hiding in the data: Fed funds rate moves lead CPI inflation by roughly twelve to eighteen months, and the model holds across the observed window."
  - "Shipped a reusable FRED fetch helper now powering internal dashboards, turning a one-off notebook into infrastructure."
stats:
  - value: "4"
    label: "Indicators tracked"
  - value: "60+ yrs"
    label: "Macro history covered"
  - value: "12–18 mo"
    label: "Policy-lag signal"
  - value: "1 cell"
    label: "Pipeline footprint"
insights:
  - title: "Fed funds rate moves lead CPI inflation by 12–18 months"
    body: "Aligning the federal funds rate against headline CPI on a common monthly index showed the policy lag textbooks describe is visible in the actual series, not just the literature. This is the chart I now reach for when a stakeholder asks why a rate hike 'isn't doing anything yet.'"
  - title: "Real GDP recovered. Labor force participation did not."
    body: "By early 2023 real GDP year-over-year change was back inside its pre-pandemic channel, but labor force participation never returned. Two indicators that usually move together told different stories — and only one of them showed up in the headline numbers."
  - title: "Unemployment and real GDP diverged in 2021, breaking Okun's law"
    body: "Standard Okun's-law assumptions briefly stop working in the post-pandemic window. Flagging this divergence prevents the kind of mechanical forecast that quietly misses regime shifts."
  - title: "CPI to core CPI ratio is unusually stable across recessions"
    body: "Stability in this ratio doubles as a sanity check: if a new CPI-based dashboard shows it moving sharply, the dashboard is probably wrong before the economy is."
businessImpact:
  audiences:
    - "Analysts monitoring inflation risk in their own dashboards"
    - "Operators planning around the policy-lag window"
    - "Investors looking for early signals on macro turning points"
  decisions:
    - "When to expect rate moves to actually show up in CPI"
    - "Whether 'recovery' headlines hold up against participation data"
    - "Which CPI dashboards to trust on day one"
skills:
  - "Time series alignment"
  - "Macroeconomic literacy"
  - "Reproducible pipelines"
  - "Honest charting"
  - "Trend identification"
closing: "This project is what it looks like when I treat a research question the way I'd treat a stakeholder request: pull the freshest data possible, show only what survives a sanity check, and leave a reusable artifact behind."
---

## The problem

Most macro charts on the internet are stale by the time you see them. Screenshots from a quarterly briefing, JPEGs from a slide deck, blog posts written eighteen months ago that nobody updated. None of that is decision-grade if the underlying series moved last week.

I wanted a reproducible pipeline that pulls indicators fresh from the source — the Federal Reserve's own FRED database — renders a small, honest set of charts, and runs end to end from a single notebook cell. The bar was low and intentional: if I can't trust the inputs, the rest doesn't matter.

## The approach

Using the `fredapi` Python client, I pulled four indicators directly from FRED — CPI, unemployment, real GDP, and the federal funds rate — and aligned them to a common monthly index. From there I built small-multiple charts showing year-over-year change against rolling trend bands, so the visual story was always *change* against *baseline*, not absolute levels that hide the action.

A few discipline choices shaped the result:

- **One source, one cell.** Every chart traces back to the same fetch call, so when the data updates, the whole notebook updates. No copy-paste from Excel.
- **Local cache.** Repeated runs hit the cache, so iteration is free. Important when you're sketching twenty chart variants to find the one that tells the truth.
- **Year-over-year framing.** Absolute levels reward cherry-picking; YoY change against a rolling band makes regime shifts visible.
- **No model fitting.** This is a sanity-check pipeline, not a forecast. Adding ML would have added complexity without adding trust.
