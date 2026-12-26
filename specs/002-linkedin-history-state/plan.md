# Technical plan: LinkedIn history restoration

Constitution v2.1.0 and the owner's existing LinkedIn design remain authoritative.
This is a correction to the approved interaction, without new product choices or costs.

The launch controller currently keeps its one-shot flag forever, and the browser
entry leaves `data-launching` and the announcement set. A browser can restore both
DOM and JavaScript state through its back/forward cache.

Retain the callable controller API and expose an explicit reset operation that
cancels its timer and clears the one-shot flag. Reset the controller, launch dataset
and status text on pagehide and pageshow. Do not use unload handlers, which can
interfere with history caching. Preserve motion preferences and listeners.

Write a timer integration regression before implementation, covering cancellation,
rearming and repeated clicks. Add browser regressions for persisted lifecycle
restoration and real Back navigation, with intercepted profile responses and no
external service dependency. Explicit lifecycle dispatch verifies retained DOM/state
independently of whether the automated browser chooses to cache a real navigation.
Build once for browser acceptance; run the existing unit/integration suite and
quality checks. Record meaningful failures and passing results in docs/testing.md.

Affected files: src/lib/linkedin-motion.ts, src/scripts/linkedin-link.ts,
tests/integration/linkedin-launch.test.ts, tests/e2e/linkedin-motion.spec.ts,
docs/development.md and docs/testing.md. Do not alter hosting changes or deploy.

Alternatives: reset only the DOM leaves the one-shot flag locked; resetting only on
initial load misses restored documents. A forced reload discards browser restoration
unnecessarily. Lifecycle reset preserves native history behavior without dependencies.

References: https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event
and https://developer.mozilla.org/en-US/docs/Web/API/Window/pagehide_event.
