import { test, expect } from '@playwright/test'

test("Select Dropdown Test", async ({ page }) => {
    // Variables
    const baseUrl = "https://rahulshettyacademy.com"
    const username = page.getByRole("textbox", { name: "Username:" })
    const password = page.getByRole("textbox", { name: "Password:" })
    const select_dropdown = page.locator("select.form-control")
    const sign_in = page.getByRole("button", { name: "Sign In", exact: true })

    await page.goto(`${baseUrl}/loginpagePractise/`)
    await username.fill("rahulshettyacademy")
    await password.fill("Learning@830$3mK2")
    await select_dropdown.selectOption("Consultant")
    //await page.pause()
    await sign_in.click()
})

// Web Page Pop ups.
test("Radio Buttons Test-User", async ({ page }) => {
    // Variables
    const baseUrl = "https://rahulshettyacademy.com"
    const username = page.getByRole("textbox", { name: "Username:" })
    const password = page.getByRole("textbox", { name: "Password:" })
    const radio_input_admin = page.getByRole("radio", {name: "Admin"})
    const radio_input_user = page.getByRole("radio", {name: "User"})
    const select_dropdown = page.locator("select.form-control")
    const popup_okay_button = page.getByRole("button",{name: "Okay"})
    const sign_in = page.getByRole("button", { name: "Sign In", exact: true })

    await page.goto(`${baseUrl}/loginpagePractise/`)
    await username.fill("rahulshettyacademy")
    await password.fill("Learning@830$3mK2")
    await radio_input_user.click()
    await popup_okay_button.click()
    await select_dropdown.selectOption("Student")
    //await page.pause()
    await sign_in.click()
})

// With Assertions:
test("Radio Buttons Test-Admin", async ({ page }) => {
    // Variables
    const baseUrl = "https://rahulshettyacademy.com"
    const username = page.getByRole("textbox", { name: "Username:" })
    const password = page.getByRole("textbox", { name: "Password:" })
    const radio_input_admin = page.getByLabel("Admin", {exact: true})
    const radio_input_user = page.getByRole("radio", {name: "User"})
    const select_dropdown = page.locator("select.form-control")
    const popup_cancel_button = page.getByRole("button",{name: "Cancel"})

    await page.goto(`${baseUrl}/loginpagePractise/`)
    await username.fill("rahulshettyacademy")
    await password.fill("Learning@830$3mK2")
    await radio_input_user.click()
    await popup_cancel_button.click()
    await select_dropdown.selectOption("Teacher")

    // Assertions
    // Checking if radio admin is checked.
    await expect(radio_input_admin).toBeChecked()

    // Checking if dropwodn is selected
    await expect(select_dropdown).toHaveValue("teach")

})

// With Checkbox
test("Checkbox Selection Test-Admin", async ({ page }) => {
    // Variables
    const baseUrl = "https://rahulshettyacademy.com"
    const username = page.getByRole("textbox", { name: "Username:" })
    const password = page.getByRole("textbox", { name: "Password:" })
    const radio_input_admin = page.getByLabel("Admin", {exact: true})
    const radio_input_user = page.getByRole("radio", {name: "User"})
    const select_dropdown = page.locator("select.form-control")
    const popup_cancel_button = page.getByRole("button",{name: "Cancel"})
    const terms_checkbox = page.getByRole('checkbox', { name: /I Agree to the terms and conditions/i })

    await page.goto(`${baseUrl}/loginpagePractise/`)
    await username.fill("rahulshettyacademy")
    await password.fill("Learning@830$3mK2")
    await radio_input_user.click()
    await popup_cancel_button.click()
    await select_dropdown.selectOption("Teacher")
    await terms_checkbox.check()

    // Assertions
    // Checking if radio admin is checked.
    await expect(radio_input_admin).toBeChecked()

    // Checking if dropdown is selected
    await expect(select_dropdown).toHaveValue("teach")

    // Checking if checkbox is selected
    await expect(terms_checkbox).toBeChecked()
    expect(await terms_checkbox.isChecked()).toBeTruthy()

    // Unchecking
    await terms_checkbox.uncheck()

    //console.log(await terms_checkbox.isChecked())
    expect(await terms_checkbox.isChecked()).toBeFalsy()
})


// Blinking Text
test("Blinking Text", async ({ page }) => {
    // Variables
    const baseUrl = "https://rahulshettyacademy.com"
    const blinkingText_docs_request = page.getByRole('link', { name: 'Free Access to InterviewQues/ResumeAssistance/Material' });

    await page.goto(`${baseUrl}/loginpagePractise/`)

    // Assertions
    //await expect(blinkingText_docs_request).toHaveAttribute("class","blinkingText") 
    await expect(blinkingText_docs_request).toBeVisible()
})
