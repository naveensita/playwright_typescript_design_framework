import { test, expect, request } from '@playwright/test';
import { PageObjectManager } from '../pageObjects/PageObjectManager';
import { APIUtil } from '../utils/APIUtil';

const url = "https://rahulshettyacademy.com/client/";
let response: any;
let fakePayloadOrders = { data: [], message: "No Orders" };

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

test("Client App Response Intercetion Test.", async ({ page }) => {
    //Create object of pageobjectmanager
    const pageObjectManager = new PageObjectManager(page);
    //Get object of pages
    const orderConfirmationPage = pageObjectManager.getOrderConfirmationPage();
    const myOrdersPage = pageObjectManager.getMyOrdersPage();
    //inject token into localStorage before navigating
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);
    await page.goto(url);
    //intercepting response with route and fulfill method
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            //Intercepting response->API response->{Playwright fake response}->browser
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayloadOrders);
            route.fulfill({
                response,
                body
            })
        }
    )
    //Navigate to my orders page
    await orderConfirmationPage.clickMyOrdersLink();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    //Verify order id
    const message = await page.locator(".mt-4").textContent();
    await expect(page.locator(".mt-4")).toHaveText(" You have No Orders to show at this time. Please Visit Back Us ");
    console.log(message);

});