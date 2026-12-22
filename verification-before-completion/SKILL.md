---
name: verification-before-completion
description: "Match completion claims to current evidence for changed artifacts. Skip unrelated research and repeated checks of unchanged results."
---

# Verification Before Completion

Make the exact claim supported by the available evidence. Inspection, an executed check, and an untested expectation are different evidence levels.

## Selecting Verification Scope

Use the project's verification matrix and the change's concrete risks. Run the complete selected command, inspect its result and exit status, and relate it to the exact claim. A focused check does not establish release readiness; a small local claim does not require the whole suite.

Reuse evidence for the same artifact snapshot and relevant environment. Re-run affected checks when changes invalidate that evidence. Required release/phase gates still apply; avoid repeating them solely to restate a result.

## Behavioral coverage

- Derive cases from the expected behavior and the change, including normal success, supported variations, alternate successful outcomes, invalid or missing input, and relevant boundaries. For each negative case, verify both the expected error or fallback and any state that must be preserved.
- For expected anomalies in processing workflows, check the disposition of each affected unit, preserved state and valid work, the visible reason, and what permits a retry or recovery. Equal row totals do not establish correct matching when identity matters.
- Where the workflow can fail, repeat, or be interrupted, consider dependency failure, partial completion, cancellation, restart, duplicate actions, retries, and concurrency. Include pre-existing data and environment differences when the changed behavior depends on them.
- Choose the largest useful set of distinct cases within the authorized scope. Group equivalent inputs and use boundaries and representative variations rather than a Cartesian product. Prioritize critical risks under constraints. Reuse the suite, add focused regression tests when existing tests would miss changed behavior, and use other verification methods when they better match the risk.
- In substantive work, validate the primary outcome and at least one meaningful contrasting outcome at the first working slice when both apply. At delivery, report which relevant cases passed, the evidence type and any significant cases still open.

## Completion

- For a request to open or launch an application, inspect the window or tab actually presented to the user and identify the requested screen. If reporting an integrated feature, reach it from the main application's normal entry point. Report a separately launched component or a successful health check at the level actually observed.
- Check that the requested deliverable exists and the intentional diff matches the scope.
- For a bugfix, establish the relevant failure/reproduction and evidence that it is resolved when testing is authorized.
- Report what was actually checked and any remaining limitation. A subagent's completion message is not proof of the work product; inspect its evidence and changed artifacts.
- When the user explicitly excludes tests or a check cannot run, state that it was not run. Do not substitute another test runner, fabricate success, or silently mark an unverified gate passed.
- A commit or draft PR can preserve work with disclosed limitations when authorized; do not call it tested or release-ready without the required evidence.
