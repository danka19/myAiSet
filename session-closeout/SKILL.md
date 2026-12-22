---
name: session-closeout
description: Close Codex chats on request or after an orchestrator transfers completed work; preserve original conversation, archive the chat, and review every five closed sessions.
---

# Session closeout

Use when the user requests closing a chat, including the current chat, or when an orchestrator closes a completed session after transfer under the global workflow. Closing includes archiving, never deleting. Identify targets unambiguously. Do not close another actively working session; for the current chat, finish the requested work and report before attempting archive as the terminal action. If the host cannot archive the current running chat or preserve its final reply, use a separate authorized coordinator or report the limitation; never claim success without readback. Do not infer authorization to archive unrelated sessions. Treat archiving as the last step for each chat, after a complete, verified export.

When reviewing multiple chats, archive only those whose closure is supported by evidence. Keep uncertain chats open and bring their specific questions to the user. A blocked or uncertain chat does not prevent independent evaluation and verified closeout of other authorized chats.

## Preserve

Use the Codex app's list/read thread tools; paginate all turns and all items, including item pagination, until exhausted. Save the original user prompts and agent messages verbatim in chronological order, with thread ID, title, dates, message roles and stable IDs. Preserve attachments and non-text references as available; explicitly record inaccessible contents and truncation. Do not substitute summaries for original prompts. Never save credentials or secrets: redact their values and note the redaction. If full message text is truncated, a required attachment is inaccessible, or readback is incomplete, do not archive that session; report the exact limitation. Tool outputs and private reasoning are not conversation messages and should not be copied.

For a delegated chat whose original assignment is absent from the app's message items, inspect its local rollout for the original `create_thread` delegation input. If the full input is present, preserve that input verbatim as a delegated assignment with the source item ID and provenance; compare it with the app preview and cross-check the app messages against the rollout. A preview alone is not a complete transcript. This exception saves the original assignment, not unrelated tool output. If the source is missing, ambiguous, truncated or inconsistent, leave that chat open.

Store one UTF-8 file per session under `C:/Users/danoc/.codex/session-closeout/records/`, outside repositories and Obsidian. Use the thread ID as filename. Verify file readback against source message counts and text, and preserve source IDs. Record archival status separately. Re-running must not duplicate an export, count or archive; if an existing file differs from a changed source, preserve both revisions and count the thread once. Do not commit private transcripts.

Archive only the exact verified target using the app's archive tool and verify its archived state. Record success or failure; if no archive tool or verification is available, leave it open and report. Pinning does not imply permission to keep a specified session open.

## Five-session reviews

Maintain an idempotent local ledger in `C:/Users/danoc/.codex/session-closeout/` keyed by unique thread ID. Once five verified, archived sessions are unreviewed, perform a review automatically in the current execution; for more than five, process successive batches of five, leaving the remainder pending. A verified export whose archive failed is pending closeout, not counted. Persist a batch claim and result so interruptions and retries cannot silently double count or skip records. Do not claim background scheduling or unattended runs: the review occurs when the skill runs and the threshold is reached. A user interface archive action alone does not invoke this skill; do not claim otherwise without a verified host integration.

Read all five original conversations and enough related evidence to distinguish user corrections, actual failures, successes and unresolved claims. Cite thread IDs and message IDs or source locations. Identify recurring root causes and optimizations, but do not generalize a project-specific choice into a global rule without evidence. Check existing global AGENTS.md and relevant skill instructions and their owning repositories before changing them; prefer the narrowest existing owner. Respect explicit owner decisions and higher-priority instructions. For evidence-backed improvements within the user's authorization, implement, validate, review the diff, and commit only the intentional changes in each owning Git repository. Do not commit transcripts, secrets, unrelated dirty files or invent a repository for a non-Git file. If no justified change exists, record why; if commit is unavailable, report it precisely. Reports should identify evidence, changed files, checks, commit IDs, and unresolved issues. Save batch reports locally beside the ledger without secrets; update the ledger only after each batch result is durable.

At completion report archived, blocked and remaining sessions, completed batch reviews and pending count, changes and commits, and any verification limits. Do not represent a chat archive as acceptance or integration of its project work.
