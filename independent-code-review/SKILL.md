---
name: independent-code-review
description: Perform a read-only, fresh-context review of a Git branch and its local changes before release or merge. Use when asked to inspect the candidate independently and give a release verdict.
---

# Independent code review

Conduct the review in a session without the development conversation. Start from the requirements, repository and intended base. If you participated in implementation, route the review to a fresh context under the applicable session rules. If unavailable, disclose the limitation before claiming independence. Establish findings from the code and tests directly.

## Establish the candidate

1. Start with `git status --short --branch --untracked-files=all`. Record HEAD and the base ref and commit. Use the requested base, otherwise the integration target (normally main). If the target is ambiguous, resolve it from repository or PR evidence or ask.
2. Inspect `git diff <base>...HEAD` for committed changes since the merge base, `git diff --cached` for staged changes and `git diff` for unstaged changes. List untracked files with `git ls-files --others --exclude-standard` and inspect relevant contents separately. Reconcile these layers with the actual working-tree result. Call out if a local edit fixes or introduces a defect absent from the committed candidate.
3. Trace changed behavior through entry points, callers, contracts and relevant tests. Look for consequential behavior, security, performance and compatibility defects. Exclude personal style preferences. Run focused non-destructive checks where feasible. Preserve the user's files, index and refs. Identify skipped checks and recheck status and revision if the candidate may have moved.

## Deliver the verdict

Separate confirmed defects from hypotheses. Within each group sort by severity (Critical, High, Medium, Low). Give each finding a file and line range, triggering scenario, consequence and minimal verification. Explain the decisive code path or observed result for confirmed defects. For hypotheses name the missing evidence and how to obtain it. Report a clean review plainly when appropriate.

End with a release recommendation for the exact candidate reviewed, fixes required before release, and outstanding checks. Distinguish the committed branch verdict from the local result when they differ. Keep fixes as recommendations.
