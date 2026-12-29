# sigma-playwright

Home assignment: UI and API tests for [saucedemo.com](https://www.saucedemo.com), written with Playwright and TypeScript.

## Setup

Needs Node 20.19+, 22.13+ or 24+. Written and run with Node 22.24.0.

```bash
npm ci
npx playwright install chromium firefox
```

## Run

```bash
npm test                                          # everything
npx playwright test --project=chromium            # one browser
npx playwright test tests/ui/checkout.spec.ts     # one file
npm run report                                    # open the last HTML report
npm run lint
npm run typecheck
```

## Coverage

UI specs run in Chromium and Firefox.

| Spec | Scenarios |
| --- | --- |
| `ui/login.spec.ts` | Login page opens, successful login, locked out user, wrong password, empty fields, missing password |
| `ui/access.spec.ts` | Five protected pages redirect to login when logged out |
| `ui/catalog.spec.ts` | Catalog opens for a logged-in user, sort by price low to high |
| `ui/cart.spec.ts` | Add two random products, remove one, check the badge and the cart |
| `ui/checkout.spec.ts` | Full purchase with a total check, missing customer fields, names in Hebrew, with an apostrophe and with accents |
| `ui/known-bugs.spec.ts` | Checkout with an empty cart, first name made only of spaces |
| `ui/problem-user.spec.ts` | `problem_user`: product images, last name in the checkout form |
| `ui/visual.spec.ts` | Screenshot of the login page (Chromium only) |
| `api/posts.spec.ts` | Get and create a post on jsonplaceholder.typicode.com |

## Architecture

Layered Page Object Model. Each layer only uses the layers below it. `core/` and `data/` can be used by any layer.

```
tests/        specs, scenarios and assertions
fixtures/     pages, flows, clients and logged-in state for each test
flows/        login, cart, checkout
pages/        page objects
  components/ shared parts of pages (header)
clients/      API client
data/         users, products, edge cases, customer and post factories
core/         config, logger, price parsing
```

## Decisions

- Login runs once per worker and the session is kept in memory. It is not saved to a file because the site's session cookie expires after 10 minutes. A worker that runs longer than that would need to log in again, but the full suite takes about a minute. The login tests start logged out.
- Products and customers are random. Their values are printed in the report steps, so a failure can be reproduced. Edge cases are fixed and run every time.
- Prices are compared in whole cents to avoid floating point errors.
- There are no test retries, so flaky tests are not hidden.
- Known bugs use `test.fail()`. The test describes the correct behavior, and `test.fail()` comes right before the assertion that shows the bug. A failure in an earlier step still fails the run. If the site is fixed the run fails too, either in an earlier step or with "Expected to fail, but passed", and the test needs an update.
- The visual test runs only in Chromium, with one screenshot per platform because fonts render differently. CI runs in the Playwright container, so its fonts match the Linux screenshot. A Linux machine with other fonts may need its own screenshot. There is no Windows screenshot, so the test is skipped there.

## Known site issues

- Checkout is possible with an empty cart.
- A first name made only of spaces is accepted.
- The item total is sometimes shown with floating point noise, for example `$59.980000000000004`.
- `problem_user` sees the same 404 image for every product.
- For `problem_user`, typing a last name overwrites the first name and leaves the last name empty.

## Updating the screenshot

macOS:

```bash
npx playwright test tests/ui/visual.spec.ts --project=chromium --update-snapshots
```

Linux, with Docker running. The extra `node_modules` volume keeps the local one untouched.

```bash
docker run --rm --platform linux/amd64 --ipc=host \
  -v "$PWD":/work -v /work/node_modules -w /work \
  mcr.microsoft.com/playwright:v1.66.1-noble \
  bash -c "npm ci && npx playwright test tests/ui/visual.spec.ts --project=chromium --update-snapshots"
```

When upgrading `@playwright/test`, change the image tag here and in `.github/workflows/playwright.yml` to the same version.

## With more time

- Accessibility checks with axe
- WebKit and mobile projects
- Sorting by name and by price high to low
- Running the tests in shards in CI
