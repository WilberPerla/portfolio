---
title: "Yelp SQL Profiling and Insights"
date: 2023-05-11
tagline: "A full Yelp dataset profile written in nothing but SQL — the toolset most analysts actually have when a new dataset lands on their desk."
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
template: case-study
impact:
  - "Profiled the entire Yelp peer-review dataset using nothing but SQL — the toolset most analysts actually have when a dataset lands on their desk for the first time."
  - "Surfaced a clear 'honeymoon' window: review volume drops sharply after a business's third year, then stabilizes — useful for any category manager planning marketing spend by business age."
  - "Showed elite reviewers calibrate around the mean instead of skewing it, which has direct implications for how platforms should weight elite signals in reputation systems."
stats:
  - value: "0"
    label: "Lines of Python"
  - value: "Year 3"
    label: "Honeymoon dropoff point"
  - value: "Power law"
    label: "Review volume distribution"
  - value: "5+"
    label: "Tables joined for the profile"
insights:
  - title: "Elite users write longer, more balanced reviews — and cluster ratings tighter"
    body: "Elites do not skew the platform toward one extreme; they pull it toward the mean. That has direct consequences for any reputation system that weights elite signals more heavily, because the implicit assumption is usually the opposite."
  - title: "Review volume drops sharply after a business's third year, then stabilizes"
    body: "There is a clear honeymoon window before businesses settle into a steady-state review cadence. Category managers planning marketing spend by business age should treat year three as the inflection, not year one."
  - title: "A small number of businesses absorb a disproportionate share of review traffic"
    body: "The distribution is closer to a power law than a long tail. That changes how you think about everything from data sampling to recommendation surfacing — long-tail strategies that work elsewhere quietly fail here."
  - title: "Checkins correlate with review volume but not with star rating"
    body: "People show up at well-known places but do not necessarily rate them higher. It was the most surprising finding in the project and the one I would chase further with proper text analysis."
businessImpact:
  audiences:
    - "Category managers planning marketing spend by business age"
    - "Platform teams designing reputation and elite programs"
    - "Analysts who only have SQL access to their warehouse and need real answers anyway"
  decisions:
    - "When to invest in business retention versus acquisition"
    - "Whether elite reviewer programs reduce noise or amplify it"
    - "Where to focus follow-up analysis once the shape of the dataset is known"
skills:
  - "SQL profiling"
  - "Multi-table joins"
  - "Distributional analysis"
  - "Power-law detection"
  - "Hypothesis-driven querying"
closing: "You can answer most business questions in SQL alone if you let the queries grow up — and the constraint usually makes the answers cleaner, not weaker."
---

## The problem

Most Yelp analyses jump straight to NLP or dashboards. I wanted to see how much useful business insight you could extract using nothing but SQL — which is often what a real analyst has when a new dataset first lands on their desk and Python is not yet on the table.

## The approach

I profiled every table in the Yelp peer-review dataset, then wrote join-heavy queries to connect businesses, reviews, checkins, and tips into a single coherent picture.

From there I worked through a set of guided business questions:

- **Which categories over-index in complaints?** Joined business categories against review sentiment proxies
- **How does review volume change with business age?** Bucketed reviews by business tenure and looked for inflection points
- **Do elite users actually behave differently from regular reviewers?** Compared length, distribution, and star variance side by side
- **What does the review-volume distribution actually look like?** Tested power-law versus long-tail explicitly rather than eyeballing it

The discipline was deliberate: every answer had to be reproducible from a single SQL block, and every join had to be justified before it landed in the query.
