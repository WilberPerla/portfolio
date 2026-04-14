---
title: "Exploring 120 Years of Olympic History"
date: 2021-03-17
tagline: "An EDA of 271k athlete records across 120 years of the Games, uncovering how geopolitics, Title IX, and host-country advantage reshaped Olympic outcomes."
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
