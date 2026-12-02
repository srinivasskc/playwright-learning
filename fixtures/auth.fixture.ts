// Fixture will be created here.

import {test as baseTest, expect, Page} from '@playwright/test';

type MyCustomFixture = {
    loggedInUser: Page
}

export const test =baseTest.extend<MyCustomFixture>({
    loggedInUser: async({page}, use) =>  {
        console.log("Before Custom Fixture")
        await page.goto("https://www.saucedemo.com/")
        await page.getByTestId("username").fill("standard_user")
        await page.getByTestId("password").fill("secret_sauce")
        await page.getByTestId("login-button").click()
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
        await use(page)
        console.log("After Custom Fixture")
    }
})

export {expect}
