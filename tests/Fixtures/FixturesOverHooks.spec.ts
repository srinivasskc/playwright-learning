import {test, expect} from "../../fixtures/HooksFixture"

test("Sauce Labs Add to Cart", async({page, loginLogoutFixture}) =>{
    await page.locator("//a",{hasText:"Sauce Labs Backpack"})
    await page.locator(".inventory_item_name",{hasNotText:/Sauce.*/}).click()
    await page.locator(".inventory_details_name",{hasText:/Test.*/})
})


