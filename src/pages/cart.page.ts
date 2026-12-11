import { expect, type Page } from '@playwright/test';
import { step } from '@utils/step';

export class CartPage {
    constructor(private readonly page: Page) {}

    protected get itemNames() {
        return this.page.getByTestId('inventory-item-name');
    }

    @step('Assert the product is displayed in the cart')
    async assertProductIsDisplayed(productName: string): Promise<void> {
        await expect(this.page).toHaveURL(/cart/);
        await expect(this.itemNames.filter({ hasText: productName })).toBeVisible();
    }
}
