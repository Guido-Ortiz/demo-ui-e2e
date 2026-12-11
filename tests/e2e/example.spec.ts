import { test, expect } from '@fixtures';
import { credentials } from '@config/environment';

// This test exercises the login itself, so it must start without a saved session.
test.use({ storageState: { cookies: [], origins: [] } });

test('the user logs in to Sauce Demo with valid credentials', async ({ loginPage, page }) => {
  await loginPage.goto();
  await loginPage.setUsername(credentials.username);
  await loginPage.setPassword(credentials.password);
  await loginPage.clickLogin();

  await expect(page).toHaveURL(/inventory/);
});
