# Project Understanding

## Overview

This is a TypeScript end-to-end test project built with Playwright Test. It automates the QEdgeTech Stock Accounting web application and demonstrates a Page Object Model structure: page-specific locators/actions live under `pages/`, and scenario scripts live under `tests/`.

## Project structure

- `playwright.config.ts` discovers tests in `tests/`, runs Chromium with a desktop profile, uses the HTML reporter, and collects a trace on the first retry. CI runs use one worker and retry twice. The browser is headed by default.
- `pages/LoginPage.ts` models the login form, login action, dashboard URL assertion, and invalid-login message assertion.
- `pages/HomePage.ts` models dashboard navigation and checks the dashboard navigation links and summary sections.
- `pages/StockItemsPage.ts`, `pages/CustomersPage.ts`, and `pages/SuppliersPage.ts` model their add/edit forms and reuse list actions from `pages/EntityListPage.ts` (search, view, edit, and delete selected row).
- `tests/homepage.spec.ts` checks dashboard content after login.
- `tests/stock-items.spec.ts`, `tests/customers.spec.ts`, and `tests/suppliers.spec.ts` each exercise create, search, view, edit, and delete using generated records. Deletion is attempted in a `finally` block after successful creation.
- `tests/login.spec.ts` covers valid and invalid login scenarios. `tests/example.spec.ts` contains Playwright's starter checks against `playwright.dev`.
- `utils/auth.ts` centralizes the admin login flow; `utils/testData.ts` generates per-run record keys.
- `data/` and `utils/` were initially empty; `utils/` now contains shared test helpers.

## Running the suite

Install dependencies with `npm install`, then run:

```sh
npm test
npm run test:headed
npm run test:report
```

The application URL and credentials can be overridden with `APP_BASE_URL`, `APP_USERNAME`, and `APP_PASSWORD`. Defaults point to the QEdgeTech demo app and use the confirmed `admin` / `master` credentials. The app must be reachable, and the admin account must retain permission to create and delete records.

## Current scope and limitations

The dashboard test checks that the main inventory/customer/supplier navigation and dashboard summary sections are visible. Each CRUD spec tests one happy path with generated data; they do not cover validation failures, pagination, or concurrent updates. Stock item creation selects the first available non-placeholder category, supplier, and unit from the app's existing lists. The CRUD specs modify application data while running and rely on their cleanup step to remove the generated record.
