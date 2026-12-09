import {fixture_test as test, expect} from '../../fixtures/pageObjectFixture'   

test("Verification of Pages after Login @pomfix", async({page, loginPage, homePage, cartPage}) => {

    await loginPage.goToLoginPage()
    await loginPage.login("standard_user", "secret_sauce")
    await loginPage.verifyLoginSuccess()
    
    await expect(homePage.homePageHeading).toHaveText("Swag Labs")
    await homePage.backPackAddToCart()
    await expect(homePage.cartIcon).toHaveText("1")
    await expect(homePage.backPackRemoveFromCartButton).toBeVisible()
    await homePage.goToCart()
    
    await expect(cartPage.backPackLinkItem).toHaveText("Sauce Labs Backpack")

})
