import{test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import users from '../data/users.json';
import { captureScreenshot, generateRandomNumber } from '../utils/commonFunctions';

test.describe('Login Tests', () => {

    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
    });

    test.afterEach(async ({ page }, testInfo) => {
       if (testInfo.status !== testInfo.expectedStatus) {
        const screenshotName = `FAILED_${testInfo.title}_${generateRandomNumber()}`;
        await captureScreenshot(page, screenshotName);
        console.log(`Screenshot captured: ${screenshotName}`);
    }
    });

    test('Dummy Test', async() => {
        let username = users.admin.username;
        let password = users.admin.password;

        console.log(`User name is ${username}`);
        console.log(`Password is ${password}`);
    });

    test('TC 1 Valid Login Test', async () => {
        await loginPage.login(users.admin.username, users.admin.password);
        await loginPage.validateDashboardPage();
        let title = await loginPage.page.locator('#ewPageCaption').textContent();
        expect(title).toBe('Dashboard');
        console.log('Title of the page is: ' + title);
    });

    test('TC 2 Invalid Login Test', async () => {
        await loginPage.login(users.invalid.username, users.invalid.password);
        await loginPage.validateErrorMessage();
    });

    test('TC 3 Registration page link test', async () => {
        // write your code here 
        let num = generateRandomNumber();
        console.log(`Generated random number is ${num}`);
        let username:string = "customer_" + num;
        console.log(`Generated user id as ${username}`);
    });

    test('TC 4 Forgot password page link test', async () => {
        // write your code here 
        // This update from GITHUB
        console.log("Test comment from user x");
    });

    test('TC 5 Reset button test', async () => {
        // write your code here 
        // This line is newly added..
    });
      
}); // End of describe block
