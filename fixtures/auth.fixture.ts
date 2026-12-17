// Fixture will be created here.

import {test as baseTest, expect, Page} from '@playwright/test';

type MyCustomFixtures = {
    loggedInUser: Page
}

type MyWorkerFixtures = {
    workerFixture: Page

}

export const test =baseTest.extend<MyCustomFixtures, MyWorkerFixtures>({
    loggedInUser: async({page}, use) =>  {
        // Setup: Login
        console.log("Before Custom Fixture")
        await page.goto("https://www.saucedemo.com/")
        await page.getByTestId("username").fill("standard_user")
        await page.getByTestId("password").fill("secret_sauce")
        await page.getByTestId("login-button").click()
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

        // Provide the LoggedInUser to Test
        await use(page)

        // Teardown: Run after the tests.
        console.log("After Custom Fixture")
    },

    // Worker-scoped fixtures can't use the test-scoped `page`; build one from `browser`.
    workerFixture: [async({browser}, use) =>  {
        console.log("Before Worker Fixture")
        const page = await browser.newPage()
        await page.goto("https://www.saucedemo.com/")
        await page.getByTestId("username").fill("standard_user")
        await page.getByTestId("password").fill("secret_sauce")
        await page.getByTestId("login-button").click()
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
        await use(page)
        await page.close()
        console.log("After Worker Fixture")
    }, {scope: 'worker'}]
})

export {expect}
