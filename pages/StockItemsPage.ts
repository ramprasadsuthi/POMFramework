import { Page, Locator, expect } from '@playwright/test';

export class StockItemsPage {
    readonly page: Page;
    readonly searchPanel: Locator;
    readonly searchBox: Locator;
    readonly searchButton: Locator;
    

 constructor(page: Page) {
    this.page = page;
    this.searchPanel = page.locator("//span[@data-caption='Search']");
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
 }

 async clickSearchPanel() {
    await this.searchPanel.click();
 }

 async enterSearchText(searchText: string) {
    await this.searchBox.fill(searchText);
 }

 async clickSearchButton() {
    await this.searchButton.click();
 }

 async validateSearchResults(searchText: string) {
      // Validate that the search results contain the expected search text
      let searchResults = await this.page.locator('td:nth-child(9) > div').first().textContent();
      expect(searchResults).toContain(searchText);
      console.log('Search results contain the text: ' + searchResults);
 }

}
