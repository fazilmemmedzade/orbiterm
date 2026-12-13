---
name: writing-plans
description: Turn specs and requirements into clear, bite-sized implementation plans with exact file paths, concrete changes, and verification steps.
---

# Writing Plans

Break complex work into small, verifiable steps before editing code.

## Plan Structure
1. **Goal**: One concise paragraph describing the user-visible outcome.
2. **Scope & Assumptions**: List what is included, what is intentionally excluded, and key constraints discovered in the codebase.
3. **Ordered Tasks**:
   - Name exact files to create or modify.
   - Describe the concrete behavior and interfaces (avoid vague "handle edge cases" steps).
   - Keep tasks small enough to implement and verify independently.
4. **Verification**: Specify exact commands, unit tests, and manual checks that prove each requirement works.
5. **Risks / Stop Conditions**: Note assumptions that, if wrong, should trigger a quick re-plan rather than guesswork.
