import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import playwright from '@playwright/test';
import { PageObjectManager } from '../../pageObjects/PageObjectManager';
import { CustomWorld } from '../support/world';

const url = "https://rahulshettyacademy.com/client/#/auth/login";
const country = "India";
const message = "Thankyou for the order."

const url2 = "https://rahulshettyacademy.com/loginpagePractise/";
const expectedErrorMsg = "Incorrect username/password.";


Given('Login to ecommerce application with {string} and {string}', { timeout: 10000 },
    async function (this: CustomWorld, username: string, password: string) {
        // Write code here that turns the phrase above into concrete actions
        this.username = username;
        this.password = password;
        this.loginPage = this.pageObjectManager.clientAppLoginPage;
        await this.loginPage.navigateTOLoginPage(url);
        await this.loginPage.validLogin(this.username, this.password);
    });

When('Add {string} to cart', { timeout: 10000 },
    async function (this: CustomWorld, productName:string) {
        // Write code here that turns the phrase above into concrete actions
        this.productName = productName;
        this.dashboardPage = this.pageObjectManager.getClientAppDashboardPage();
        await this.dashboardPage.getAllProductNames();
        await this.dashboardPage.searchProductAndAddToCart(this.productName);
    });

Then('Verify {string} is displayed in the cart', async function (this: CustomWorld, productName:string) {
    this.productName = productName;
    //Navigate to cart page
    await this.dashboardPage.clickCartButton();
    //Verify Added product
    this.myCartPage = this.pageObjectManager.getMyCartPage();;
    await this.myCartPage.verifyAddedProduct(this.productName);
});

When('Enter valid details and place the order', async function (this: CustomWorld) {
    //Click checkout
    await this.myCartPage.clickCheckoutBtn();
    this.placeOrderPage = this.pageObjectManager.getPlaceOrderPage();
    this.orderConfirmationPage = this.pageObjectManager.getOrderConfirmationPage();
    //Apply promo code
    await this.placeOrderPage.applyCoupon("rahulshettyacademy");
    //Verify email and select country
    await this.placeOrderPage.verifyEmailAndSelectCountry(this.username, country);
    //Place order
    await this.placeOrderPage.clickPlaceOrderButton();
    //Get order id
    this.orderId = (await this.orderConfirmationPage.verifyOrderMsgAndGetOrderId(message))??"";
});

Then('Verify order is present in the order history', async function (this: CustomWorld) {
    this.myOrdersPage = this.pageObjectManager.getMyOrdersPage();
    this.orderSummaryPage = this.pageObjectManager.getOrderSummaryPage();
    //Navigate to my orders page
    await this.orderConfirmationPage.clickMyOrdersLink();
    //Verify order id
    await this.myOrdersPage.verifyOrderIdAndClickViewBtn(this.orderId);
    //Verify product and order id on order summary page
    await this.orderSummaryPage.verifyOrderIdAndProductName(this.orderId, this.productName);
});

Given('Login to ecommerce2 application with {string} and {string}', async function (this: CustomWorld, invalidUsername, password) {
    const usernameField = this.page.locator("#username");
    const passwordField = this.page.locator("#password");
    const signInBtn = this.page.locator("#signInBtn");
    await this.page.goto(url2);
    console.log(await this.page.title());
    await usernameField.fill(invalidUsername);
    await passwordField.fill(password);
    await signInBtn.click();
});

Then('Verify error message is displayed', async function (this: CustomWorld) {
    const errorMsg = await this.page.locator("[style*='block']").textContent();
    console.log(errorMsg);
    expect(await this.page.locator("[style*='block']")).toContainText(expectedErrorMsg);
});