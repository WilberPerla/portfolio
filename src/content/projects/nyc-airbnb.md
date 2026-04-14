---
title: "NYC Airbnb Market Analysis"
date: 2022-02-24
tagline: "A graphical analysis of Airbnb pricing, availability, and host behavior across the five New York boroughs."
cover:
  palette: rose
  image: nyc-airbnb.jpg
  alt: "Times Square in New York City at dusk with illuminated billboards"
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
