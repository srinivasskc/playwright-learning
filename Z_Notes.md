# Commands Executed

## PreRequisites
- node.js is installed and configured


## Installing Playwright - This will create a project in Playwright Structure
- npm init playwright@latest

## Update Playwright regularly
- npm install -D @playwright/test@latest
- npx playwright install --with-deps

## Check installed version
- npx playwright --version
- Version 1.65.2

## Runs the end-to-end tests.
- npx playwright test
    
## Starts the interactive UI mode.
- npx playwright test --ui
    
## Runs the tests only on Desktop Chrome.
- npx playwright test --project=chromium
    
## Runs the tests in a specific file.
- npx playwright test <tests/example.spec.ts>
    
## Runs the tests in debug mode.
- npx playwright test --debug
    
## Auto generate tests with Codegen.
- npx playwright codegen
    
## To open last HTML report run
- npx playwright show-report

## Tagging the tests with @smoke ("Test with valid creds @smoke")
- npx playwright test --grep @smoke

## Headed Mode
- npx playwright test --grep @smoke --project=chromium --headed

# Install dependencies using pnpm

## dotenv 

####  Dotenv is a zero-dependency module that loads environment variables from a .env file into process.env

- pnpm add dotenv
- pnpm add -D dotenv: For a Playwright test project - dev dependency.
- pnpm install: installs everything already listed in package.json.

## Uncomment these from playwright.config.ts 
- import dotenv from 'dotenv';
- import path from 'path';
- dotenv.config({ path: path.resolve(__dirname, '.env') });


## Structure
- Pages: Business Logic or Validation
- Tests: Specifically for Tests and will call Pages

## Base URL
- baseURL: process.env.BASE_URL
- So, in spec.ts file: await page.goto("/")


# Playwright Accessibility Tests

## Install axe-core/playwright
- npm install @axe-core/playwright
- pnpm add -D @axe-core/playwright

## Install axe html reporter
- npm install axe-html-reporter
- pnpm add -D axe-html-reporter


# Playwright Documentation

### Playwright Autowait

```https://playwright.dev/docs/actionability```

### Playwright Timeouts

```https://playwright.dev/docs/test-timeouts```

### Playwright Assertions

```https://playwright.dev/docs/test-assertions```

### Playwright Locators

```https://playwright.dev/docs/locators```

### Playwright Class Locators

```https://playwright.dev/docs/api/class-locator```

- Ex: first(), nth(i), last() pick elements; allTextContents(), textContent() get text