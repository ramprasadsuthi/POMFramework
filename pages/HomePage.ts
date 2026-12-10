import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly stockItems: Locator;
    readonly suppliers: Locator;
    readonly customers: Locator;
    readonly logoutLink: Locator;

 constructor(page: Page) {
    this.page = page;
    this.stockItems = page.getByRole('link', { name: 'Stock Items' });
    this.suppliers = page.getByRole('link', { name: 'Suppliers' });
    this.customers = page.getByRole('link', { name: 'Customers' });
    this.logoutLink = page.getByRole('link', { name: ' Logout' });
 }

 async navigateToStockItemsPage() {
    await this.stockItems.click();
 }
 
 async navigateToSuppliersPage() {
    await this.suppliers.click();
 }

 async navigateToCustomersPage() {
    await this.customers.click();
 }

 async clickLogoutLink() {
    await this.logoutLink.click();
 }

 async validatePage(pageName: string) {
    // Validate that the current page URL contains the expected page name
    let pageTitle = await this.page.locator('#ewPageCaption').textContent();
    expect(pageTitle).toContain(pageName);
    console.log('Title of the page is: ' + pageTitle);
 }

}
