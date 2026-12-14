---
name: scanlab-cropping-release-qa
description: "Run before every ScanLab Cropping Windows Qt/qmake release and hotfix, for candidate acceptance, crash investigations across workflows, and release retests. Excludes ScanLab Multiplatform."
---

# ScanLab Cropping release QA

## Establish identity and expectations

Read the owning AGENTS.md, docs/README.md, release checklist, development guide, verification checklist and current release plan. Locate the user-selected candidate. Record branch, source SHA, executable path, version, SHA-256, a hash manifest of DLLs and plugins, actual loaded module paths and search order, settings isolation, OS, scale and equipment. Compare build sources, tests and runtime to the release head. Never identify a build by version alone. Inspect changes since the last accepted release and open findings including the historical reproducers linked from the release checklist. Prior temporary probes are optional evidence. Recreate missing cases from the reproducers.

Before taking expected results from docs or tests, derive independent operator criteria. Preserve original bytes and links, keep the last usable project on failure, make failures visible and retryable, allow only committed output, keep pages unique, complete, in order and at the right scale, and require responsiveness and clean closure. Reconcile these criteria with accepted behavior and add new combinations from this release.

## Execute on disposable data

Use isolated settings, synthetic distinct colors and page IDs, Unicode paths, sentinel outputs and disposable directories per process. Keep customer data, credentials and dumps out of Git. Obtain explicit authorization before using the owner's live profile. Never interfere with other processes or fill a real disk. Run real Windows startup and close where authorized. Document any hardware or license boundary and test-only flags. Check packaged imports. Build or verify the relevant binaries and run all repository QtTest suites and app_integration. Use Windows Qt for modal tests. Put package libraries/plugins first, supply missing test-only dependencies separately.

Partition project/Watch, export, geometry/lifetime across independent sessions where available under project delegation rules. Use one writer per isolated fixture. Cross-review failures against source and observed artifacts. Exercise actual UI entry points and manual gestures alongside automation. Record direct controller calls separately. For each area pair success with a fault, a near miss, recovery, reopen and an adjacent workflow.

- Projects and Watch. Alternate valid, missing, truncated, unrelated and old projects. Cover create, rename, remove with both deletion settings, partial import and reprocess, collisions, Windows write locks on XML and images, delayed and replaced inputs, blocked recovery folders and a controlled process interruption after claim. Compare tree hashes, counters, paths, source retention and next arrival after restart.
- Exports. Use paired/single/paired rows with a gap, all and reversed ranges, separate files and combined outputs, numbering across 9999, JPEG, TIFF compression variants, PDF and PDF/A. Cancel, corrupt a middle working file, occupy or lock destinations, fail after one output, retry. Capture first-attempt files before retry. Independently decode every frame, render and compare page identities, spacing, dimensions and counts. Validate archival output against the selected profile (currently 1b) with veraPDF and ordinary PDF controls. A valid file can still omit a page.
- Geometry and stability. Mix mode switches, A4 disconnect/retry, independent frame sizes, drag, rotation, held sliders, Preview, Apply All, Escape, title-bar close, project replacement, Watch and autosave during dialogs. Check multiple display scales, focus, stale windows and saved data. Repeat in-process over worker intervals and across cold starts. Test normal close separately from forced teardown. Check physical capture, slow device and measured A4 when available.

## Decide and record

Derive required hardware and manual gates from the release scope and owner decisions. Use a bounded watchdog per owned process. Set and record a deadline from a healthy control and workload size. On timeout inspect responsiveness, progress and modal dialogs before diagnosing a hang. Record time, exit status, hangs, resource trend, repeats and controls. Distinguish injected termination, harness failure, real crash and artificial lifetime risk. Reproduce failures in a fresh process with package dependencies and trace the first broken invariant. Retain failures even when another run passes.

Write a dated English report under docs/verification and link it from the owning release record. Include exact candidate, cases, outcomes, reproducers, side effects, cross-review, limits and verdict. Keep untested gates open. Block readiness for crashes, hangs, lost or overwritten data, false success or failed required acceptance. Require persistent regression tests for fixes, red before green where feasible. Rerun original faults, controls and the full gate on the integrated candidate after changes. Compare packaged contents to the tested candidate. Never transfer a pass across changed binaries or dependencies. This gate grants no packaging or publication permission.
