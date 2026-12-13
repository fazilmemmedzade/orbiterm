---
name: webapp-testing
description: Verify local web apps end-to-end with Playwright by inspecting DOM state, console logs, network errors, and screenshots.
---

# Webapp Testing

Test running web applications systematically from the user's perspective.

## Workflow
1. **Start & Wait**: Launch the app/server on a known port and wait until it responds cleanly before interacting.
2. **Attach Diagnostics**: Capture `console` errors, `pageerror` exceptions, and failed network responses (`status >= 400`).
3. **Exercise Core Flows**:
   - Navigate with real clicks, typing, and keyboard shortcuts.
   - Wait for observable UI state transitions instead of arbitrary long sleeps.
   - Check empty, loading, populated, and error states.
4. **Inspect Visually**:
   - Capture screenshots at key states and verify layout, contrast, clipping, and responsive sizing.
5. **Clean Up**: Close browsers, stop background servers started for testing, and remove temporary artifacts.
