import {testWithHomePage as test, expect} from "../../fixtures/HooksFixture"

test("Sauce Labs Add to Cart", async({page, loginLogoutFixture, homePage }) =>{
    await expect(homePage.homePageHeading).toHaveText("Swag Labs")
    await homePage.backPackAddToCart()
    await expect(homePage.cartIcon).toHaveText("1")
    await expect(homePage.backPackRemoveFromCartButton).toBeVisible()
    await homePage.goToCart()
})