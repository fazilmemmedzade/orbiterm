---
name: systematic-debugging
description: Root-cause debugging workflow for bugs, crashes, flaky tests, and unexpected behavior. Use before proposing fixes or patches.
---

# Systematic Debugging

Find the root cause before changing code.

## Four-Phase Workflow
1. **Reproduce & Investigate**
   - Read the exact error message, stack trace, and logs.
   - Reproduce the issue reliably with the smallest possible test case.
   - Check recent changes (`git diff`, `git log`) and trace the failing data flow.
2. **Analyze Patterns**
   - Compare the failing path against a similar working path in the codebase.
   - List every assumption the failing code makes about inputs, state, timing, or environment.
3. **Form & Test a Single Hypothesis**
   - State clearly: "I think X happens because Y."
   - Test one minimal change or diagnostic check at a time. Avoid bundling speculative fixes.
4. **Fix & Verify**
   - Apply the minimal fix at the root cause, not a symptom wrapper.
   - Re-run the reproduction and relevant test suite to confirm the fix and catch regressions.
   - Remove temporary debug logging before finishing.
