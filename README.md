# Playwright + TypeScript QA Automation Framework

A starter assessment project covering UI automation (Sauce Demo), REST API automation (Restful-Booker), multi-application configuration, GitHub Actions, reporting, flaky-test review, and AI-use disclosure.

## 1. Prerequisites
- Node.js 20 or newer
- npm
- Git

## 2. Install and run
```bash
npm install
npx playwright install chromium
cp .env.example .env
npm run typecheck
npm test
```
On Windows PowerShell, copy the environment file with `Copy-Item .env.example .env`.

Run only one layer:
```bash
npm run test:ui
npm run test:api
```
Open the HTML report:
```bash
npm run report
```

## 3. Framework structure
```text
src/
  api/RestfulBookerClient.ts
  config/applications.ts
  fixtures/test.ts
  pages/
tests/
  ui/sauce-demo.spec.ts
  api/restful-booker.spec.ts
  examples/flaky-example.spec.ts
.github/workflows/playwright.yml
docs/
  FLAKY_TEST_REVIEW.md
  AI_USAGE_NOTE.md
```

## 4. UI coverage
- Successful Sauce Demo login
- Invalid-password error message
- Add product to cart and verify cart badge

## 5. API coverage
- Health check (`GET /ping`)
- Create, retrieve, update and delete a booking

The API test creates its own booking. The public demo service can be rate-limited or temporarily unavailable.

## 6. Second application configuration
`src/config/applications.ts` contains `sauceDemo` and an example `theInternet` target. Select it with `APP_NAME=theInternet`. The second application's page objects and tests still need to be added before claiming functional coverage of that application.

## 7. CI and reports
GitHub Actions runs type checking and Playwright tests on pushes and pull requests to `main`/`master`, then uploads reports and test artifacts.

## 8. Flaky test review and AI use
See `docs/FLAKY_TEST_REVIEW.md` and `docs/AI_USAGE_NOTE.md`. The flaky example is intentionally excluded from the normal test run.

## 9. Limitations
This is starter code, not evidence that tests have passed in your local environment. Run the commands above and inspect the report before presenting it as verified.
