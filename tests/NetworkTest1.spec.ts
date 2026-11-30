import { test, expect, request } from '@playwright/test';
import { PageObjectManager } from '../pageObjects/PageObjectManager';
import { APIUtil } from '../utils/APIUtil';

const url = "https://rahulshettyacademy.com/client/";
let token: any;

const loginPayload = {
    userEmail: "naveenpathak715@gmail.com",
    userPassword: "Sonu123@#"
};

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtil = new APIUtil(apiContext, loginPayload);
    token = await apiUtil.getToken();

});

test("Client App Request Interception Test.", async ({ page }) => {

    //Create object of pageobjectmanager
    const pageObjectManager = new PageObjectManager(page);
    //Get object of pages
    const orderConfirmationPage = pageObjectManager.getOrderConfirmationPage();
    const myOrdersPage = pageObjectManager.getMyOrdersPage();
    //inject token into localStorage before navigating
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);
    await page.goto(url);
    //Navigate to my orders page
    await orderConfirmationPage.clickMyOrdersLink();

    //Mock the request url
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b0a750cf1e24e33a3d03144" })
    );
    await page.locator("button:has-text('View')").first().click();
    const message = await page.locator(".blink_me").textContent();
    expect(page.locator(".blink_me")).toHaveText("You are not authorize to view this order");
    console.log(message);

});