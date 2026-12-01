// spec: tests/seleniumPractise.manual-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('2. Checkout Validation', () => {
  test('TC-GK-007 Reject an invalid promo code without changing totals', async ({ page }) => {
    // 1. Start a fresh session, add one product, open Cart, and proceed to checkout.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const appleCard = page.getByRole('heading', { name: 'Apple - 1 Kg' }).locator('..');
    await appleCard.getByRole('button', { name: 'ADD TO CART' }).click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

    await expect(page).toHaveURL(/#\/cart$/);
    const appleRow = page.getByRole('row', { name: /Apple - 1 Kg/ });
    await expect(appleRow).toBeVisible();

    const totalCell = appleRow.getByRole('cell').last();
    const originalTotal = (await totalCell.textContent())?.trim() ?? '';

    // 2. Enter 'INVALIDCODE' in the promo code field and click Apply.
    await page.getByRole('textbox', { name: 'Enter promo code' }).fill('INVALIDCODE');
    await page.getByRole('button', { name: 'Apply' }).click();

    // 3. Verify invalid-code response and unchanged totals.
    await expect(page.locator('body')).toContainText(/Invalid code/i, { timeout: 20_000 });
    await expect(page.locator('body')).toContainText(/Discount\s*:\s*0%/i, { timeout: 5_000 });
    await expect(totalCell).toHaveText(originalTotal);
  });
});
