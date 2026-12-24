# Interview Questions

References: https://rahulshettyacademy.com/interview-questions
Practice Sites: https://rahulshettyacademy.com/practice

## What is playwright.config.ts?

- It is the configuration file for the Playwright test runner. It controls framework settings such as testDir, timeouts, reporter and browser options.
- The settings are exported with: export default defineConfig({ ... })

## What is package.json?

- The default file created for any Node project, including Playwright. Project dependencies and scripts are listed here.
- The lock file (package-lock.json for npm, pnpm-lock.yaml for pnpm) records the exact installed versions.

## What is node modules?

- The node_modules folder stores the installed packages, including Playwright.

## Where are tests stored?

- Tests are saved in tests folder with spec.ts or spec.js file names

## What does import {test} from '@playwright/test' do?

- It imports the test function from the Playwright test runner. Tests declared with it get fixtures, such as a fresh page for each test that asks for one.

## Where do test annotations come from?

- The test annotations are from '@playwright/test'

## What is an anonymous function, and why do we use it?

- A function without a name. It is passed directly to test() as the body of the test.
- async marks a function that contains asynchronous operations (await).
- Without await, a step is started but the code does not wait for it to finish. With await, the steps run in order.
- Instead of writing async function(), we can write async () => {}

## without async in method(), what will happen?
- await this.page.goto('/'); This will give a syntax error.
- Because await can only be used inside an async function.

## What are default global Fixtures?

- browser, context, page

## What is Browser Fixture?

- The browser fixture is available to every test. Fixtures are requested inside curly braces.
- Usage: test("name", async ({ browser }) => {})
- browser.newContext() creates a new browser context. It does not share cookies/cache with other contexts.
- It is asynchronous, so we add await:
- const context = await browser.newContext()
- context.newPage() creates a new page in that context:
- const page = await context.newPage()
- If we don't need any options in newContext(), we can use the page fixture instead.

## What is Page Fixture?

- It provides a ready-to-use page in its own new context.
- No need to call browser.newContext() and context.newPage()

## What does page.goto() do?

- It navigates to the given URL.

## Why Fixtures are used?

- Playwright fixtures are the mechanism for sharing setup, teardown, and state between tests without coupling them to each other. 

## What is a Fixture?

- A fixture is a function that runs before a test (setup), provides a value to the test, and runs cleanup after the test (teardown)

## Why does Playwright create a new browser context for each test by default?

- To ensure tests are isolated — cookies, localStorage, and session state do not bleed between tests

## What is testDir: './tests' ?

- It tells Playwright which folder to look in for tests.

## What are different timeouts?

- Test timeout: default: 30_000ms - 30seconds
- Expect timeout: default: 5_000ms - 5seconds
- To override the test timeouts for entire project, we can update in config: timeout: 60_000
- To override the expect timeouts for entire project, we can update in config: 
   expect: { timeout: 10_000 }

## Where to set browserName in config.ts?

- In config.ts -> use: {browserName:'chromium'}

## Where to add reporter in config.ts?

- In config.ts -> reporter: "html"
- All these settings are passed to the defineConfig function
- export default defineConfig

## In which mode the playwright tests run by default?

- Headless mode.

## If there are multiple tests in one file, how do they run?

- Sequentially

## If there are multiple test files in tests folder, how do they run?

- In parallel, using multiple workers.

## What does npx playwright test do?

- It finds the Playwright package in node_modules and uses it to run the tests.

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

- textContent(), innerText(), allTextContents(), allInnerTexts()
- first(), nth(i), last() do not return text. They pick one element from a list of matches: locator.first().textContent()

## Which method waits for the element to be attached?
-  textContent() waits for the element.

## Does allTextContents() auto-wait like textContent()?
- allTextContents() doesn't auto-wait.  It returns whatever is in the DOM at that moment.
- Alternative approach is: wait for the first product to appear (most direct) 
- await <locator>.first().waitFor()

## Why do we use await page.pause()?

- This lets to pause the interaction on page, and debug using playwright inspector.

## When is toBeChecked() used?

- It is an assertion that verifies a radio button or checkbox is checked. It does not select it (use check() or click() for that).

## When is isChecked() method used?

- To read whether the element is checked: it returns true or false, which we can print to the console.

## Which method is used to do uncheck?

- We can use uncheck()

## When is the toHaveValue() method used?

- It is used in assertions to verify the value of an input or the selected value of a dropdown.

## What is the usage of expect(await terms_checkbox.isChecked()).toBeFalsy()?

- isChecked() first reads whether the checkbox is checked.
- If it returns false, toBeFalsy() is satisfied and the test passes.
- If it returns true, toBeFalsy() fails and so does the test.

## What is the usage of expect(await terms_checkbox.isChecked()).toBeTruthy()?

- isChecked() first reads whether the checkbox is checked.
- If it returns true, toBeTruthy() is satisfied and the test passes.
- If it returns false, toBeTruthy() fails and so does the test.

## Why is await written before expect in some cases and inside expect() in others?

- await expect(terms_checkbox).toBeChecked()
- expect(await terms_checkbox.isChecked()).toBeTruthy()
- await goes before whatever returns a Promise.
- In the first, the assertion takes a locator and is asynchronous: it retries until it passes or the expect timeout is reached.
- In the second, isChecked() is asynchronous: it reads the state once, and toBeTruthy() checks that plain boolean without retrying.
- Prefer the first form to avoid flaky tests.

## When do we use toHaveAttribute("class","blinkingText")?

- To check that a DOM element has an attribute with a given value:
- await expect(blinkingText_docs_request).toHaveAttribute("class","blinkingText")

## What does Promise<void> do?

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

## What is the difference between `readonly` and `private`?

- **`readonly page: Page`**: can be accessed from outside the class, but cannot be reassigned after construction.
- **`private page: Page`**: can only be used inside the `LoginPage` class. Outside code cannot access it.
- **`private readonly page: Page`**: combines both. The page belongs to the page object, should never change, and should not be touched from outside the class.

## Should a Page Object's `login()` method contain an assertion like `expect(page).toHaveURL('/dashboard')`?

- No — page objects should only contain interaction logic; assertions belong in tests

## If you want to get the text within a locator, which method do you use?

- this.page.locator(selector).innerText()

## What happens when a locator action exceeds the test timeout?

- Example error when a test runs past its timeout:
- Error: locator.innerText: Test timeout of 30000ms exceeded.

## Why should locators be defined in the constructor rather than inline in each method?

-  Locators defined once and reused are easier to update when the UI changes
