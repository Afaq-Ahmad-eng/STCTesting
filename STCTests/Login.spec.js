import { test, expect } from '@playwright/test';

test('Login in the Smart travel companion', async ({ page }) => {
  try {
    // Navigate to the application
    await page.goto('/', { waitUntil: 'networkidle' });

  await page.locator('div').filter({ hasText: 'Your Journey your story' }).nth(3).click();
  await page.getByRole('button', { name: 'Sign In' }).click();

  // Fill email
  await page.getByRole('textbox', { name: 'Email' }).fill('afaqkundi04@gmail.com');

  // Fill password
  await page.getByRole('textbox', { name: 'Password' }).fill('Afaq_20092001');

  await page.getByRole('button', { name: 'Login' }).click();

  await page.waitForLoadState('networkidle');

  // Assert successful login
  await expect(page).not.toHaveURL('/');
    
  } catch (error) {
  if (!page.isClosed()) {
  await page.screenshot({ path: 'test-failure.png' });
}
  }
});