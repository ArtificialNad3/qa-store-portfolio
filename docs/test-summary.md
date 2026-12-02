# Recorded test summary

Initial execution: **December 1, 2026 (America/Chicago)**. Machine timestamps in JSON use UTC. Test data is synthetic.

| Suite | Outcome | Evidence |
|---|---|---|
| Corrected HTTP API | 27 passed / 27 | [api-fixed.json](../evidence/api-fixed.json) |
| Seeded buggy HTTP API | 24 passed, 3 failed / 27 | [api-buggy.json](../evidence/api-buggy.json) |
| Corrected Chromium UI | 6 passed / 6 | [browser-fixed.json](../evidence/browser-fixed.json) |

The three buggy failures map to **two** root causes, not three defects: API-08 and API-11 exercise the free-shipping boundary; API-10 exercises rounding.

## Environment
- Node.js v24.22.3, Linux, Playwright 1.62.1.
- Browser: Chromium 158.0.8127.0, installed from @sparticuz/chromium 158.0.0 for the local run.
- The normal Playwright browser download returned HTTP 403 in this environment. The optional CHROMIUM_PATH override enabled execution using the packaged fallback browser. CI uses the standard Playwright browser install.
- Isolated loopback HTTP servers; no live business or third-party target.

## Browser evidence
[Desktop screenshot](../evidence/store-desktop.png) shows the verified $19.39 discounted quote. [Mobile screenshot](../evidence/store-mobile.png) records a 390 × 844 viewport with no horizontal overflow.

## Recommendation
The corrected implementation passes the scoped automated suite. These results support this limited regression exercise only. The Postman collection was generated and inspected but not executed in Postman. No manual exploratory, security, load, Firefox, or WebKit results are claimed. Review the Actions tab separately for CI status; local success is not proof of remote CI success.
