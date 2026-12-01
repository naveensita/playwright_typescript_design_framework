// spec: tests/seleniumPractise.manual-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('2. Checkout Validation', () => {
  test('TC-GK-009 Open Terms and Conditions policy', async ({ page, context }) => {
    // 1. Start a fresh session and navigate through checkout to the country-selection page.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    const appleCard = page.getByRole('heading', { name: 'Apple - 1 Kg' }).locator('..');
    await appleCard.getByRole('button', { name: 'ADD TO CART' }).click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.getByRole('button', { name: 'Place Order' }).click();

    await expect(page).toHaveURL(/#\/country$/);

    // 2. Verify the Terms & Conditions link is visible beside the acceptance checkbox.
    await expect(page.getByRole('checkbox')).toBeVisible();
    const termsLink = page.getByRole('link', { name: 'Terms & Conditions' });
    await expect(termsLink).toBeVisible();

    // 3. Click the link and verify the policy opens in a separate browser tab at #/policy.
    const popupPromise = context.waitForEvent('page');
    await termsLink.click();
    const policyPage = await popupPromise;

    await expect(policyPage).toHaveURL(/#\/policy$/);
  });
});
