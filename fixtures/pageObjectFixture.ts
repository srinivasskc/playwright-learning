import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';


type myFixtures = {
    loginPage : LoginPage;
    homePage : HomePage;
    cartPage : CartPage;
}

export const fixture_test = baseTest.extend<myFixtures>({
    loginPage: async({page}, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    homePage: async({page}, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    },
    cartPage: async({page}, use) => {
        const cartPage = new CartPage(page);
        await use(cartPage);
    }
});


export{expect} from '@playwright/test'
