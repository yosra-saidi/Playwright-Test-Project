import { test, expect } from '@playwright/test';

test('Loading register page ', async ({ page }) => {
  // Go to the register page
  await page.goto('http://localhost:3000/register');

  // Check the page title (change if your title is different)
  await expect(page).toHaveTitle(/ProShop/i);

  // Check the main heading
  await expect(page.locator('h1')).toHaveText(/Sign Up/i);

  // Check form fields
  await expect(page.getByPlaceholder('Enter name')).toBeVisible();
  await expect(page.getByPlaceholder('Enter email')).toBeVisible();
  await expect(page.getByPlaceholder('Enter password')).toBeVisible();
  await expect(page.getByPlaceholder('Confirm password')).toBeVisible();

  // Check the Register button
  await expect(page.getByRole('button', { name: /register/i })).toBeVisible();
});
