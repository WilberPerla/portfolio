---
title: "Economic Analysis via FRED API"
date: 2023-06-07
tagline: "Pulling live macroeconomic indicators from the Federal Reserve FRED API to track inflation, labor, and GDP trends in Python."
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
