# Risk-based test plan

## Objective
Demonstrate the path from documented acceptance criteria to executable tests, defect reproduction, fixes, and regression evidence in a reproducible local lab.

## Scope and priority
1. **P1:** pricing, discounts and shipping: incorrect calculations directly affect order totals.
2. **P1:** invalid cart rejection and authoritative server pricing: avoid accepting malformed orders or manipulated amounts.
3. **P2:** catalog search and user-visible validation.
4. **P2:** mobile layout and basic Chromium workflows.

## Design techniques
- Equivalence partitions: valid/invalid coupon, known/unknown product, numeric/string quantity.
- Boundary values: quantity 0/1/10/11; subtotal below/at/above shipping threshold.
- Decision combinations: coupon plus shipping threshold; mixed-product cart.
- Negative tests: malformed JSON, null item, duplicate products, oversized body.
- Regression: identical API expectations against buggy and fixed modes.

## Execution
API tests start isolated in-process HTTP servers on ephemeral loopback ports and exercise the HTTP interface using fetch. Browser tests start a fresh corrected server and use an independent browser context for every case. No external test site, login, or credentials are required.

`npm test` runs the fixed API suite. `npm run test:buggy` intentionally exits 1 with three failed tests. `npm run test:browser` runs six Chromium scenarios. JSON reports are written under evidence/. See test-summary.md for the recorded run and limitations.

## Exit criteria
Corrected API and browser suites must have zero failed tests. Buggy mode must fail API-08, API-10 and API-11, demonstrating that regression tests actually detect the two defects. All other buggy API tests must pass. Do not use skips or expected-failure decorators to turn the corrected run green.

## Manual exploration, not yet executed
Try keyboard-only navigation, screen reader announcements, rapid search typing, changing a quantity after a quote, and preserving selection while filtering. Record observations in the bug template. These are future tasks, not completed manual testing claims.

## Limitations
Chromium only; one mobile viewport is not a full accessibility or device audit. No load, payment, persistence, auth, security scan, Firefox or WebKit testing. Rapid search responses can arrive out of order; stale quote handling and a full accessibility audit are follow-up work. This suite is illustrative and does not establish production readiness.
