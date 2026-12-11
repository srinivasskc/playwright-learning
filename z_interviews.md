# Interview Questions

## What is an anonymous function, and why do we use it?

- async tells TypeScript/JavaScript that the function contains asynchronous operations (await).

## without async in method(), what will happen?

- await this.page.goto('/'); This will throw an error.
- Because await can only be used inside an async function.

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

## Why Fixtures are used?

- Playwright fixtures are the mechanism for sharing setup, teardown, and state between tests without coupling them to each other. 

## What is a Fixture?

- A fixture is a function that runs before a test (setup), provides a value to the test, and runs cleanup after the test (teardown)

## What are default Fixtures?

- Context, Browser,Page