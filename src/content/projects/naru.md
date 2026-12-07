---
title: Multi-agent text-to-SQL assistant for network monitoring
year: 2026
kind: Work
status: Staging
featured: true
order: 1
summary: Answers questions about monitoring data without SQL. Simple questions skip the LLM router and take a deterministic fast path.
stack: [Python, Google ADK, GLiNER2.5, LoRA, PostgreSQL, FastAPI, pytest]
trace:
  routes:
    - { id: fast, label: Fast path }
    - { id: llm, label: LLM router }
  steps:
    - { label: Question }
    - { label: Rules + kNN }
    - label: Router
      variants:
        - { route: fast, label: Slot fast path }
        - { route: llm, label: LLM router, llm: true }
    - { label: SELECT-only SQL template }
    - { label: Answer summary, llm: true }
  metrics:
    - at: 3
      route: fast
      label: fast path precision
      from: 83%
      to: 100%
      note: 63 of 63 right, on 52% of 157 test cases
    - at: 4
      route: fast
      label: data shown, p50
      from: 1,287 ms
      to: 178 ms
      note: against the pipeline before the fast path
    - at: 3
      route: llm
      label: LLM-routed, p95
      from: 3,844 ms
      to: 3,886 ms
      flat: true
      note: No faster. The gain is on the fast path only.
---

The network quality team needed answers from monitoring data during holiday events. I built the assistant on Google ADK with a three-step router, a read-only database role and a safety test suite.

I also fine-tuned GLiNER2.5 with LoRA so one call returns intent, skill and entities. It runs in shadow mode for now. Skill top-1 went from 0.194 to 0.992 on 440 human-written questions.
