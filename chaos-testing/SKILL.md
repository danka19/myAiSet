---
name: chaos-testing
description: "Use for hands-on application chaos testing, fault injection, exploratory stress and recovery checks across workflows. Includes «хаос-тестирование», «пошатай приложение», «полный хеппи хаус». Works across projects, including desktop, web, mobile, CLI, services and background jobs."
---

# Chaos testing

Try to disprove that ordinary users can trust the application. Exercise the real candidate, mix features, follow surprising results and produce replayable evidence. A green suite is a baseline. A plan alone is sufficient only for a planning request or when execution is blocked.

## Define the experiment

- Find the executing branch, build and normal entry points. Record revision, local changes, runtime and actual dependencies, package identity or hash where relevant, settings, device and display. Keep project-specific release gates and historical reproducers, including any specialized QA skill. Recreate missing probes from the behavior they tested.
- Map user journeys and shared state from the running product, requirements, recent changes and prior failures. Include neglected features, alternate paths, transitions between tools and unchanged neighbors. For a broad request cover every reachable major workflow, prioritize irreversible loss, silent errors, shared writers and recent changes. Name the omissions. For a scoped request stress its boundaries and neighbors within scope.
- Before reading test expectations, write what must survive, what may change, what must never happen and what the user should see. Reconcile with owner decisions. Distinguish a defect from unclear requirements or an improvement opportunity. Include friction such as a disabled retry, lost focus, unexplained delay or ambiguous partial success.
- Use disposable profiles, synthetic distinguishable items and known pre-existing outputs. Keep a pristine copy and a manifest of expected identities, contents, order and links. Isolate each trial except for intentional concurrency within it. Substitute local test dependencies for live services. Keep real user data, external actions and other processes out of the experiment. Never exhaust host resources or disrupt shared infrastructure. Limit this workflow to functional reliability and recovery.

## Execute successive passes

1. **Control.** Run the applicable suites and an ordinary successful journey from start through close and reopen. Measure normal completion and responsiveness. Verify the test rig observes the intended instance and can detect a changed result. Separate direct calls, simulations and instrumented builds from normal UI, CLI or service results.
2. **Break one assumption.** Pair a healthy case with a fault, a near miss differing in one fact, recovery, reopen and the next unrelated operation. Use the matrix below. Confirm the fault actually occurred at the intended point. Capture the first failure and partial state before retrying.
3. **Collide workflows.** Make a second operation touch the same selection, queue, document, cache or destination while the first is pending. Contrast repeated delivery of one operation with distinct operations competing for the same resource. Observe reads during writes. Vary which finishes first. Combine faults and user actions after isolating them. For example, edit during autosave, switch documents, let the old save finish late, then reopen both. Repeat on a different subject and check unaffected work.
4. **Explore beyond the script.** Run bounded sequences of ordinary actions selected from the current state. Bias toward neglected transitions, reversals, awkward timing and rapid changes of mind. Mix a meaningful goal with detours. Check invariants after each transition and once background work settles. Record the initial fixture, random seed when used, actual actions, timing and completion order. Replay the trace, since a seed alone cannot reproduce scheduling. Vary one condition, then pursue new symptoms even if a first defect is already confirmed.
5. **Repeat and recover.** Exercise warm cycles across worker intervals and fresh starts. Compare resource trends, latency and residual files or jobs with the control. Reopen persisted results independently. Verify a fresh item can still complete after failure, cancellation and retry.

### Choose disturbances by surface

Invent cases specific to the product beyond this matrix. Take a promise from one feature and use another feature to change a fact it relies on. For each newly exposed failure, look for the same assumption in sibling paths, reverse the order and check the next session.

| Surface | Variations to combine where applicable |
| --- | --- |
| Inputs and identity | Empty, single, many, limit minus one / at / plus one, gaps, equal labels with different IDs, reordered or repeated items, Unicode, old formats, missing or truncated middle item, mixed valid and invalid batch. |
| Interaction and navigation | Double activation, keyboard versus pointer, back, undo/redo, Escape versus window close, leave a dialog open during refresh, change selection during drag, remove last item and add another, resize, rotate, zoom, scroll and return. Compare actual visible content, focus, control availability and saved state at matching viewports. |
| Storage and publication | Occupied destination, input and output overlap on disposable copies, locked file, simulated quota or write failure, changed input, failure after one item, interruption before commit and after commit before acknowledgment. Check staged and published outputs separately. |
| Timing and dependencies | Slow, absent or returning device or service, delayed, duplicated or reordered completion, background refresh, timeout followed by late success, repeated submission, concurrent editors, stale state, clock or date boundary via test clock. |
| Lifetime and load | Close normally while busy, cancel at successive checkpoints, suspend/resume, replace active work, restart during recovery, repeat until several background cycles have elapsed. Contrast forced exit of a disposable child with graceful shutdown. |

Set a bounded workload and watchdog from the healthy control and available resources. Stop escalating on isolation failure, unexpected external effects, unsafe resource growth or risk to real data. Stop only processes created for the trial. Check progress, overlays, modal dialogs and worker activity before calling a timeout a hang. Continue independent safe cases. Finish when the agreed scope and recovery checks are exercised or a stated bound is reached. Report remaining gaps.

## Verify independently and report

- Compare input evidence, stored state, actual output and what the user was told. Validate each affected item and untouched sentinel. Decode or reopen artifacts with an independent reader where possible. A successful exit, valid file, equal totals or screenshot can conceal a duplicate, omission, wrong order or stale link. Check the contract for atomic versus partial completion and safe retry.
- Minimize failing sequences without losing the original. Repeat from clean state with a passing neighbor. Record failures over attempts, timings and exact build. Trace the earliest divergence. Separate observed impact from suspected cause, injected exits from crashes, slow work from hangs, and rig errors from product failures. Preserve intermittent failures even after a green rerun.
- Lead with user impact and reproducible findings. Include expected versus observed outcome, minimal steps, first-attempt evidence, recovery result, controls, coverage by surface, skipped checks and residual risk. Keep private artifacts out of version control. Follow the owning project's evidence and reporting rules.
- Keep acceptance open for data loss, silent incorrect results, crashes, hangs or missing required checks. Testing alone grants no release, redesign or repair authorization. For requested fixes preserve a failing regression first where feasible, then repeat the original trace, controls, adjacent workflows and required gates on the integrated candidate. Recheck package identity before carrying results forward.
