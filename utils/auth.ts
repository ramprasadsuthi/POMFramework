import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export async function loginAsAdmin(page: Page) {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.login(
    process.env.APP_USERNAME ?? 'admin',
    process.env.APP_PASSWORD ?? 'master',
  );
  await page.waitForURL(/dashboard/);
}
