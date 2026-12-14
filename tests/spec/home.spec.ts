import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/homePage.ts';

test.describe('AutomationExercise - Homepage', () => {

  test('TC01 - Verify homepage loads successfully', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.open();
    await homePage.verifyHomepageLoaded();

  });

  test('TC02 - Verify Products navigation', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.open();
    await homePage.navigateToProducts();

    await expect(page).toHaveURL(/\/products/);

  });

});