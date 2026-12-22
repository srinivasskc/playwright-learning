import {expect, test} from '@playwright/test'

// Browser Context Fixture
test("Browser Context Playwright Test", async({browser}) => {
    const context = await browser.newContext()
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    console.log(await page.title())
    await page.getByRole("textbox", {name: "Username:"}).fill("rahulshettyacademy")
    await page.getByRole("textbox", {name: "Password:"}).fill("Learning@830$3mK2")
    await page.getByRole("button", {name: "Sign In", exact: true}).click()
})

// Page Fixture
test("Page Playwright Test", async({page}) => {
    await page.goto("https://www.moolya.com/")
    console.log(await page.title())
    await expect(page).toHaveTitle("Software Testing Company | Preventing Bugs | Moolya")
})