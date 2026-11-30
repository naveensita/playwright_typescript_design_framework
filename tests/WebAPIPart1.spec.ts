import { test, expect, request } from '@playwright/test';
import { PageObjectManager } from '../pageObjects/PageObjectManager';
import { APIUtil } from '../utils/APIUtil';

const url = "https://rahulshettyacademy.com/client/";
const productName = "ZARA COAT 3";
let response: any;

const loginPayload = {
    userEmail: "naveenpathak715@gmail.com",
    userPassword: "Sonu123@#"
};

const orderPayload = {
    orders:
        [{
            country: "India",
            productOrderedId: "6960eac0c941646b7a8b3e68"
        }]
};

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtil = new APIUtil(apiContext, loginPayload);
    response = await apiUtil.createOrder(orderPayload);

});

test("@API Client App API Test.", async ({ page }) => {
    //Create object of pageobjectmanager
    const pageObjectManager = new PageObjectManager(page);
    //Get object of pages
    const orderConfirmationPage = pageObjectManager.getOrderConfirmationPage();
    const myOrdersPage = pageObjectManager.getMyOrdersPage();
    const orderSummaryPage = pageObjectManager.getOrderSummaryPage();
    //inject token into localStorage before navigating
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);
    await page.goto(url);
    //Navigate to my orders page
    await orderConfirmationPage.clickMyOrdersLink();
    //Verify order id
    await myOrdersPage.verifyOrderIdAndClickViewBtn(response.orderId);
    //Verify product and order id on order summary page
    await orderSummaryPage.verifyOrderIdAndProductName(response.orderId, productName);

});