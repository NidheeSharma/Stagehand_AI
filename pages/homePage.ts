import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
    const url = this.page.url();
  }

  async verifyHomepageLoaded() {
    await expect(this.page).toHaveTitle(/Automation Exercise/i);
  }

  async navigateToProducts() {
    await this.page.getByRole('link', {
      name: 'Products'
    }).click();
  }
}