# Playwright Demo: Student Registration Form

This demo showcases an end-to-end Playwright test that completes and submits the [DemoQA Student Registration Form](https://demoqa.com/automation-practice-form). It demonstrates key automation interactions such as text inputs, radio buttons, date pickers, file uploads, dropdown selections, and modal assertions.

## Prerequisites

- Node.js 18 or later (Playwright bundles browsers compatible with Active LTS).
- npm (bundled with Node.js).

## Install dependencies

```bash
npm install
```

## Run the test suite

```bash
npm test
```

### Optional runs

```bash
# Execute tests in headed mode for visual debugging
npm run test:headed

# Launch the Playwright inspector
npm run test:debug
```

## Test flow

1. Navigates to the Student Registration Form.
2. Fills out personal information, selects gender and hobbies.
3. Picks a date of birth via the date picker and selects multiple subjects.
4. Uploads an in-memory sample image via Playwright's `setInputFiles` API.
5. Selects state and city, captures a full-page screenshot before submission, and saves it under `test-results/screenshots/`.
6. Submits the form, stores a focused modal screenshot beside the first one, and validates each row of the confirmation table.

## Reports & debugging

- Playwright automatically stores test reports under `./playwright-report`.
- Traces are captured on first retry and can be opened with:

- Screenshots captured during the run are attached to each test (viewable in the HTML report under "Attachments") **and** saved to disk under `test-results/<project>/<test-name>/screenshots/`.

```bash
npx playwright show-trace trace.zip
```

(Replace `trace.zip` with the generated trace file name from `test-results/`.)
