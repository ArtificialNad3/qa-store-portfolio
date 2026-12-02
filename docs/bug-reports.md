# Seeded defects: reproduction and regression

Both defects were deliberately introduced into this synthetic lab. They are not independently discovered vulnerabilities or production findings. The `buggy` mode preserves them for demonstrations; default mode applies the fixes. Raw observed responses are in [buggy evidence](../evidence/api-buggy.json), with retests in [fixed evidence](../evidence/api-fixed.json).

## BUG-001 — Free shipping excludes orders exactly at $50

**Severity:** medium (incorrect customer charge). **Priority:** P1. **Status:** corrected in default mode; intentionally reproducible in buggy mode. **Requirement:** R5.

1. Run `DEMO_MODE=buggy npm start`.
2. POST `http://127.0.0.1:3000/api/quote` with JSON `{"items":[{"id":"kit","quantity":1}],"coupon":""}`.
3. Inspect shipping and total.

**Expected:** shipping 0, total 5000 cents. **Actual:** shipping 500, total 5500 cents. The same request with SAVE10 should total 4500; buggy mode returns 5000.

**Cause:** `subtotal > 5000` excludes equality. **Fix:** use `subtotal >= 5000`. **Regression:** API-08 and API-11 fail in buggy mode, pass in fixed mode; API-07 and API-09 protect surrounding partitions. Browser test verifies a $50 kit displays free shipping.

## BUG-002 — Discount truncates instead of rounding

**Severity:** low (one-cent overcharge in example). **Priority:** P2. **Status:** corrected in default mode; intentionally reproducible in buggy mode. **Requirement:** R4.

1. Run `DEMO_MODE=buggy npm start`.
2. POST `/api/quote` with JSON `{"items":[{"id":"beans","quantity":1}],"coupon":"SAVE10"}`.
3. Inspect discount and total.

**Expected:** 10% of 1599 cents is 159.9, rounded to 160 cents; total 1939. **Actual:** discount 159 cents; total 1940.

**Cause:** `Math.floor` truncates the fractional cent. **Fix:** `Math.round` for the nonnegative values in this lab. **Regression:** API-10 fails in buggy mode and passes in fixed mode. Browser test verifies the displayed $19.39 total.

## Reusable issue template

- Title:
- Build/mode, operating system and browser:
- Requirement and test ID:
- Preconditions and exact input:
- Steps:
- Expected vs. actual:
- Evidence:
- Severity (impact) and priority (urgency), with rationale:
- Suggested investigation:
- Retest outcome and remaining risks:
