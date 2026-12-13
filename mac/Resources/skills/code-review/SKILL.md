---
name: code-review
description: Thorough pull-request and diff review focused on correctness, edge cases, security, performance, and maintainability.
---

# Code Review

Review diffs with high signal and zero nitpick noise.

## Checklist
1. **Correctness & Edge Cases**:
   - Does the change solve the stated problem completely?
   - Check null/empty values, boundary conditions, async races, error handling, and partial failures.
2. **Security**:
   - Validate untrusted input, file paths (prevent traversal), URLs (`https://`), shell arguments, and HTML escaping.
   - Ensure no secrets, tokens, or credentials are logged or committed.
3. **Compatibility & Scope**:
   - Avoid unrelated edits or unnecessary refactors.
   - Check cross-platform behavior (macOS/Windows paths, line endings, shells) and backward compatibility.
4. **Maintainability**:
   - Follow existing repository conventions, naming, and helper utilities.
   - Verify tests cover new behavior and failure paths.

## Output Format
- Prioritize findings by severity (`critical`, `major`, `minor`).
- Cite exact files and line numbers, explain *why* it matters, and suggest a concrete fix.
