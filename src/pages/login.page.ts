import { expect, type Page } from '@playwright/test';
import { step } from '@utils/step';

export class LoginPage {
    constructor(private readonly page: Page) {}

    protected get usernameTxt() {
        return this.page.locator('#user-name');
    }

    protected get passwordTxt() {
        return this.page.locator('#password');
    }

    protected get loginBtn() {
        return this.page.getByTestId('login-button');
    }

    protected get errorMessage() {
        return this.page.getByTestId('error');
    }

    @step('Open the login page')
    async goto(): Promise<void> {
        await this.page.goto('/');
    }

    @step('Set username')
    async setUsername(username: string): Promise<void> {
        await this.usernameTxt.fill(username);
    }

    @step('Set password')
    async setPassword(password: string): Promise<void> {
        await this.passwordTxt.fill(password);
    }

    @step('Click the login button')
    async clickLogin(): Promise<void> {
        await this.loginBtn.click();
    }

    @step('Assert the error message')
    async assertErrorMessage(message: string): Promise<void> {
        await expect(this.errorMessage).toHaveText(message);
    }

    @step('Assert the user is not logged in')
    async assertUserIsNotLoggedIn(): Promise<void> {
        await expect(this.page).not.toHaveURL(/inventory/);
    }
}
