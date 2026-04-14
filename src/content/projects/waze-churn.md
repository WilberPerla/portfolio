---
title: "Waze User Churn Prediction"
date: 2023-07-29
tagline: "A predictive model identifying Waze users most likely to churn, so retention programs can reach them before they uninstall."
cover:
  palette: indigo
  image: waze-churn.jpg
  alt: "Muted vintage world map showing continents and country borders"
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
