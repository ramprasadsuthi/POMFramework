import { Locator, Page } from '@playwright/test';

export async function getElementText(locator: Locator) {
    await locator.waitFor({ state: 'visible' });
    return (await locator.textContent())?.trim() ?? '';
}

export async function captureScreenshot(page: Page, fileName: string) {
    await page.screenshot({path: `test-results/${fileName}.png`, fullPage: true});
}

export function generateRandomNumber() {
    return Math.floor(Math.random() * 10000);
}
