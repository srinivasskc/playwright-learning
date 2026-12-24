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


## What is playwright.config.ts file?

- It is a configuration file for Tests to run

## what is testDir: './tests' ?

- It informs from where the tests should execute.

## What are different timeouts?

-- Test timeout	: default: 30_000ms - 30seconds
-- Expect timeout: default: 5_000ms - 5seconds
- To override the test timeouts for entire project, we can update in config: timeout: 60_000
- To override the expect timeouts for entire project, we can update in config: 
   expect: { timeout: 10_000 }

## which BrowserName in config.ts?

- In config.ts -> use: {browserName:'chromium'}

## Where to add reporter in config.ts?

- In config.ts -> reporter: "html"
- All these are exported via variable defineConfig
- export default defineConfig

## In which mode the playwright tests run by default?

- Headless mode.

## If there are multiple tests in one file, how do they run?

- Sequentially

## If there are multiple test files in tests folder, how do they run ?

- Parallely

## What does npx playwright test do?

- It will find out package:  node_modules -> playwright and using it, it runs the test.

## By default it runs in headless mode (no browser), To turn the execution in headed mode via terminal?

- npx playwright test <exampletest.spec.ts> --headed

## To run only a specific test from a test file?

- use test.only()

## To run it on specific browser in headed mode?

- npx playwright test 1-default_fixtures.spec.ts --browser firefox --headed

## In config.ts, how to update for headless or not?

- use : {headless: true} -- runs in background
- use : {headless: false} -- runs in foreground or ui.

## Locators Best Strategy

- page.getByRole() to locate by explicit and implicit accessibility attributes.
- page.getByText() to locate by text content.
- page.getByLabel() to locate a form control by associated label's text.
- page.getByPlaceholder() to locate an input by placeholder.
- page.getByAltText() to locate an element, usually image, by its text alternative.
- page.getByTitle() to locate an element by its title attribute.
- page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
- If you absolutely must use CSS or XPath locators, you can use page.locator() to create a locator 
- XPath and CSS selectors can be tied to the DOM structure or implementation. These selectors can break when the DOM structure changes

## Which methods can we use to get the text from the page?

- first(), nth(i), last(), allTextContents(), textContent()

## Which method waits for the element to be attached?
-  textContent() waits for element.

## Does allTextContents() auto-wait like textContent()?
- allTextContents() doesn't auto-wait.  It returns whatever is in the DOM at that moment.
- Alternative approach is: wait for the first product to appear (most direct) 
- await <locator>.first().waitFor()

## Why do we use await page.pause()?

- This lets to pause the interaction on page, and debug using playwright inspector.

## When is toBeChecked() used?

-- This is used to select the radio or checkboxes

## When is isChecked() method used?

-- To view the result in console, if the element is checked or not
-- if checked: true, if not: false

## Which method is used to do uncheck?

-- We can use uncheck()

## When is toHaveValue() method is used?

-- It is used in assertions, to validate if the dropdown selected value is there or not.

## What is the usage of expect(await terms_checkbox.isChecked()).toBeFalsy() ?

-- It first checks if checkbox is checked or not
-- If the checkbox==false => then tobefalsy (is valid) and test will pass
-- If the checkbox==true => then tobefalsy (is not valid) and test will fail

## What is the usage of expect(await terms_checkbox.isChecked()).toBeTruthy()?

-- It first checks if checkbox is checked or not
-- If the checkbox==true => then toBeTruthy (is valid) and test will pass
-- If the checkbox==false => then toBeTruthy (is not valid) and test will fail

## Why await is written before expect and after inside expect()?

--  await expect(terms_checkbox).toBeChecked()
--  expect(await terms_checkbox.isChecked()).toBeTruthy()
--  When the action is performed outside the locator scope, so await is outside
--  When the action is performed inside the locator scope, so await is inside.


## When do we use - toHaveAttribute("class","blinkingText")  ?

-- This is used to check the dom element has attribute with value: 
-- await expect(blinkingText_docs_request).toHaveAttribute("class","blinkingText") 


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


