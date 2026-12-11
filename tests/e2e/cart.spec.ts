import { test } from '@fixtures';

// No login steps here: the session comes from auth.setup.ts via storageState.
test('the user adds a product to the cart', async ({ homePage }) => {
  await homePage.goto();
  await homePage.addProductToCart('sauce-labs-backpack');

  await homePage.assertCartCount(1);
});
