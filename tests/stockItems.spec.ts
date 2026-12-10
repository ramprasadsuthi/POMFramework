import{test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { StockItemsPage } from '../pages/StockItemsPage';
import users from '../data/users.json';

test.describe('StockItemsPage Test Scenarios', () => {

    let loginPage: LoginPage;
    let homePage: HomePage;
    let stockItemsPage: StockItemsPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        homePage = new HomePage(page);
        stockItemsPage = new StockItemsPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(users.admin.username, users.admin.password);
    });

    test('TC 1 search for a required Stock Item', async () => {
        await homePage.navigateToStockItemsPage();
        await stockItemsPage.clickSearchPanel();
        await stockItemsPage.enterSearchText('Laptop');
        await stockItemsPage.clickSearchButton();
        await stockItemsPage.validateSearchResults('Laptop');
    });

    test('TC 2 create a new Stock Item', async () => {
      // add your test steps for creating a new stock item here
      await homePage.navigateToStockItemsPage();
    });

    test('TC 3 edit an existing Stock Item', async () => {
      // add your test steps for editing an existing stock item here
    });

    test('TC 4 delete an existing Stock Item', async () => {
      // add your test steps for deleting an existing stock item here
    });

    test('TC 5 Create search filter for Stock Items', async () => {
      // add your test steps for creating a search filter for stock items here
    });

    test('TC 6 Export Stock Items to CSV', async () => {
      // add your test steps for exporting stock items to CSV here
    });

    test('TC 7 Advanced Search for Stock Items', async () => {
        // add your test steps for performing an advanced search for stock items here
    });

    

}); // End of describe block