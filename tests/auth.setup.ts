import { test as setup } from '@fixtures';
import { credentials } from '@config/environment';
import { AUTH_FILE } from '@config/auth';

// Runs once before the browser projects: logs in and saves the session
// (cookies/localStorage) to AUTH_FILE so tests start already authenticated.
setup('authenticate', async ({ loginPage, homePage, page }) => {
  await loginPage.goto();
  await loginPage.setUsername(credentials.username);
  await loginPage.setPassword(credentials.password);
  await loginPage.clickLogin();
  await homePage.assertHomePageIsDisplayed();

  await page.context().storageState({ path: AUTH_FILE });
});
