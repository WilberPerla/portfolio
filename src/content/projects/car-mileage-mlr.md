---
title: "Car Mileage: MLR and ANOVA"
date: 2022-04-22
tagline: "A teaching dataset worked the way a real consulting question should be: every assumption tested, every model compared, every residual explained."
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
template: case-study
impact:
  - "Took a teaching dataset and worked it like a real consulting question — every assumption tested, every model compared, every residual explained, no skipping."
  - "Pushed adjusted R² from 0.69 (weight alone) to 0.82 by adding the predictors that survived ANOVA, and dropped one (displacement) for stability."
  - "Caught a heteroscedasticity flag at low MPG and reported it as a limitation rather than papering over it with a transform."
stats:
  - value: "0.82"
    label: "Adjusted R²"
  - value: "69%"
    label: "Variance from weight alone"
  - value: "VIF 7.4"
    label: "Collinearity flag"
  - value: "4"
    label: "Predictors tested"
insights:
  - title: "Weight alone explains 69% of MPG variance"
    body: "Before adding anything else, weight is doing most of the work. That single fact is the right baseline for every subsequent decision about which predictors actually earn their place in the model."
  - title: "Displacement and horsepower are collinear (VIF 7.4)"
    body: "Both look significant in isolation, but they're carrying overlapping information. Dropping displacement improved model stability with negligible loss of fit — a textbook example of why you don't trust a regression coefficient until you've checked VIF."
  - title: "Origin matters even after controlling for weight and horsepower"
    body: "Origin captures real engineering and design differences in the era — emissions standards, transmission choices, body materials. It is not just a placeholder for 'foreign vs domestic.'"
  - title: "Residuals were heteroscedastic at low MPG"
    body: "Rather than transforming the dependent variable to hide it, I flagged it as a limitation. Honest disclosure is more useful than a Box-Cox patch that nobody downstream will remember to undo."
businessImpact:
  audiences:
    - "Anyone teaching MLR who wants assumptions checked, not assumed"
    - "Engineers separating physics from manufacturer effects"
    - "Reviewers who want to see honest residual diagnostics, not just R²"
  decisions:
    - "Which predictors actually survive collinearity adjustment"
    - "Whether origin captures real signal or just omitted variables"
    - "When to transform the data versus disclose the limitation"
skills:
  - "Multiple linear regression"
  - "ANOVA"
  - "Collinearity diagnostics (VIF)"
  - "Residual analysis"
  - "Model comparison (AIC, adjusted R²)"
closing: "A regression line is the easy part. The work is everything you do before and after it — and the discipline to leave a flag where the model breaks instead of patching the chart."
---

## The problem

The MPG dataset is a standard teaching set, but most write-ups stop at a single regression line and a triumphant R². I wanted to work it the way I would actually work a consulting question — test the assumptions, compare models against each other, and explain the residuals instead of pretending they were not there.

## The approach

I fit a multiple linear regression on miles per gallon against weight, horsepower, displacement, and origin, then ran an ANOVA to isolate which regressors were actually pulling their weight once collinearity was accounted for.

From there:

- **Assumption checks** for normality of residuals, homoscedasticity, and influence (Cook's distance, leverage)
- **Model comparison** between the full model and a reduced model using both adjusted R² and AIC, not just adjusted R²
- **VIF on every predictor** to catch the displacement / horsepower overlap before it distorted the coefficients
- **Limitation reporting** for the heteroscedasticity at the low-MPG end, written as a flag rather than fixed with a transform
