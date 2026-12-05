---
title: Dynamic thresholds and a one-year payload projection
year: 2025
period: Mar to Jun 2025
kind: Work, with team
status: Production
featured: true
order: 3
stack: [Python, Quantile regression, Prophet, Airflow]
figure:
  label: MAPE
  after: about 3.3%
  note: Prophet projection, on a held-out slice of the most recent period.
---

I fit quantile regression at 0.05 and 0.95, so the monitoring bounds follow the data from region down to city level. A Prophet model projects payload a year ahead. Both run on a schedule in Airflow.
