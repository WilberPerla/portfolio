---
title: "Exploring 120 Years of Olympic History"
date: 2021-03-17
tagline: "An EDA of 271k athlete records across 120 years of the Games, surfacing how geopolitics, women's inclusion, and host advantage actually shaped Olympic outcomes."
cover:
  palette: sage
  image: 120-years-olympic-history.jpg
  alt: "Sprinter crouched in starting blocks on a red athletics track"
tags: ["Python", "EDA", "Visualization"]
tools: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"]
role: "Analyst"
timeline: "Solo, two weeks"
links:
  kaggle: "https://www.kaggle.com/code/wilberperla/eda-20-years-of-olympic-history"
featured: true
template: case-study
impact:
  - "Validated three historical forces — Cold War politics, women's inclusion, and host-country advantage — using a single 120-year dataset of 271,116 athlete records."
  - "Quantified the host advantage: nations win thirty-two percent above their ten-year rolling medal average when hosting, statistically significant at p < 0.01."
  - "Built the longitudinal-EDA template I now reuse for any 'show me how this changed over time' question."
stats:
  - value: "271,116"
    label: "Athlete records analyzed"
  - value: "120 yrs"
    label: "Span (1896–2016)"
  - value: "+32%"
    label: "Host country advantage"
  - value: "p < 0.01"
    label: "Statistical significance"
insights:
  - title: "Women crossed 50% representation in 2016 — a full century late"
    body: "The first women competed in 1900, but parity in event count did not arrive until Rio 2016. Plotting the participation curve makes the slope of progress legible in a way headline-friendly milestones never do."
  - title: "Host nations outperform their ten-year rolling average by 32%"
    body: "Comparing each host's medal count against its own ten-year rolling baseline isolated the host effect from underlying program strength. The lift was consistent across eras and significant at p < 0.01."
  - title: "Medalists are four years younger than they were in 1980"
    body: "Most of the shift traces back to gymnastics and swimming cohorts, not a sport-wide trend. Disaggregating by event matters before announcing a generational story."
  - title: "Cold War boycotts show up cleanly as medal-count inversions"
    body: "1980 and 1984 are visible as mirror-image dips for the USSR and USA respectively. Geopolitics leaves a fingerprint on the medal table even when the participating countries try to pretend it didn't."
businessImpact:
  audiences:
    - "Sports analysts modeling host-country effects"
    - "Historians measuring Title IX-era participation gains"
    - "Olympic committees benchmarking program strength against the global trend"
  decisions:
    - "Whether to weight host bias when forecasting medal counts"
    - "How to frame women's-inclusion timelines for current sponsors"
    - "Which sports actually drive the medalist age shift"
skills:
  - "Longitudinal EDA"
  - "Statistical hypothesis testing"
  - "Historical data normalization"
  - "Reusable plotting layers"
  - "Trend isolation"
closing: "What looks like sports trivia is actually a clean record of how policy, politics, and participation reshape outcomes — if you treat the dataset like history instead of a leaderboard."
---

## The problem

Olympic datasets usually get treated as sports trivia. Someone counts the medals, draws a leaderboard, calls it a day. I wanted to test whether a single, consistent dataset could expose much broader historical forces — the Cold War, the slow integration of women's events, the host-country effect — without leaving Python or fitting a model.

## The approach

I loaded the Kaggle Olympics dataset (271,116 athlete rows from 1896 to 2016), standardized country codes across political changes (Soviet successor states, German reunification, Yugoslavia), and built a reusable plotting layer in Matplotlib and Seaborn so every chart inherited the same conventions.

The analysis then covered four threads:

- **Medal trends by NOC** over the full window, normalized for participation
- **Athlete age and BMI** distributions over time, by sport
- **Women's participation** as both event count and athlete count
- **Host advantage** tested against each host's own ten-year rolling baseline rather than against a global average, which would have conflated host bias with overall program strength
