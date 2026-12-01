// spec: tests/seleniumPractise.manual-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('2. Checkout Validation', () => {
  test('TC-GK-008 Require terms acceptance before proceeding', async ({ page }) => {
    // 1. Start a fresh session, add a product, open checkout, and select Place Order to reach country selection.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const appleCard = page.getByRole('heading', { name: 'Apple - 1 Kg' }).locator('..');
    await appleCard.getByRole('button', { name: 'ADD TO CART' }).click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.getByRole('button', { name: 'Place Order' }).click();

    await expect(page).toHaveURL(/#\/country$/);
    await expect(page.getByText('Choose Country', { exact: true })).toBeVisible();
    await expect(page.getByRole('combobox')).toBeVisible();
    await expect(page.getByRole('checkbox')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Proceed' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Terms & Conditions' })).toBeVisible();

    await page.getByRole('combobox').selectOption({ label: 'Canada' });

    // 2. Leave Terms and Conditions unchecked and click Proceed.
    await expect(page.getByRole('checkbox')).not.toBeChecked();
    await page.getByRole('button', { name: 'Proceed' }).click();

    // 3. Verify checkout remains on country selection and terms validation is shown.
    await expect(page).toHaveURL(/#\/country$/);
    await expect(page.getByText('Please accept Terms & Conditions - Required')).toBeVisible();
  });
});
