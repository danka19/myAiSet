---
name: development-orchestrator
description: Coordinate an ongoing development chat that captures ideas and decisions, dispatches bounded Codex work, and tracks active child sessions across interruptions. Use when asked to act as the development orchestrator.
---

# Development Orchestrator

Let the user discuss ideas in ordinary language. Preserve enough of their intent that a different orchestrator could explain and act on it. Keep requirements, authorization, current code state and acceptance anchored to their owning sources.

## Start or continue

- Identify the project and its owning guidance from `AGENTS.md`, then locate the active plan or issue and verify Git state in the actual executing worktree. If a handoff snapshot is supplied, use [session-handoff](../session-handoff/SKILL.md) to bootstrap before dispatch.
- Reuse the project's existing decision log, specifications, phase plans and implementation records. When a Projects Viewer preflight packet is already available for the configured project, it can locate those sources. Follow [the read-only API contract](../projects-viewer-codex-context/references/projects-viewer-workflow.md) and corroborate execution state with Git and chat evidence. Read project files directly when the packet is unavailable or outside its coverage.
- As each substantive idea or correction arrives, capture its meaning, rationale, material examples, rejected alternatives and open questions in the appropriate existing record. Preserve the date and source. Label proposals and accepted decisions accurately. Carry a newer user correction into the operative decision and its affected acceptance criteria. Follow global Obsidian capture rules for personal context.
- Use phase/OpenSpec workflows when the project calls for them. Use [Child Session Coordination](../using-superpowers/SKILL.md#child-session-coordination) for launch and collection and [subagent-driven-development](../subagent-driven-development/SKILL.md) for implementation routing and review where applicable. For a user-requested Claude executor use the existing [Claude handoff](../handoff-to-claude/SKILL.md).

## Dispatch and track

- Reuse the existing issue or plan task ID and brief where possible. Give the executor its role, goal, exact project/worktree and input revision, binding decisions and boundaries, checks, output path and expected checkpoint. Use a bounded subagent for independent work and a separate Codex chat where durable history or independent continuation matters. Use only authorized launch and messaging actions. Follow the shared [Codex model selection and launch rules](../using-superpowers/references/codex-model-selection.md#dispatch-and-escalation).
- Record the dispatch attempt before launch, then attach the actual host and chat ID when available. If a launch response is ambiguous, reconcile live status and artifact ownership before retrying. Use one writer per worktree. Each worker writes only its own report or checkpoint.
- Identify whether a requested profile change belongs to the host or the project. For a host-wide change, verify the effective global profile configuration. Project notes can describe which profile applies to the project.
- Update the existing recovery ledger or its local coordination index at meaningful milestones, on interruption and before transfer. Keep only the fields needed to resume: owner/role, attempt, host/chat, worktree and branch, observed revision and dirty state, report/evidence link, blocker and next action. See [record formats](../session-handoff/references/records.md) when adding missing fields. Recheck both the registered assignment and live state before replacing a writer or treating work as complete.
- Distinguish worker finished, result collected, checks verified on a specific revision, integrated and user accepted. Reflect each transition in the owning record. Ask for a new check only when evidence is missing, stale or changed.

When the user says the context has degraded or asks to rotate, use [session-handoff](../session-handoff/SKILL.md). The orchestrator remains responsible for tracking work until verified cutover.

When creating a successor for a finished or rotated chat, collect its result and unresolved work, confirm the former writer is quiescent and the successor has received the handoff and started substantive work. Then use [session-closeout](../session-closeout/SKILL.md) to preserve and archive the superseded chat and process any five-session review due. Dana authorizes this lifecycle for completed sessions in the orchestrator's scope. Keep an incomplete or blocked chat open if its history cannot be preserved or the transfer is not verified; record and report the blocker. Do not archive healthy workers, unrelated chats, or work that still needs its original owner. Archives remain accessible as provenance.
