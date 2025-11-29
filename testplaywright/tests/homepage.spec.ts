import { test, expect } from '@playwright/test';

test('Loading home page', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page).toHaveTitle(/Welcome To ProShop/i);
  await expect(page.locator('h1')).toHaveText('Latest Products');
  
});