---
title: Dynamic thresholds and a one-year payload projection
year: 2025
kind: Work, with team
status: Production
featured: true
order: 3
summary: Monitoring bounds that follow the data from region down to city, and a payload forecast a year ahead.
stack: [Python, Quantile regression, Prophet, Airflow]
trace:
  steps:
    - { label: Monitoring data }
    - { label: Quantile regression and Prophet }
    - { label: Bounds and a one-year projection }
    - { label: Scheduled in Airflow }
  metrics:
    - at: 3
      label: projection MAPE
      to: about 3.3%
      note: Prophet, on a held-out slice of the most recent period
---

I fit quantile regression at 0.05 and 0.95, so the bounds follow the data at each level from region down to city. A Prophet model projects payload a year ahead. Both run on a schedule in Airflow.
