---
title: 'AURA: customer targeting from plain-language criteria'
year: 2026
kind: Work, with team
status: Production
featured: true
order: 2
summary: Marketing users describe the customers they want. An agent turns that into filters, the user confirms, and the query runs as a queued job.
stack: [Python, LangGraph, FastAPI, PostgreSQL, DuckDB, Parquet, Airflow]
trace:
  steps:
    - { label: Plain-language criteria }
    - { label: LangGraph agent writes filters, llm: true }
    - { label: User confirms }
    - { label: Queued job }
    - { label: DuckDB on Parquet }
  metrics:
    - at: 5
      label: processing time, estimated
      from: about 15 min
      to: 1 to 2 min
      note: on a table of about 130 million rows
---

I built the filter logic, the confirmation step, the job queue and the Parquet ETL in Airflow. Our team moved the source data from PostgreSQL tables to Parquet queried with DuckDB.
