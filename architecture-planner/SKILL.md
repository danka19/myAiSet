---
name: architecture-planner
description: "Plan new or changed architecture, data contracts, service boundaries, or security decisions. Skip already accepted designs and routine implementation."
---

# Architecture Planner

Use for an unresolved architecture decision or a requested architecture plan. Reuse accepted designs during ordinary implementation; do not repeat architecture review solely because a task touches existing boundaries.

## Workflow

1. Read applicable project rules and only the documents relevant to the architectural decision.
2. Search existing code, tests, and docs for related concepts.
3. Identify raw facts, accepted human decisions, open decisions, constraints, risks, and explicitly primary user outcomes. Before timing or sequencing advice, locate relevant active execution, including another branch/worktree when applicable; distinguish its evidence from an older planning snapshot.
4. Propose the smallest architecture that supports the next validated user-valued workflow, including the experience and quality the user identified as essential. Minimizing implementation effort does not authorize replacing that outcome with a simpler technical demonstration.
   When timing is a deciding constraint, compare feasible options against remaining time and reserve for verification and handoff. Label effort estimates and state what a first runnable slice must demonstrate before committing.
5. Separate accepted decisions from options and unresolved questions.
6. Update durable docs when the plan changes architecture, setup, operations, security, roadmap status, or data contracts.

## When visual or interaction quality is a primary requirement

Apply this section when the user makes the visual/interactive experience central to the product, not to every project with a UI.

- Preserve the user's references, metaphors, intended feel, information relationships and uncertainty in a discoverable brief. Distinguish the requested experience from a generic component name such as dashboard or map.
- Trace that intent to a concrete deliverable, owning phase, dependencies and user-facing acceptance evidence. An adjective in the concept or a note that richer presentation comes later is not sufficient coverage.
- Place a bounded design checkpoint before the relevant rendering/interaction decisions become expensive to reverse: explore suitable visual directions and test a representative interactive slice. Choose fidelity and scope for the uncertainty; do not require a full design system, a fixed number of options or the entire future product by default.
- Label technical plumbing proofs, functional UI, selected visual target and implemented experience separately. Record what an accepted scaffold proves and which experience requirements remain open; do not reuse its acceptance as approval of a visual direction never shown.
- Separate deferred capabilities from their visual language. Deferring a complete domain mechanic does not automatically defer an interaction metaphor or essential visual character needed by the current product. Schedule later polish separately from the representative quality needed to evaluate the product's core value.
- Let interaction feasibility inform frontend/rendering choices. A convenient initial technology is not a ceiling on the accepted experience. Prototype the risky spatial/navigation behavior before committing to a detailed implementation; retain existing service/data boundaries unless evidence requires a change.
- If the work is already underway, position the checkpoint before the next affected decision using the actual executing plan. Unaffected foundational work can continue; do not recommend restarting a phase or stopping unrelated implementation from a stale snapshot.

When a constraint would reduce or defer the user's primary experience, explain the tradeoff and retain the accepted requirement until the user changes it. This is a scope decision, not a reason to insert approval requests into ordinary reversible work.

## Output Shape

Include:

- decision summary;
- module/service/data boundaries;
- tradeoffs;
- rejected options;
- verification strategy;
- traceability from primary user outcomes to a deliverable, phase and representative acceptance evidence when applicable;
- documentation updates;
- open human decisions.
