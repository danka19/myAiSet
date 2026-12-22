---
name: session-closeout
description: Close specified Codex chats by preserving original conversation and archiving them, and periodically improve agent workflows from batches of five closed sessions.
---

# Session closeout

Use when the user requests closing specified sessions. Closing includes archiving the specified chats, never deleting them. Identify targets unambiguously and do not close active sessions. Do not infer authorization to archive other sessions. Treat archiving as the last step for each chat, after a complete, verified export.

## Preserve

Use the Codex app's list/read thread tools; paginate all turns and all items, including item pagination, until exhausted. Save the original user prompts and agent messages verbatim in chronological order, with thread ID, title, dates, message roles and stable IDs. Preserve attachments and non-text references as available; explicitly record inaccessible contents and truncation. Do not substitute summaries for original prompts. Never save credentials or secrets: redact their values and note the redaction. If full message text is truncated, a required attachment is inaccessible, or readback is incomplete, do not archive that session; report the exact limitation. Tool outputs and private reasoning are not conversation messages and should not be copied.

Store one UTF-8 file per session under `C:/Users/danoc/.codex/session-closeout/records/`, outside repositories and Obsidian. Use the thread ID as filename. Verify file readback against source message counts and text, and preserve source IDs. Record archival status separately. Re-running must not duplicate an export, count or archive; if an existing file differs from a changed source, preserve both revisions and count the thread once. Do not commit private transcripts.

Archive only the exact verified target using the app's archive tool and verify its archived state. Record success or failure; if no archive tool or verification is available, leave it open and report. Pinning does not imply permission to keep a specified session open.

## Five-session reviews

Maintain an idempotent local ledger in `C:/Users/danoc/.codex/session-closeout/` keyed by unique thread ID. Once five verified conversation files are unreviewed, perform a review automatically in the current execution, whether or not archive operations succeeded; for more than five, process successive batches of five, leaving the remainder pending. Persist a batch claim and result so interruptions and retries cannot silently double count or skip records. Do not claim background scheduling or unattended runs: the review occurs when the skill runs and the threshold is reached.

Read all five original conversations and enough related evidence to distinguish user corrections, actual failures, successes and unresolved claims. Cite thread IDs and message IDs or source locations. Identify recurring root causes and optimizations, but do not generalize a project-specific choice into a global rule without evidence. Check existing global AGENTS.md and relevant skill instructions and their owning repositories before changing them; prefer the narrowest existing owner. Respect explicit owner decisions and higher-priority instructions. For evidence-backed improvements within the user's authorization, implement, validate, review the diff, and commit only the intentional changes in each owning Git repository. Do not commit transcripts, secrets, unrelated dirty files or invent a repository for a non-Git file. If no justified change exists, record why; if commit is unavailable, report it precisely. Reports should identify evidence, changed files, checks, commit IDs, and unresolved issues. Save batch reports locally beside the ledger without secrets; update the ledger only after each batch result is durable.

At completion report archived, blocked and remaining sessions, completed batch reviews and pending count, changes and commits, and any verification limits. Do not represent a chat archive as acceptance or integration of its project work.
