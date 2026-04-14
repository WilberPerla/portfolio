---
title: "Yelp SQL Profiling and Insights"
date: 2023-05-11
tagline: "Profiling the Yelp dataset in pure SQL to extract business review insights without touching Python."
cover:
  palette: teal
  image: yelp-sql.jpg
  alt: "Empty modern restaurant dining room with wooden tables and warm lighting"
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
