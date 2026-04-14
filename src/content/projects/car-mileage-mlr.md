---
title: "Car Mileage: MLR and ANOVA"
date: 2022-04-22
tagline: "Multiple linear regression and ANOVA on the classic MPG dataset to model what actually drives fuel efficiency."
cover:
  palette: slate
  image: car-mileage-mlr.jpg
  alt: "Open desert highway stretching toward distant mountains under a blue sky"
tags: ["Python", "Statistics", "ML"]
tools: ["Python", "statsmodels", "scikit-learn", "Pandas"]
role: "Analyst"
timeline: "Solo, one week"
links:
  kaggle: "https://www.kaggle.com/code/wilberperla/mpg-dataset-mlr-anova"
featured: false
---

## Problem
The MPG dataset is a standard teaching set, but most write-ups stop at a single regression line. I wanted to work it the way I would work a real consulting question: test the assumptions, compare the models, and explain the residuals.

## Approach
I fit a multiple linear regression on miles per gallon against weight, horsepower, displacement, and origin, then ran an ANOVA to isolate which regressors were actually pulling their weight once collinearity was accounted for. I checked residuals for normality, homoscedasticity, and influence, and compared the full model against a reduced model using adjusted R-squared and AIC.

## Key findings
- Weight alone explains roughly 69 percent of MPG variance; adding horsepower and origin pushes adjusted R-squared to 0.82.
- Displacement and horsepower are strongly collinear (VIF 7.4), and dropping displacement improves model stability with negligible loss of fit.
- Origin is statistically significant even after controlling for weight and horsepower, reflecting real engineering differences in the era captured.
- Residuals were mildly heteroscedastic for low-MPG observations, which I flagged as a limitation rather than patching with a transform.

## Results
A teaching-grade walkthrough of MLR done properly, with every assumption explicitly checked. I still reuse the residual-diagnostic helper functions from this notebook in client work.
