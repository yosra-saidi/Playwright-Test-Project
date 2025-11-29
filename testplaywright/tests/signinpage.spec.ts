import { test, expect } from '@playwright/test';

test('loading sign in page', async ({ page }) => {
  // Go to the register page
  await page.goto('http://localhost:3000/login');

  // Check the page title (change if your title is different)
  await expect(page).toHaveTitle(/ProShop/i);

  // Check the main heading
  await expect(page.locator('h1')).toHaveText(/Sign In/i);

  // Check form fields
  await expect(page.getByPlaceholder('Enter email')).toBeVisible();
  await expect(page.getByPlaceholder('Enter password')).toBeVisible();

  // Check the Register button
  await expect(page.getByRole('button', { name: /sign in/i })).toBeVisible();
});
