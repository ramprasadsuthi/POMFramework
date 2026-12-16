import{test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import users from '../data/users.json';
import { generateRandomNumber, captureScreenshot } from '../utils/commonFunctions';

test.describe('HomePage Test Scenarios', () => {

    let loginPage: LoginPage;
    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        homePage = new HomePage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(users.admin.username, users.admin.password);
    });

    test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
        const screenshotName = `FAILED_${testInfo.title}_${generateRandomNumber()}`;
        await captureScreenshot(page, screenshotName);
        console.log(`Screenshot captured: ${screenshotName}`);
    }
    });

    test('TC 1 navigateToStockItemsPage', async () => {
        await homePage.navigateToStockItemsPage();
        await homePage.validatePage('Stock Items');
    });

    test('TC 2 navigateToSuppliersPage', async () => {
        await homePage.navigateToSuppliersPage();
        await homePage.validatePage('Suppliers');
    });

    test('TC 3 navigateToCustomersPage', async () => {
        await homePage.navigateToCustomersPage();
        await homePage.validatePage('Customers');
    });

    test('TC 4 clickLogoutLink', async () => {
        await homePage.clickLogoutLink();
        await expect(loginPage.page).toHaveURL(/login/);
    });

    test('TC 5 navigateToSalesPage', async () => {
        // write your code here
        let num = generateRandomNumber();
        let user:string = "user_" + num;
        console.log(`Generated random number is ${num}`);
        console.log(`Generated user id is ${user}`);
    });

    test('TC 6 navigateToPurchasesPage', async () => {
        // write your code here
    });

    test('TC 7 navigate to Stock CategoriesPage', async () => {
        // write your code here
    });

    test('TC 8 navigate to Unit of MeasuresPage', async () => {
        // write your code here
    });

}); // End of describe block