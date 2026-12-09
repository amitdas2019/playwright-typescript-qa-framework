# Flaky test investigation and junior PR review

## Finding
The training example `tests/examples/flaky-example.spec.ts` is intentionally fragile. It uses a fixed 3-second sleep, positional `input` selectors, and CSS implementation selectors. These can fail when the page loads slowly, when markup order changes, or when the application is refactored.

## Root-cause investigation
1. Inspect the failed CI run's trace, screenshot, video, console output and network activity.
2. Determine whether the failure is an application defect, test race, environment issue, or test-data collision.
3. Re-run the single test several times (`npx playwright test tests/examples/flaky-example.spec.ts --repeat-each=10`) to establish reproducibility.
4. Check whether the assertion is waiting for the correct user-visible state rather than an arbitrary elapsed time.
5. Record evidence and link the failure to a reproducible condition; do not hide it by increasing timeouts blindly.

## Suggested review comments
- **Blocking:** Please remove `waitForTimeout(3000)`. Wait for the expected state with a web-first assertion; fixed sleeps increase runtime and do not guarantee readiness.
- **Blocking:** Avoid `locator('input').nth(...)`. Prefer `getByPlaceholder('Username')` and `getByPlaceholder('Password')`, which express user intent and are less coupled to DOM order.
- **Suggestion:** Extract login steps into the `LoginPage` page object to avoid duplication and keep selectors in one place.
- **Suggestion:** Keep the assertion on the visible Products heading. It is a meaningful post-login condition.
- **Question:** Did you inspect the trace to confirm whether the failure was caused by delayed rendering, a failed request, or an application error?

## Corrected approach
The production-style test in `tests/ui/sauce-demo.spec.ts` uses accessible locators and Playwright's auto-waiting. The `InventoryPage.expectLoaded()` assertion waits for the actual page state. Retries in CI are diagnostic protection, not a substitute for fixing nondeterminism.

## PR decision
**Request changes** until the fixed wait and positional selectors are removed and the test is stable across repeated runs. Re-run the full suite and attach the HTML report after the correction.