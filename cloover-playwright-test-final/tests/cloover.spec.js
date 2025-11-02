import { test, expect } from '@playwright/test';

test.describe('Cloover Energy Savings Calculator', () => {

  test('Full calculator workflow', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    
    await page.goto('https://cloover.co/version-test/');
    await page.getByRole('link', { name: /Energy/i }).click();
    
    await expect(page).toHaveURL('https://cloover.co/version-test/energy');

    const savingsSection = page.locator('text=Your Savings');
    await savingsSection.waitFor({ state: 'visible' });
    await savingsSection.evaluate(element => {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    const postalCodeInput = page.locator('input[placeholder="Postal code"]');
    await postalCodeInput.waitFor({ state: 'visible' });
    await postalCodeInput.click();
    await postalCodeInput.fill('10115');

    // Enable Dynamic Tariff toggle
    await page.locator('text=Dynamic Tariff').locator('..').locator('.clickable-element').click();

    // Enable Energy Manager toggle
    await page.locator('text=Energy manager').locator('..').locator('.clickable-element').click();

    const savingsResult = page.locator('text=Savings per month');
    await expect(savingsResult).toBeVisible({ timeout: 10000 });
  });
});
