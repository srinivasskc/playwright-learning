# Interview Questions

References: https://rahulshettyacademy.com/interview-questions
Practice Sites: https://rahulshettyacademy.com/practice

## What is playwright.config.ts?

- This is test runner for entire test suites

## What is package.json?

- default file created for any node project like playwright. Playwright Dependencies are stored here.
and package-lock.json is related to package.json

## What is node modules?

- Playwright related jars are stored in node modules.

## Where are tests stored?

- Tests are saved in tests folder with spec.ts or spec.js file names


## What is import {test} from '@playwright/test' does?

- These tests are executed in Playwright environment that launches the browser and provides a fresh page to each test.

## Where does test annotation comes from?

- test annotation is from '@playwright/test'

## What is an anonymous function, and why do we use it?

- async tells TypeScript/JavaScript that the function contains asynchronous operations (await).
- The steps will not get executed in sequence in JS/TS.
- instead of writing as async function(), we can change to async()=> {}

## without async in method(), what will happen?
- await this.page.goto('/'); This will throw an error.
- Because await can only be used inside an async function.

## What are default global Fixtures?

- Browser,Page, Context

## What is Browser Fixture?

- Browser Fixture is available for every test globally. They are wrapped in curly braces. 
- They are saved as test("name", async({browser})=>{})
- browser.newContext() - Creates a new browser context. It won't share cookies/cache with other browser contexts.
- we need to add await keyword to say it has wait.
- const browser = await browser.newContext()
- If we are not having any parameters within newContext(), we can use "Page" Fixtures

- Creates a new page in the browser context.
- context.newPage()
- we need to add await keyword to say it has wait.
- const page = await context.newPage()

## What is Page Fixture?
- No need to add browser.newContext() and context.newPage()
- It works as default browser fixture.

## What is page.goto() does?
- This is to navigate to main resource url.

## Why Fixtures are used?

- Playwright fixtures are the mechanism for sharing setup, teardown, and state between tests without coupling them to each other. 

## What is a Fixture?

- A fixture is a function that runs before a test (setup), provides a value to the test, and runs cleanup after the test (teardown)



## Why does Playwright create a new browser context for each test by default?

- To ensure tests are isolated — cookies, localStorage, and session state do not bleed between tests


## what does Promise<void> do?

- Every async function automatically returns a Promise.
- Void means: This function doesn't return any meaningful value.

## When to use Promise<string>?

- return await this.errorMessage.innerText()
- when return type of innerText() is string, we add promise<string>

## Do we need to write : Promise<void> explicitly?

- No, Typescript will automatically infer it.

## Where is business logic written in a POM framework?

-  In the Page classes.

## Where do we store the test data?

-  In a JSON file, which is imported into the test file.

## What is the usage of `playwright.config.ts`?

-  It controls all of the framework configuration for Playwright.

## What is the difference between `readonly` and `private`?

- **`readonly page: Page`**: can be accessed from outside the class, but cannot be reassigned after construction.
- **`private page: Page`**: can only be used inside the `LoginPage` class. Outside code cannot access it.
- **`private readonly page: Page`**: combines both. The page belongs to the page object, should never change, and should not be touched from outside the class.

## Should a Page Object's `login()` method contain an assertion like `expect(page).toHaveURL('/dashboard')`?

- No — page objects should only contain interaction logic; assertions belong in tests

## If you want to get the text within the locator, which locator do you use?

- this.page.locator.innerText()


## Timeouts:

- Error: locator.innerText: Test timeout of 30000ms exceeded.


## Why should locators be defined in the constructor rather than inline in each method?

-  Locators defined once and reused are easier to update when the UI changes


