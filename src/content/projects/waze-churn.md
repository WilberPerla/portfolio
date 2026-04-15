---
title: "Waze User Churn Prediction"
date: 2023-07-29
tagline: "A churn classifier built on observable Waze user behavior alone, with the metric retention teams actually use: precision at the top decile."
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
template: case-study
impact:
  - "Built a churn classifier on observable Waze user behavior alone, with no explicit churn drivers in the dataset to lean on."
  - "Reached 0.81 ROC AUC with gradient boosting versus a 0.72 logistic baseline — most of the lift came from non-linear feature interactions, not heavy feature engineering."
  - "Surfaced precision at the top decile of three times the base rate, the number that actually decides whether a retention campaign is worth shipping."
stats:
  - value: "0.81"
    label: "Gradient boosting ROC AUC"
  - value: "3×"
    label: "Top-decile precision lift"
  - value: "3"
    label: "Models compared"
  - value: "+0.09"
    label: "Lift over logistic baseline"
insights:
  - title: "Device type carried real predictive weight after controlling for activity"
    body: "iPhone versus Android remained meaningful even once session frequency and intensity were held constant. It was the most counterintuitive finding in the project, and the one most likely to change a retention team's targeting logic."
  - title: "Gradient boosting beat logistic regression by ~0.09 ROC AUC"
    body: "Most of the lift came from non-linear interactions between drive frequency and session length, not from new features. The lesson: when the relationships are non-monotonic, model class matters more than feature work."
  - title: "Top-decile precision was 3× the base rate"
    body: "Accuracy is the metric you report when nobody is going to do anything with the model. Top-decile precision is the metric you report when the team is about to spend money on a campaign — it answers 'if I target the riskiest 10%, how many do I actually catch?'"
  - title: "Calibration was poor for logistic and acceptable for gradient boosting after isotonic regression"
    body: "Raw probabilities from the logistic model could not be trusted as such. Isotonic recalibration on the gradient boosting model brought it into a usable range for downstream targeting decisions."
businessImpact:
  audiences:
    - "Retention PMs choosing who to target with re-engagement campaigns"
    - "Mobile teams understanding device-type signal beyond intuition"
    - "Data scientists tuning calibration before reporting probabilities"
  decisions:
    - "Whether a model is good enough to drive a campaign budget"
    - "Which features carry signal beyond their obvious meaning"
    - "When to recalibrate before reporting probabilities"
skills:
  - "Binary classification"
  - "Gradient boosting"
  - "Calibration analysis"
  - "Behavioral feature engineering"
  - "Top-decile evaluation"
closing: "Accuracy is the metric you report when you don't know what the team will do with the model. Top-decile precision is the metric you report when they're about to spend money."
---

## The problem

Waze treats churn as the decisive retention metric, but the dataset itself exposes very few explicit churn drivers. The interesting question was whether you can predict churn from observable behavior alone — frequency, session length, device, intensity — and which of those behaviors actually move the needle.

## The approach

I framed the problem as binary classification on a cleaned Waze user dataset. Feature engineering was deliberately session-based: drives per active day, navigation intensity, device type, ratio of long-trip to short-trip sessions. The aim was features that a product team could actually reproduce without instrumentation changes.

Three model candidates, evaluated honestly:

- **Logistic regression** as a transparent baseline
- **Random forest** to catch any obvious feature interactions
- **Gradient boosting** as the production-grade option

Evaluation deliberately did not stop at accuracy:

- **ROC AUC** for overall ranking quality
- **Precision at the top decile** because that is the number a retention campaign actually optimizes
- **Calibration curves** to check whether the predicted probabilities meant what they claimed
- **Isotonic recalibration** on the gradient boosting model once the raw probabilities proved off
