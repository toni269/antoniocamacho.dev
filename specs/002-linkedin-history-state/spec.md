# LinkedIn history restoration fix

**Date**: 2026-10-18
**Branch**: `fix/linkedin-history-state`

The owner reports that returning with the browser Back button shows the rocket.
This correction restores the previously approved idle LinkedIn icon and behavior.
No design, destination, timing, infrastructure or dependency change is requested.

## Requirements and acceptance

- FR-001: Returning from the profile restores the LinkedIn icon, hides the rocket
  and clears the opening announcement, including when the browser restores the page.
- FR-002: The restored link can be activated again, with the existing 600ms feedback
  and one navigation per activation sequence. Repeated clicks still navigate once.
- FR-003: Leaving the page during pending feedback cancels its deferred navigation;
  returning must not unexpectedly navigate again.
- FR-004: Preserve the approved themes, native/modified clicks, keyboard operation,
  no-script fallback and reduced-motion behavior.

Success requires regression tests that fail on the existing launch state and pass
with the correction, plus the existing page and interaction acceptance suite.
User-owned local hosting changes are outside this correction.
