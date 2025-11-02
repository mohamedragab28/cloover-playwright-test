import { test, expect } from '@playwright/test';

test.describe('Cloover Energy Savings Calculator', () => {

  test('Full calculator workflow', async ({ page }) => {
    // -----------------------------
    // Set viewport size for consistent layout
    // -----------------------------
    await page.setViewportSize({ width: 1280, height: 800 });
    
    // -----------------------------
    // Visit the landing page and verify it loads
    // -----------------------------
    await page.goto('https://cloover.co/version-test/');
    
    // Click the "Energy" tab in the top navigation
    await page.getByRole('link', { name: /Energy/i }).click();
    
    // Assert that we navigated to the correct URL
    await expect(page).toHaveURL('https://cloover.co/version-test/energy');

    // -----------------------------
    // Scroll to the "Your Savings" section
    // -----------------------------
    const savingsSection = page.locator('text=Your Savings');
    await savingsSection.waitFor({ state: 'visible' });
    await savingsSection.evaluate(element => {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // -----------------------------
    // Fill in input fields in the left panel
    // -----------------------------
    const postalCodeInput = page.locator('input[placeholder="Postal code"]');
    await postalCodeInput.waitFor({ state: 'visible' });
    await postalCodeInput.click();
    await postalCodeInput.fill('10115');

    // -----------------------------
    // Enable the toggles in the calculator header
    // -----------------------------
    // Enable Dynamic Tariff
    await page.locator('text=Dynamic Tariff')
              .locator('..')
              .locator('.clickable-element')
              .click();

    // Enable Energy Manager
    await page.locator('text=Energy manager')
              .locator('..')
              .locator('.clickable-element')
              .click();

    // -----------------------------
    // Validate the savings result
    // -----------------------------
    const savingsResult = page.locator('text=Savings per month');
    
    // Wait for the result to be visible (timeout: 10s)
    await expect(savingsResult).toBeVisible({ timeout: 10000 });

    // Get the result text and verify its format (€ amount with percentage)
    const resultText = await savingsResult.textContent();
    expect(resultText).toMatch(/^€\d+(\.\d{2})? \(\d+%\)$/);

    // Ensure the numerical value is parseable and >= 0
    const value = parseFloat(resultText.replace(/[^0-9.]/g, ''));
    expect(value).toBeGreaterThanOrEqual(0);
  });

});
