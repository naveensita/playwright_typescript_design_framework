# GreenKart Selenium Practise Manual Test Plan

## Application Overview

Manual functional test plan for the GreenKart grocery shopping SPA at https://rahulshettyacademy.com/seleniumPractise/#/. The app exposes a product catalog with quantity controls, live search, cart and checkout flows, promo-code validation, country and terms confirmation, and a Top Deals table with search, sorting, pagination, page-size selection, and a delivery-date picker. Each test is independent and starts in a fresh browser context with no cart items. Live exploration observed the home page title as 'GreenKart - veg and fruits kart', 30 grocery catalog cards, cart count and total initially zero, checkout routes at #/cart and #/country, and a Top Deals table at #/offers. Where results or data are generated dynamically, verify the displayed values against the current product/table data rather than hard-coding unstable records.

## Test Scenarios

### 1. Catalog and Cart

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC-GK-001 Verify fresh catalog and empty cart indicators

**File:** `tests/seleniumPractise/manual-catalog-cart.spec.ts`

**Steps:**
  1. Start a fresh browser context with no existing cart state and navigate to https://rahulshettyacademy.com/seleniumPractise/#/.
    - expect: The application loads with title 'GreenKart - veg and fruits kart' and the catalog is visible.
  2. Inspect the header and several product cards, including their name, unit, price, quantity field, and Add to Cart control.
    - expect: Product cards display a product name, price, quantity initialized to 1, and an Add to Cart button.
  3. Inspect the cart summary before adding any product.
    - expect: The cart summary shows Items : 0 and Price : 0. Fail if the initial cart is populated or the product catalog is absent.

#### 1.2. TC-GK-002 Search catalog by partial product name and clear search

**File:** `tests/seleniumPractise/manual-catalog-cart.spec.ts`

**Steps:**
  1. Start a fresh browser context and open the catalog URL.
    - expect: The full product catalog is visible and the search field is available.
  2. Enter 'Apple' in 'Search for Vegetables and Fruits'.
    - expect: Matching Apple products are displayed, including 'Apple - 1 Kg' and any catalog item whose name contains Apple (the live app returned Apple and Pineapple). Unrelated products are filtered out.
  3. Clear the search field.
    - expect: The full catalog returns. Fail if clearing the search leaves the results filtered.
  4. Enter a text value that does not match a product.
    - expect: No product cards are shown for the unmatched search value and the page remains usable.

#### 1.3. TC-GK-003 Verify quantity decrement boundary and cart subtotal

**File:** `tests/seleniumPractise/manual-catalog-cart.spec.ts`

**Steps:**
  1. Start a fresh session. Locate the 'Apple - 1 Kg' card and confirm its default quantity is 1.
    - expect: The product quantity is 1 and its displayed unit price is ₹ 72.
  2. Click the decrement control once while quantity is 1.
    - expect: Quantity does not decrease below 1. This minimum behavior was observed during live exploration.
  3. Click the increment control once and verify quantity becomes 2; then click Add to Cart.
    - expect: Quantity is 2 and the product is added to the cart.
  4. Open the cart summary.
    - expect: The cart has one product line with quantity 2 and unit price 72; header Items count is 1 and Price is 144. Fail if quantity or total does not match the displayed unit price multiplied by quantity.

#### 1.4. TC-GK-004 Add multiple products and verify cart totals

**File:** `tests/seleniumPractise/manual-catalog-cart.spec.ts`

**Steps:**
  1. Start a fresh browser context and add one 'Apple - 1 Kg' and one 'Tomato - 1 Kg' to the cart, leaving each quantity at 1.
    - expect: Each selected product shows an added-to-cart state and the header updates to two cart lines.
  2. Open the cart summary and inspect both product rows, their quantities, unit prices, and totals.
    - expect: Both selected products appear once with quantity 1; Apple is priced at 72 and Tomato at 16 in the live catalog, for a combined amount of 88. Fail if any item is missing, duplicated, or totals are inconsistent.

#### 1.5. TC-GK-005 Verify empty-cart messaging and prevent empty order

**File:** `tests/seleniumPractise/manual-catalog-cart.spec.ts`

**Steps:**
  1. Start a fresh browser context, navigate to the catalog, and open Cart without adding products.
    - expect: The cart panel displays 'You cart is empty!' and the summary remains at zero items and zero price.
  2. If the checkout action is available, attempt to proceed with the empty cart.
    - expect: No order is created or successful order confirmation shown without products. Record any unexpected navigation or confirmation as a failure.

#### 1.6. TC-GK-006 Complete checkout with country and accepted terms

**File:** `tests/seleniumPractise/manual-catalog-cart.spec.ts`

**Steps:**
  1. Start a fresh browser context, add one Apple product, open Cart, and select Proceed to Checkout.
    - expect: The checkout route opens at #/cart and the order table shows the selected product, quantity, unit price, and line total.
  2. Review the item count, total amount, discount, and total after discount.
    - expect: Checkout totals match the cart line items; with one Apple at the observed price, the undiscounted total is 72 and discount starts at 0%.
  3. Select Place Order, choose a valid country such as Canada, check the Terms and Conditions checkbox, and click Proceed.
    - expect: The order completes and the app returns to the catalog route. The cart is cleared and the cart summary returns to zero. Fail if the order cannot complete after valid country and terms selection.

