import { test, expect } from '@playwright/test';

test.describe('Login and Purchase Test', () => {
  test('should login, add iPhone X to cart, checkout and confirm purchase', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    // Fill login form
    await page.getByRole('textbox', { name: 'Username:' }).fill('rahulshettyacademy');
    await page.getByRole('textbox', { name: 'Password:' }).fill('Learning@830$3mK2');

    // Check terms and conditions
    await page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' }).check();

    // Sign in
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Wait for navigation to shop page
    await page.waitForURL('**/shop');

    // Add iPhone X to cart
    await page.locator('app-card').filter({ hasText: 'iphone X' }).getByRole('button').click();

    // Click Checkout
    await page.getByText('Checkout').first().click();

    // Fill delivery location
    await page.getByRole('textbox', { name: 'Please choose your delivery location. Then click on purchase button' }).fill('India');

    // Agree to terms
    await page.getByText('I agree with the term & Conditions').click();

    // Click Purchase
    await page.getByRole('button', { name: 'Purchase' }).click();

    // Assert success message
    await expect(page.getByText('Success!')).toBeVisible();
    await expect(page.getByText('Thank you! Your order will be delivered in next few weeks :-).')).toBeVisible();
  });
});
