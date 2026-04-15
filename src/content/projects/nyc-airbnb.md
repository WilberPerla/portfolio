---
title: "NYC Airbnb Market Analysis"
date: 2022-02-24
tagline: "A graphical analysis of how location, room type, and host behavior alone explain most of NYC Airbnb pricing — without needing a model."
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
template: case-study
impact:
  - "Quantified how much of NYC Airbnb pricing is explained by location, room type, and host behavior alone — no regression model required."
  - "Surfaced a professional-host premium of five to fifteen percent above one-listing hosts in the same neighborhood, evidence that operator scale captures consistent rent."
  - "Built the geographic pricing template I now reuse for any 'quick read on a market' request."
stats:
  - value: "2.4×"
    label: "Manhattan vs Brooklyn pricing"
  - value: "5"
    label: "Boroughs compared"
  - value: "5–15%"
    label: "Pro-host premium"
  - value: "300+"
    label: "Nights / yr near-hotel signal"
insights:
  - title: "Manhattan entire-home listings price 2.4× Brooklyn, 3.1× Queens"
    body: "The pricing gradient across boroughs tracks the underlying rental market almost exactly. Once you know that, you can stop blaming Airbnb dynamics for what's really a real-estate phenomenon."
  - title: "10+ listing hosts price 5–15% higher than one-listing hosts in the same neighborhood"
    body: "Controlling for neighborhood and room type, professional operators capture a small but consistent premium. Not enormous, but real — and worth knowing if you're a host benchmarking your own pricing."
  - title: "Minimum-night requirements cluster into three clean bands: 1, 2–6, and 30+"
    body: "The 30+ band is mostly Manhattan and is doing something different from the rest of the platform. It's a clean signal for operators or regulators looking for hotel-replacement use."
  - title: "Availability over 300 nights a year concentrates in a handful of neighborhoods"
    body: "These aren't part-time hosts. They're near-hotel operations clustered in specific blocks. The data identifies them in one chart, no model needed."
businessImpact:
  audiences:
    - "Travelers comparing borough value before booking"
    - "Hosts benchmarking their pricing against pro operators"
    - "Policy and city teams identifying hotel-style operations"
  decisions:
    - "Whether a listing is priced fairly for its block"
    - "Where regulation should target hotel-replacement use"
    - "How room-type mix shifts revenue inside a neighborhood"
skills:
  - "Geographic data analysis"
  - "Z-score feature engineering"
  - "Distribution analysis"
  - "Regulatory pattern detection"
  - "Spatial visualization"
closing: "Pricing transparency is mostly a question of asking the right comparison — what does this listing look like next to the rest of its block, not its city?"
---

## The problem

Airbnb pricing in New York feels opaque to both travelers and hosts. Listings on the same block can differ by hundreds of dollars a night, and the platform itself does not explain why. I wanted to see how much of that variation is actually explainable by location, room type, and host behavior alone — without building a full model.

## The approach

Starting from the AB NYC 2019 dataset, I cleaned location outliers, engineered a neighborhood price-per-night z-score so listings could be compared against their immediate context (not just the city as a whole), and built comparison charts across boroughs, room types, and host listing counts.

Visualization was deliberately split:

- **Static Seaborn** for distribution analysis where I wanted dense, paper-quality plots
- **Plotly** for spatial views where the geography is the story and the user needs to zoom

The aim was a clean, linkable notebook — the kind of "quick read on a market" deliverable that a stakeholder can scan in five minutes without losing the substance.
