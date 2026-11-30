import {test, expect} from '@playwright/test';
import {customTest} from '../utils/fixtures';

customTest("Fixtures demo", async ({authenticatedPage, createOrder, testDataForOrder})=>{
    await authenticatedPage.goto("https://rahulshettyacademy.com/client");
    await authenticatedPage.locator("button[routerlink*='/dashboard/myorders']").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();

    console.log(testDataForOrder.productName);

});