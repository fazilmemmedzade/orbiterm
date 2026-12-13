---
name: test-driven-development
description: Red-green-refactor workflow for implementing features and bug fixes. Write a failing test first, implement minimally, then refactor cleanly.
---

# Test-Driven Development

Drive design and correctness with fast, focused tests.

## Cycle
1. **Red — Write a failing test**:
   - Capture the exact expected behavior or bug reproduction.
   - Run the test and confirm it fails for the expected reason (not a typo or import error).
2. **Green — Write the simplest passing code**:
   - Implement only what is needed to satisfy the test.
   - Re-run the test and confirm it passes.
3. **Refactor — Clean up safely**:
   - Remove duplication, clarify naming, and tighten boundaries while keeping all tests green.
4. **Repeat** for each requirement and edge case (empty input, boundary values, invalid input, errors).

## Guidelines
- Test observable behavior rather than internal implementation details.
- Keep tests deterministic, isolated, and fast.
- Never silently skip or weaken a failing assertion to make a suite pass.
