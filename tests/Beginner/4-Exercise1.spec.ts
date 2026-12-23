import {test, expect} from '@playwright/test'

test("Exercise 1:", async({page})=> {
    // Variables
    const baseUrl = "https://rahulshettyacademy.com/client/#"
    const username = page.getByRole("textbox", {name: "email@example.com"})
    const password = page.getByPlaceholder('enter your passsword')
    const login = page.getByRole("button", {name: "Login"})
    const card_body_titles = page.locator(".card-body b")

    await page.goto(`${baseUrl}/auth/login`)
    await username.fill("srinivastesting@d.com")
    await password.fill('Test1234##')
    await login.click()

    // assert if we are on dashboard page
    await expect(page).toHaveURL(`${baseUrl}/dashboard/dash`)

    // Asking - Complete page is loaded until all network/api calls are loaded.
    // As per doc: this is discouraged.
    //await page.waitForLoadState('networkidle')


    // This waits for until the element is loaded.
    await card_body_titles.first().waitFor()
    // Grabbing all titles
    const all_titles = await card_body_titles.allTextContents()
    console.log(all_titles)

    await expect(card_body_titles).toHaveText([ 'ADIDAS ORIGINAL', 'ZARA COAT 3', 'iphone 13 pro' ])
})