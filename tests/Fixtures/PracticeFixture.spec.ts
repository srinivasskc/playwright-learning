import { test, expect} from '../../fixtures/auth.fixture'

test ("Custom Fixture", async ({loggedInUser}) =>
{
  await loggedInUser.getByTestId("add-to-cart-sauce-labs-backpack").click();
  await loggedInUser.getByTestId("shopping-cart-link").click();
  await expect(loggedInUser).toHaveURL(/cart/);
})


test("Worker Fixture", async({workerFixture})=>{
  await workerFixture.getByTestId("add-to-cart-sauce-labs-backpack").click();
  await workerFixture.getByTestId("shopping-cart-link").click();
  await expect(workerFixture).toHaveURL(/cart/);

})