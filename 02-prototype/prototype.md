# Prototype · Juno

## Prototype link

[Open Juno PM — Customer Signal Intelligence](https://designs.magicpath.ai/v1/pure-city-5638)

## What it demonstrates

A RocketShip Product Manager can review five customer themes, open the supporting sample tickets, and copy a five-section internal Markdown brief for human review. The evidence explorer contains 100 synthetic tickets covering bugs, customer feedback, Sales, Support, and Marketing.

## Debrief

- **What worked** — Evidence links filter the ticket explorer to the cited theme. The brief distinguishes ticket volume from distinct accounts and flags a suspected P0 for PM review.
- **What felt like a toy** — The demo uses a fixed synthetic dataset and predefined findings. It simulates the synthesis workflow.
- **Next pass** — Test the workflow with authorized data and measure how quickly PMs can confirm evidence and decide what to investigate.

## Run locally

From the repository root, run:

```sh
cd 02-prototype/app
npm ci
npm run dev
```
