---
title: 'AURA: customer targeting from plain-language criteria'
year: 2026
period: Jan to Jun 2026
kind: Work, with team
status: Production
featured: true
order: 2
stack: [Python, LangGraph, FastAPI, PostgreSQL, DuckDB, Parquet, Airflow]
figure:
  before: about 15 min
  after: 1 to 2 min
  note: Estimated processing time on a table of about 130 million rows.
---

Marketing users describe the customers they want in plain language. A LangGraph agent turns that into filters, asks the user to confirm, then runs the query as a queued job. I built the filter logic, the confirmation step, the job queue and the Parquet ETL in Airflow. Our team moved the source data from PostgreSQL tables to Parquet queried with DuckDB.
