import {test, expect} from '@playwright/test'

test("Verifying the dynamic assertions", async({page}) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await page.getByRole("button", {name: "Sign In"}).click()

    //Dynamic Alert Assertion using getByText
    await expect(page.getByText('Empty username/password.', { exact: true })).toHaveText("Empty username/password.")
})

