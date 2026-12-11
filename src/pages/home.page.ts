import { expect, type Page } from '@playwright/test';
import { step } from '@utils/step';

export class HomePage {
    constructor(private readonly page: Page) {}

    protected get title() {
        return this.page.locator('[data-test="title"]');
    }

    protected get cartBadge() {
        return this.page.getByTestId('shopping-cart-badge');
    }

    protected get cartLink() {
        return this.page.getByTestId('shopping-cart-link');
    }

    async getTitle(): Promise<string> {
        return (await this.title.textContent()) ?? '';
    }

    @step('Open the products page')
    async goto(): Promise<void> {
        await this.page.goto('/inventory.html');
    }

    /** productSlug is the kebab-case name used in the data-test, e.g. 'sauce-labs-backpack'. */
    @step('Add product to cart')
    async addProductToCart(productSlug: string): Promise<void> {
        await this.page.getByTestId(`add-to-cart-${productSlug}`).click();
    }

    @step('Open the cart')
    async clickCart(): Promise<void> {
        await this.cartLink.click();
    }

    @step('Assert the products page is displayed')
    async assertHomePageIsDisplayed(): Promise<void> {
        await expect(this.page).toHaveURL(/inventory/);
    }

    @step('Assert the cart count')
    async assertCartCount(count: number): Promise<void> {
        await expect(this.cartBadge).toHaveText(String(count));
    }
}
