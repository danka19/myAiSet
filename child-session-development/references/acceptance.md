# Engineering and acceptance checks

Scale depth to risk. Record the applicable checks in the brief before implementation. A shared rule, recurring fault or unstable result warrants the complete relevant set.

## Reproduction and design

- Recreate the original input, state, clock and action when available. Follow the first divergence through intake, interpretation, storage, projection and visible result. Inspect alternate entry points, imports, retries, fallback logic and older data. Preserve the baseline before changing a rule or its test.
- Apply SOLID through one owner per invariant, narrow interfaces and explicit state transitions. Use validated values to exclude invalid combinations. Otherwise reject them before persistence, publication or rendering. Preserve prior good state when a transition fails, make first-use failure distinguishable from an empty result, and test recovery. A correct refusal may still violate availability.
- Prefer pure functions for decisions. Use objects where they protect invariants or resource lifetimes. Separate decisions from I/O, inference and presentation. Reuse the existing source of truth across adapters. Add abstractions only for a real responsibility or reuse.
- Keep stable domain constants with their owner, adjustable values in domain configuration, environmental values in runtime configuration and copy in the resource layer. Avoid example-specific branches, hardcoded outcomes, duplicate rules and unexplained tuning. Model genuine variation as data.
- Explicit evidence determines identity, relationship and causation. Preserve ambiguity and sources. Never substitute a convenient record or treat model output, a shared label or incidental order as proof.

## Falsification and review

Preserve a failing regression before fixing when feasible. Pair it with a valid control, a one-fact near miss and a structurally similar unfamiliar example. When reproduction fails, retain the trace and uncertainty. Check both sides of meaningful thresholds. Vary order, ties, new IDs, dates, retries and cold versus warm state. Compare equivalent outcomes while allowing legitimate differences.

For writes, check partial failure, concurrent changes, restart, idempotent replay, conflict, rollback, compatibility and unaffected records. Compare the response with independently reopened data and actual user-visible output. Use disposable data and bounded experiments. Keep private artifacts out of version control.

At the first working slice inspect the diff and both success and consequential failure paths. At delivery repeat on the combined build. Reviewers should try counterexamples independently. Challenge a changed oracle against the requirement, preserve the original failure and never loosen a threshold just to pass. Report first attempts, repetition counts and separate harness failures from application behavior.

## Visual and interaction work

Before interface edits use [ui-ux-specialist](../../ui-ux-specialist/SKILL.md) for the required read-only prepass with goals, constraints, evidence and representative checks. Preserve exact owner choices. When a material choice is open, show the proposed result in the real scenario and viewport with tradeoffs and obtain explicit approval before applying it. Continue independent work meanwhile. A workaround that changes the experience is itself a choice.

Repeat the ordinary journey on the integrated revision. Compare matched before, during and after states. Inspect identities, topology, clipping, actual visible ink, text, controls, focus, camera, source access and return position separately where relevant. Check narrow and wide layouts and restore after interruption. Neither totals nor metadata can establish readability. For meaning-sensitive work let an unbriefed reader describe the result before sharing an answer key.

Obtain the independent UX postpass and resolve in-scope findings. Record any unavailable review, viewport, device or manual check. Keep specialist opinion, automated verification and the owner's verdict separate. A successful example does not confer product-wide approval.
