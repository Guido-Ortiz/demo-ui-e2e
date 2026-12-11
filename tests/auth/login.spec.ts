import { test } from '@fixtures';
import { credentials } from '@config/environment';

test.describe('Login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('user logs in to Sauce Demo with valid credentials', async ({ loginPage, homePage }) => {
    await loginPage.goto();
    await loginPage.setUsername(credentials.username);
    await loginPage.setPassword(credentials.password);
    await loginPage.clickLogin();

    await homePage.assertHomePageIsDisplayed();
  });

  test('user tries to log in to Sauce Demo with blocked user credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.setUsername('locked_out_user');
    await loginPage.setPassword(credentials.password);
    await loginPage.clickLogin();

    await loginPage.assertErrorMessage('Epic sadface: Sorry, this user has been locked out.');
    await loginPage.assertUserIsNotLoggedIn();
  });

  test('user tries to log in to Sauce Demo with an incorrect password', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.setUsername(credentials.username);
    await loginPage.setPassword('incorrect_password');
    await loginPage.clickLogin();

    await loginPage.assertErrorMessage('Epic sadface: Username and password do not match any user in this service');
    await loginPage.assertUserIsNotLoggedIn();
  });

  test('user tries to log in to Sauce Demo with a non-existent user', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.setUsername('non_existent_user');
    await loginPage.setPassword(credentials.password);
    await loginPage.clickLogin();

    await loginPage.assertErrorMessage('Epic sadface: Username and password do not match any user in this service');
    await loginPage.assertUserIsNotLoggedIn();
  });

  test('user tries to log in to Sauce Demo with an empty username', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.setPassword(credentials.password);
    await loginPage.clickLogin();

    await loginPage.assertErrorMessage('Epic sadface: Username is required');
    await loginPage.assertUserIsNotLoggedIn();
  });

  test('user tries to log in to Sauce Demo with an empty password', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.setUsername(credentials.username);
    await loginPage.clickLogin();

    await loginPage.assertErrorMessage('Epic sadface: Password is required');
    await loginPage.assertUserIsNotLoggedIn();
  });

  test('user tries to log in to Sauce Demo with empty username and password', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.clickLogin();

    await loginPage.assertErrorMessage('Epic sadface: Username is required');
    await loginPage.assertUserIsNotLoggedIn();
  });
});
