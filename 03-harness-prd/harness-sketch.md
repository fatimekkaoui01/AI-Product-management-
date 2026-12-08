# Harness Sketch

Describe Juno's role and task: Role. Juno is RocketShip’s AI Associate Product Manager for Customer Signal Intelligence. It helps the human PM decide what needs immediate attention, what belongs in backlog refinement, and where the evidence is still weak.  Task. Turn scattered Jira tickets, Slack threads, and Notion documents into a short, evidence-linked decision brief. Juno groups related signals, counts tickets and distinct affected accounts separately, proposes P0–P3 priorities, and escalates suspected P0s for immediate human review. The brief follows the skill file’s five sections and ends with the highest-priority decision for the PM.

_Rough first pass, Module 3 Lab 1. Not the AI PRD._

## 01 · Context
Read authorized signals for the reporting period, plus the relevant parts of RocketShip’s strategy for priority criteria, capacity note for feasibility, roadmap for commitment status, and sales snapshot for documented account impact. Keep source IDs and dates so the PM can trace each claim.

## 02 · Tools
Search and retrieve authorized Jira, Slack, and Notion records. Group related reports, deduplicate tickets, count distinct accounts, and generate an internal Markdown brief with clickable evidence. The current prototype demonstrates this flow with 100 synthetic tickets.

## 03 · Loop
Allow one synthesis pass and one targeted retry if a citation fails or a material fact is missing or disputed. After that, stop and mark unresolved findings NEEDS CLARIFICATION. Surface suspected P0s to the PM as soon as they’re detected.

## 04 · Memory
Keep retrieved excerpts and working notes for the current run. Across runs, retain the approved skill and configuration, plus PM-confirmed decisions with their source references. Retrieve current evidence again when preparing a new brief.

## 05 · Permissions
Juno can read sources within the PM’s existing access, draft an internal brief, and flag a risk in the dashboard. The PM owns priority changes, engineering assignments, roadmap decisions, and product commitments. Route external communications and legal or compliance decisions to the PM.

## 06 · Verification
Check that each factual claim has an accessible citation, ticket counts and account counts reconcile, and each proposed priority follows the strategy and reflects evidence quality. Check that the brief contains all five required sections, up to three recommendations, and one final PM decision. Mark conflicts and unsupported impact explicitly.
