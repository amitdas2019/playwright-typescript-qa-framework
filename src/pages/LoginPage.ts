import { Page, Locator } from '@playwright/test';
import { AppConfig } from '../config/applications';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly errorMessage: Locator;
  constructor(private readonly page: Page, private readonly config: AppConfig) {
    // Sauce Demo uses these stable accessible labels. The app configuration
    // controls URL and credentials; app-specific page objects can be added as needed.
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.submit = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.locator('[data-test="error"]');
  }
  async open(): Promise<void> {
    await this.page.goto(this.config.loginPath);
  }
  async login(username = this.config.credentials.username, password = this.config.credentials.password): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }
}