### 2. Checkout Validation

**Seed:** `tests/seed.spec.ts`

#### 2.1. TC-GK-007 Reject an invalid promo code without changing totals

**File:** `tests/seleniumPractise/manual-checkout-validation.spec.ts`

**Steps:**
  1. Start a fresh session, add one product, open Cart, and proceed to checkout.
    - expect: The checkout table and totals are displayed.
  2. Enter 'INVALIDCODE' in the promo code field and click Apply.
    - expect: The app displays 'Invalid code ..!' after validation; discount remains 0% and the total amount is unchanged. This invalid-code response was observed live. Fail if an invalid code is accepted or the total is incorrectly discounted.

#### 2.2. TC-GK-008 Require terms acceptance before proceeding

**File:** `tests/seleniumPractise/manual-checkout-validation.spec.ts`

**Steps:**
  1. Start a fresh session, add a product, open checkout, and select Place Order to reach country selection.
    - expect: The country-selection page displays the Choose Country control, Terms and Conditions checkbox, and Proceed button.
  2. Leave Terms and Conditions unchecked and click Proceed.
    - expect: The page stays on country selection and displays 'Please accept Terms & Conditions - Required'. This validation was observed live. Fail if checkout advances without terms acceptance.

#### 2.3. TC-GK-009 Open Terms and Conditions policy

**File:** `tests/seleniumPractise/manual-checkout-validation.spec.ts`

**Steps:**
  1. Start a fresh session and navigate through checkout to the country-selection page.
    - expect: The Terms & Conditions link is visible beside the acceptance checkbox.
  2. Click the Terms & Conditions link.
    - expect: The policy opens in a separate browser tab at the app's #/policy route. Fail if the link is broken or redirects to an unrelated page.

### 3. Top Deals and Delivery Date

**Seed:** `tests/seed.spec.ts`

#### 3.1. TC-GK-010 Verify Top Deals sorting by product name and price

**File:** `tests/seleniumPractise/manual-top-deals.spec.ts`

**Steps:**
  1. Start a fresh browser context and open the app's Top Deals route using the Top Deals link or https://rahulshettyacademy.com/seleniumPractise/#/offers.
    - expect: The offers view displays a table with Veg/fruit name, Price, and Discount price columns.
  2. Click the Veg/fruit name header once and inspect the first page.
    - expect: The table reports name sorted ascending and rows are in ascending name order. Clicking the header again toggles the sort direction.
  3. Click the Price header and inspect the rows across the current page.
    - expect: The table reports price sorted ascending and numeric price values appear in ascending order; sort direction can be toggled. This behavior was observed live. Fail if rows are lexicographically or inconsistently sorted.

#### 3.2. TC-GK-011 Search Top Deals and handle no matching results

**File:** `tests/seleniumPractise/manual-top-deals.spec.ts`

**Steps:**
  1. Start a fresh session at the Top Deals route and enter 'Apple' in the Search field.
    - expect: Matching rows include Apple and Pineapple, demonstrating substring matching as observed live; unrelated product rows are excluded.
  2. Replace the query with a value that does not match any deal.
    - expect: The table displays a 'No data' row and does not show stale matches.
  3. Clear the Search field.
    - expect: The full data set returns and results can again be paged and sorted. Fail if the table remains empty or stale.

#### 3.3. TC-GK-012 Verify page size and pagination controls

**File:** `tests/seleniumPractise/manual-top-deals.spec.ts`

**Steps:**
  1. Start a fresh session on Top Deals and note the initial page size and pagination controls.
    - expect: The page-size selector offers 5, 10, and 20 rows per page; the live initial view showed 5 and four pages.
  2. Select page size 10, then navigate using Next, Previous, First, and Last where enabled.
    - expect: The displayed row count respects the selected page size (up to remaining results), the current page indicator updates, and navigation controls are disabled at the appropriate first/last boundaries. The live table showed two pages at page size 10.
  3. Select page size 20.
    - expect: The table displays up to 20 results on one page and pagination reflects the available rows. Fail if the selected size is ignored or navigation skips/duplicates rows.

#### 3.4. TC-GK-013 Select a delivery date using the date picker

**File:** `tests/seleniumPractise/manual-top-deals.spec.ts`

**Steps:**
  1. Start a fresh session on the Top Deals route and locate the Delivery Date control.
    - expect: The date control is available with month, day, and year fields and a calendar button.
  2. Open the calendar button and select a future date from the displayed month.
    - expect: The date picker displays navigable month controls and selectable calendar days; the selected date populates the date fields in month/day/year format. Live exploration selected December 15, 2026 from the December 2026 calendar.
  3. Reopen the calendar and clear or change the selected date if a clear control is available.
    - expect: The date can be changed or cleared without breaking the offers table. Fail if an invalid date is accepted or the picker cannot be dismissed.
