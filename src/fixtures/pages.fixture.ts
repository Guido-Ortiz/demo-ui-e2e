import { test as base } from '@playwright/test';
import { LoginPage } from '@pages/login.page';
import { HomePage } from '@pages/home.page';

type PageFixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});