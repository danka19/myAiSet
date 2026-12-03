# Handoff records

Use existing project artifacts wherever they already carry the factual record. These are copyable prompts and field lists, not a second project backlog. Store operational state outside Git, under the Codex user's `orchestration/<project-key>/` directory unless an existing private location serves the same purpose. Identify the repository and host explicitly. Use one coordinating writer for its index and one report owner per attempt. Keep secrets and unrelated transcripts out of packets.

## Coordination index

Maintain a small current Markdown file with project identity, active orchestrator host/chat, latest verified snapshot, optional provisional snapshot, owning plan or issue tracker and the active attempts. For each attempt record stable task ID, attempt identifier, owner/role, dispatch intent, actual host/chat if known, worktree/branch and checkpoint reference. Include whether new dispatch is paused. Preserve one active owner. When changing owner or snapshot, write the complete updated index to a sibling temporary file, replace the index using an atomic same-volume rename or replace on the host, then read it back. If replacement fails, use the previous index and reconcile before retrying.

## Worker checkpoint

```markdown
# Worker checkpoint
Task and attempt:
Role, host and chat:
Observed at:
Worktree, branch, base SHA and current SHA:
Working-tree status and recovery location:
Last verified step and evidence path:
Checks run against this revision:
Checks still pending:
Status, blocker and first safe next action:
```

Capture when a meaningful unit completes, the worker blocks, a candidate is ready for review, or the coordinator requests a pause. Specify whether the worker is still writing. A same-host dirty worktree can be retained in place. Moving unfinished work requires an authorized recoverable revision or patch plus relevant untracked artifacts. A test result on another SHA is historical evidence.

## Orchestrator snapshot

```markdown
# Session handoff
Snapshot ID, time and verified/provisional status:
Project root, repository and host:
Current/replacement role and assignment:
Owning plan, task IDs and current objective:
Binding current decisions and sources:
Important reasons, rejected options and open questions:
Active/unfinished work and checkpoint paths:
Source cutoffs and checked evidence:
Gaps, contradictions and which actions depend on them:
First safe next action and current dispatch owner:
```

Keep the first read short. Give pointers to the chat/turn where accessible, decision or spec anchors, Git revisions and evidence paths. Include the role and task ID in the bootstrap and link its brief and worktree from the snapshot or the index it references. Pin latest verified state only after reading it back. A provisional packet can support unaffected work and must show its limits.

## Bootstrap and first-turn receipt

```text
You are the <role> for <project>, assigned to <task ID or coordination scope>.
Read <project AGENTS.md path> and handoff snapshot <absolute path or inline packet>.
Follow the named brief and current decisions. Verify the relevant Git state and
source references. Return your role and assignment, snapshot ID, observed branch
and revision, binding constraints, source-backed progress, gaps and first safe
next action. If replacing the orchestrator, wait for verified activation before
dispatching or changing shared state.
```

A receipt should name at least one verified source detail beyond the bootstrap wording. Distinguish statements that were recorded by the previous chat from observations made during the new session. For inaccessible files, report the exact gap and the minimal information needed. A receipt is a startup check; the owning workflow supplies task verification and user acceptance.
