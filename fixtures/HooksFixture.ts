import {test as baseTest} from '@playwright/test'
import { HomePage } from '../pages/HomePage'

type MyHookFixtures = {
    loginLogoutFixture: void,
    // The fixture only does setup and teardown (login/logout, seeding or cleaning up a database, etc.),
    // so it doesn't return any value. If you want to return a value, you can change the type to something else.  

}

export const test = baseTest.extend<MyHookFixtures>({
    loginLogoutFixture: async({page}, use) => {
        //Login
        console.log("Starting loginLogoutFixture")
        await page.goto("https://www.saucedemo.com/")
        await page.getByRole("textbox", { name: "Username" }).fill("standard_user")
        await page.getByRole("textbox", { name: "Password" }).fill("secret_sauce")
        await page.getByRole("button", { name: "Login" }).click()

        await use()

        //Logout
        await page.getByRole("button", { name: "Open Menu" }).click()
        await page.getByRole("button", { name: "Logout" }).click()
        console.log("Ending loginLogoutFixture")
    }
})

type HomePageFixture = {
    homePage: HomePage
}

export const testWithHomePage = test.extend<HomePageFixture>({
        homePage: async({page}, use) => {
            const homePage = new HomePage(page)
            await use(homePage)
        }

})




export {expect} from '@playwright/test'