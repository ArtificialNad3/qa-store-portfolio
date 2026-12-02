# Start here: run it and explain it

## On your Mac
Install Node.js 22 or later from the official Node.js website if it is not already installed. Open Terminal and run:

```bash
git clone https://github.com/ArtificialNad3/qa-store-portfolio.git
cd qa-store-portfolio
npm ci
npx playwright install chromium
npm test
npm run test:browser
npm start
```

Open http://127.0.0.1:3000. Add one House Coffee Beans, enter SAVE10, and calculate. Expected total: **$19.39**. Stop the server using Control+C.

Now run `DEMO_MODE=buggy npm start` and repeat: the incorrect total is **$19.40**. Stop again. Run `npm run test:buggy`: three failures are intentional and demonstrate two defects. `npm test` returns to the corrected tests. Inspect evidence/api-buggy.json and evidence/api-fixed.json side by side.

## How to explain the project in an interview
“This is a personal QA practice project with a fictional checkout API. It includes acceptance criteria, boundary and negative tests, browser automation, and deliberately seeded defects. The same test expectations expose the faulty implementation and pass on the corrected one. I can reproduce a one-cent discount error and a free-shipping threshold error.”

The starter was generated and executed with AI assistance. Do not claim you independently authored or manually executed all tests. Run it yourself, inspect failures, and describe the contributions you actually made.

Be ready to explain:
- Why an API 200 response alone does not prove the total is correct.
- Why equality matters at the $50 shipping threshold.
- Why severity and priority differ for a one-cent pricing error.
- Why server-owned prices matter, even when the UI looks correct.
- Why test isolation prevents order-dependent failures.
- Why six Chromium checks do not imply full cross-browser or accessibility coverage.

## Your first contribution
1. Read requirements.md and predict the quote for two mugs with SAVE10.
2. Use the Postman collection against the local server and compare actual results with your prediction.
3. Add an automated test for that combination to tests/cases.mjs.
4. Add a test for omitted coupon, which is documented but not explicitly covered by the initial suite.
5. Run tests, inspect the diff, and commit your change with an explanation.

## Application link
Use the repository URL on applications now as an **AI-assisted personal QA lab**. After independently running and extending it, a defensible resume bullet is:

“Executed and extended a personal checkout QA lab covering API validation, discount and shipping boundaries, and Chromium workflows; documented seeded defects and verified fixes through regression testing.”

Adjust this wording to match the work you personally performed.
