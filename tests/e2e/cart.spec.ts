import { test } from '@fixtures';

// No login steps here: the session comes from auth.setup.ts via storageState.
test.describe('e2e flows', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('the user adds a product to the cart', async ({ homePage, cartPage }) => {
    await homePage.addProductToCart('sauce-labs-backpack');
    await homePage.assertCartCount(1);
    await homePage.clickCart();
    await cartPage.assertProductIsDisplayed('Sauce Labs Backpack');
  });
});
