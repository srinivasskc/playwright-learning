import {test, expect} from '@playwright/test'

test("Variables with Locators for Re-Use", async({page}) => {

    //re-using the locators.
    const username = page.getByRole("textbox", {name: "Username:"})
    const password = page.getByRole("textbox", {name: "Password:"})
    const sign_in = page.getByRole("button", {name: "Sign In", exact: true})
    const card_title_names = page.locator(".card-title a")

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await username.fill("rahulshettyAcademy")
    await password.fill("Learning@830$3mK2")
    await sign_in.click()
    //Dynamic Alert Assertion using getByText
    await expect(page.getByText('Incorrect username/password.', { exact: true })).toBeVisible()
    // Re-filling the correct values
    await username.fill("rahulshettyacademy")
    await password.fill("Learning@830$3mK2")
    await sign_in.click()
})


test("Getting Text Contents on Page", async({page}) => {

    //re-using the locators.
    const username = page.getByRole("textbox", {name: "Username:"})
    const password = page.getByRole("textbox", {name: "Password:"})
    const sign_in = page.getByRole("button", {name: "Sign In", exact: true})
    const card_title_names = page.locator(".card-title a")

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await username.fill("rahulshettyAcademy")
    await password.fill("Learning@830$3mK2")
    await sign_in.click()
    //Dynamic Alert Assertion using getByText
    await expect(page.getByText('Incorrect username/password.', { exact: true })).toBeVisible()
    // Re-filling the correct values
    await username.fill("rahulshettyacademy")
    await password.fill("Learning@830$3mK2")
    await sign_in.click()


    // Class Locators.
    //first
    console.log(await card_title_names.first().textContent())
    await expect(card_title_names.first()).toHaveText("iphone X")
    
    // Getting the text content by nth Index - CSS (1st array element)
    console.log(await card_title_names.nth(1).textContent())
    await expect(card_title_names.nth(1)).toHaveText("Samsung Note 8")

    //last
    console.log(await card_title_names.last().textContent())
    await expect(card_title_names.last()).toHaveText("Blackberry")

    
})

test("Grabbing All Text Contents on Page", async({page}) => {

    //re-using the locators.
    const username = page.getByRole("textbox", {name: "Username:"})
    const password = page.getByRole("textbox", {name: "Password:"})
    const sign_in = page.getByRole("button", {name: "Sign In", exact: true})
    const card_title_names = page.locator(".card-title a")

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

    await username.fill("rahulshettyacademy")
    await password.fill("Learning@830$3mK2")
    await sign_in.click()

    //wait for the first product to appear (most direct)
    await card_title_names.first().waitFor()

    // As below gets [] empty array.
    // Grab the text of all products.
    const all_titles = await card_title_names.allTextContents()
    console.log(all_titles)

    await expect(card_title_names).toHaveText(["iphone X", "Samsung Note 8", "Nokia Edge", "Blackberry"])
    await expect(card_title_names).toContainText(["iphone X"])

    
})