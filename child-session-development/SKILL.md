---
name: child-session-development
description: Coordinate development, defect investigation and acceptance through one architect-orchestrator and separate Codex child sessions. Use for «разработка через дочерние сессии», parallel implementation waves, splitting fixes across sessions, or supervising their integration. A request for a proposal alone authorizes planning only.
---

# Development through child sessions

Use one accountable orchestrator per delivery scope. Combine [development-orchestrator](../development-orchestrator/SKILL.md) for continuity with this workflow for deciding boundaries, execution and acceptance. Apply project rules and the user's latest choices. Keep workflow instructions global. Put product rules, rationale, rejected options, decisions, specs and reproducible evidence in the owning project.

## Establish the mandate

Determine the requested endpoint before dispatch. An investigation ends with evidence. An investigation followed by a proposal also delivers executable assignments. Implementation includes integration and verification within the authorized scope. For a requested transfer, verify that the successor has started the substantive work. Keep these endpoints distinct from release and owner acceptance. Preserve existing approvals and follow the host's current permissions for delegation, creating and messaging chats. Never infer a new permission from a template.

The orchestrator owns scope, interfaces, sequencing, evidence, ordinary-use checks and decisions to return work. In an architect-only assignment delegate all product edits and conflict resolution. Keep technical acceptance independent of authorship. Executors report to the orchestrator and cannot expand scope, dispatch another team or approve their own changes. Keep the user informed of concrete progress, material tradeoffs and genuinely missing decisions.

## Pin the evidence and design

1. Locate the executing checkout and normal entry point. Read its AGENTS, current work item, accepted examples, corrections and reasons for rejected approaches. Check worktrees, actual branch, base commit, status, active merges and writers. Distinguish a checked-out candidate from the version running or packaged. Compare any later changes before reusing evidence. Preserve unrelated work.
2. State the expected user experience before seeing a candidate. Identify what must hold, what must be impossible and what may vary. Include one plausible incorrect outcome. Preserve provisional decisions as provisional. Use existing architecture, phase and OpenSpec workflows when applicable. Preserve the primary experience even if implementation is hard.
3. For defects follow [the engineering and acceptance checks](references/acceptance.md). Reproduce the earliest broken rule, distinguish observation from suspected cause and group symptoms by responsibility. When asked for chaos testing use [chaos-testing](../chaos-testing/SKILL.md) on a real isolated candidate and collect a broader register before proposing the split. Retain failures and untouched controls.
4. Sketch the smallest design covering the actual variants. Name the state owner, inputs, outputs, invariants, dependencies, public interfaces, failure semantics and a representative check. Resolve cross-cutting contracts first. Assign migrations, shared formats, publication, common fixtures and other shared responsibilities to one owner each. Use a separate architecture review for consequential shared decisions.

## Plan execution waves

Choose the coordinator and executors separately. For Dana's chaos-testing workflow use Astra for the audit orchestrator. Follow the requested worker model independently, including Sol for the parallel investigators when specified. Verify the actual coordinator model before activation. If the user requests a replacement, stop the outgoing team's work, retain partial evidence, verify quiescence and transfer the scope to the new session.

Draw dependencies around the rule and write set. Two tasks may run concurrently when they can start from the same verified revision and neither changes assumptions or resources the other needs. Shared read-only evidence is fine. If both need the same writer, publish the contract first or serialize the conflicting slices. For example, parallelize independent evidence collection for rendering and recovery, sequence a receipt schema change before its dependent adapters, then test them together.

Use [the assignment and return formats](references/assignments.md) for each meaningful packet. State which tasks can start together, which wait, why, and the integration and rollback order. Choose the smallest useful team.

- Keep coordination, integrated verification and tightly coupled decisions in the parent.
- Use a bounded subagent for a small isolated task or independent read-only review when authorized.
- Use a separate child session for substantial independent implementation needing its own history, worktree, long-running tests or later continuation. A child session and a subagent are different execution modes. Respect the user's explicit choice.
- Select model and effort by the [launch rules](../using-superpowers/references/codex-model-selection.md). Honor an explicit family such as Sol, pass both settings when supported, respect fixed roles and record actual settings. If a separate session is unavailable, report that limitation and continue permitted work. Do not imply an assignment has started based on a plan.

For a proposal-only request, use available evidence and read-only inspection. Describe unrun reproductions as proposed checks, label unverified assumptions and identify which task will establish the missing facts. Stop before dispatch or edits. When the request includes a real investigation followed by a proposal, complete the investigation and report observed results first. Keep implementation assignments unstarted.

## Dispatch, supervise and recover

Follow [child session coordination](../using-superpowers/SKILL.md#child-session-coordination) and [the recovery records](../session-handoff/references/records.md). Record dispatch intent before launching. Isolate concurrent writers in separate branches and worktrees from the verified base. Attach Git-created checkouts when the host requires it. Use separate temporary data, ports, build outputs and checkpoints. Give the child absolute paths and have it confirm the actual checkout even when the sidebar opens the default project directory.

Verify the actual conversation ID, model, effort, role, working path, revision, restrictions and first observed step. If launch is ambiguous, inspect recent threads, checkpoints and Git before any retry. Use bounded waits and collect artifacts. Reuse the same executor for corrections when available. Keep healthy independent work moving when one task blocks. For an out-of-scope edit or a changed interface, pause affected writes, inspect the diff, reassign ownership explicitly and recheck dependencies. Never overwrite another writer's changes.

When interrupted, reconcile the ledger against live state. Preserve recoverable commits and uncommitted work. Replace a writer only once its old attempt is quiescent. Use [session-handoff](../session-handoff/SKILL.md) for a new orchestrator. Pause dispatch, verify the successor's receipt against the immutable snapshot, transfer the single active owner, then confirm real work has begun. A new chat ID alone proves creation only.

## Accept the combined result

- Review the first working slice and final diff against the contract. For significant changes use independent read-only review of requirements and code quality on the exact candidate. Return blockers with a replay and recheck revised commits. Keep unresolved findings open even after a passing retry.
- Integrate reviewed commits in dependency order, preserving unrelated changes. Keep one integration writer. Inspect the combined diff, run affected checks after each merge, and repeat the shared workflow, recovery, required full suite and applicable chaos cases on the final revision. Refresh evidence when code, packaging or dependencies change.
- Report what was reproduced, corrected, verified, integrated, accepted by the owner and left open separately. Include the exact revision, tests with denominators, unresolved or intermittent failures, skipped surfaces and scope of any human verdict. Update the owning records and commit only intended changes. Follow [session-report](../session-report/SKILL.md) on technical completion.
