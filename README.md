# Northstar — QA Engineering Portfolio

**A reproducible checkout testing case study: requirements → tests → defects → fixes → regression evidence.**

Personal practice portfolio for **ArtificialNad3**. This AI-assisted starter uses a fictional coffee store with two deliberately seeded defects. All recorded results were produced by running the included tests; this is not a claim of client work or independently discovered production bugs.

![Demo store with a verified discount quote](evidence/store-desktop.png)

## Review in two minutes

| Evidence | What it demonstrates |
|---|---|
| [Test plan](docs/test-plan.md) and [27 API cases](docs/test-cases.md) | Risk prioritization, boundary values, negative testing and acceptance criteria |
| [Two defect reports](docs/bug-reports.md) | Reproduction steps, impact, expected/actual results, root cause and retest |
| [Recorded results](docs/test-summary.md) | 27/27 corrected API checks, 6/6 Chromium checks; three assertions fail against two seeded defects |
| [API test source](tests/api.mjs) and [browser test source](tests/browser.mjs) | HTTP assertions, test isolation and browser automation |
| [Postman collection](api/Northstar.postman_collection.json) | 27 requests with response assertions; import and run against localhost |
| [GitHub Actions](.github/workflows/qa.yml) | Automated regression and uploaded evidence on pushes/PRs |

## The case study

A store offers free shipping at **$50** and a **10% coupon**. Two small implementation errors create incorrect customer charges:

- A strict `>` comparison charges shipping on an order of exactly $50.
- Truncating the discount makes one bag of beans with SAVE10 cost $19.40 instead of $19.39.

The same API suite runs against a preserved buggy mode and the corrected default implementation. Tests assert the requirements in both modes; buggy failures are not skipped or hidden. See the [requirements](docs/requirements.md).

## Run locally

Requires Node.js 22+ and npm. No accounts, secrets, paid services, Docker, or external test website needed.

```bash
git clone https://github.com/ArtificialNad3/qa-store-portfolio.git
cd qa-store-portfolio
npm ci
npx playwright install chromium
npm test
npm run test:browser
npm start
```

Open **http://127.0.0.1:3000**. The app is quote-only: no payments, customer data or saved orders.

```bash
# This intentionally exits 1: API-08, API-10 and API-11 fail.
npm run test:buggy

# This exits 0 only if exactly those three expected failures occur.
node tests/verify-buggy.mjs

# Run the buggy store interactively (stop the other server first).
DEMO_MODE=buggy npm start
```

API tests start their own server, so `npm start` is not required before running them. Reports overwrite files in evidence/. Linux may require `npx playwright install --with-deps chromium`. If using an existing compatible Chromium build, set `CHROMIUM_PATH` to its executable. The checked-in browser evidence used Chromium 158 supplied by `@sparticuz/chromium@158.0.0` after the normal browser download was blocked in the build environment.

## Explore the portfolio

```text
app/          Local demo store and quote API
api/          Importable Postman collection
tests/        API cases, runners and seeded-failure verification
docs/         Requirements, plan, cases, defects and beginner walkthrough
evidence/     Actual JSON reports and browser screenshots
.github/      CI workflow
```

## Scope and honest limitations

The initial execution covers 27 API scenarios and six Chromium scenarios. Manual exploratory testing, a Postman runner execution, Firefox/WebKit, load testing, persistence and security assessment are not claimed. CI configuration is included; check the repository Actions tab for remote execution status. Two defects are intentionally seeded learning examples. A green suite does not make this demo production-ready.

The starter implementation, documentation and initial execution were created with AI assistance. Personal learning and independent extensions should be documented through future commits. Start with the [Mac walkthrough and interview guide](docs/walkthrough.md).
