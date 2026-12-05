---
title: 'Naru: a text-to-SQL chatbot that answers simple questions without an LLM call'
year: 2026
period: Nov 2026
kind: Work
status: Staging, GLiNER router in shadow mode
featured: true
order: 1
stack: [Python, Google ADK, GLiNER2.5, LoRA, PostgreSQL, FastAPI, pytest]
measured:
  - {
      label: 'Skill top-1, GLiNER',
      baseline: '0.194',
      result: '0.992',
      best: true,
    }
  - { label: 'Entity F1 (147 gold)', baseline: 'n/a*', result: '0.928' }
  - { label: 'Fast-path precision', baseline: '83%', result: '100%' }
  - {
      label: 'Template data shown, p50',
      baseline: '1,287 ms',
      result: '178 ms',
    }
  - {
      label: 'LLM-routed questions, p95',
      baseline: '3,844 ms',
      result: '3,886 ms',
    }
note: 'Baselines are the zero-shot model, the first fast-path version and the pipeline before the fast path. The fast path answered 52% of 157 test cases and got 63 of 63 right. Questions that still go through the LLM router did not get faster. *The zero-shot model returned no entities. The code is in a private company repository.'
---

The network quality team needed answers from monitoring data during holiday events without writing SQL. I built the chatbot on Google ADK with a three-step router: rules plus kNN first, a deterministic slot fast path second, the LLM last. I also set up a read-only database role, SELECT-only SQL templates and a safety test suite.

For the router I fine-tuned GLiNER2.5 with LoRA, so one call returns intent, skill and entities. I assembled a test set of 440 human-written questions and split the training data by sentence pattern, so no test sentence leaks into training.
