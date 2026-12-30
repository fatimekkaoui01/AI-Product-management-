# Prototype · Juno

## Prototype link

[Open Juno PM — Customer Signal Intelligence](https://designs.magicpath.ai/v1/pure-city-5638)

## What it demonstrates

The prototype demonstrates how Juno addresses RocketShip’s Signal Collapse by transforming scattered customer feedback into prioritized, evidence-backed product insights.

Through a centralized dashboard, PMs can review five customer themes, explore 100 synthetic tickets, distinguish ticket volume from distinct affected accounts, identify potential P0 risks, and generate a structured decision brief.

The use case combines Insights and Augmentation, reducing manual analysis while preserving human ownership of product decisions.
## Debrief

- **What worked** — The interactive evidence explorer, traceable findings, and structured prioritization make the workflow actionable and transparent. Human review of suspected P0 incidents reinforces trust and accountability.
- **What felt like a toy** — The prototype relies on synthetic data and predefined findings rather than live integrations and dynamic AI analysis. It validates the intended user experience, not yet AI reliability or business impact.
- **Next pass** — Connect authorized Slack, Jira, and Notion sources, implement dynamic synthesis, and test with PMs against the human evaluation rubric. Target a 60% reduction in analysis time, a 90% evaluation pass rate, and zero critical guardrail violations.

## Run locally

From the repository root, run:

```sh
cd 02-prototype/app
npm ci
npm run dev
```
