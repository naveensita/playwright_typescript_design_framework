import {test, request, expect} from '@playwright/test';
import { PageObjectManager } from '../pageObjects/PageObjectManager';
import { APIUtil } from '../utils/APIUtil';


const url = "https://rahulshettyacademy.com/client/";
const username = "naveenpathak715@gmail.com";
const password = "Sonu123@#";
const productName = "ZARA COAT 3";
const country = "India";
const message = "Thankyou for the order.";
let webContext: any;

test.beforeAll(async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    //Create object of pageobjectmanager
    const pageObjectManager = new PageObjectManager(page);
    //Get object of pages
    const clientAppLoginPage = pageObjectManager.getClientAppLoginPage();
    //Navigate to login page
    await clientAppLoginPage.navigateTOLoginPage(url);
    //Login
    await clientAppLoginPage.validLogin(username, password);
    await context.storageState({path:'state.json'});
    webContext = await browser.newContext({storageState: 'state.json'});

});

test("@API Client App API Test Part2.", async () => {

    const page = await webContext.newPage();
    //Create object of pageobjectmanager
    const pageObjectManager = new PageObjectManager(page);
    const clientAppLoginPage = pageObjectManager.getClientAppLoginPage();
    const clientAppDashboardPage = pageObjectManager.getClientAppDashboardPage();
    const myCartPage = pageObjectManager.getMyCartPage();
    const placeOrderPage = pageObjectManager.getPlaceOrderPage();
    const orderConfirmationPage = pageObjectManager.getOrderConfirmationPage();
    const myOrdersPage = pageObjectManager.getMyOrdersPage();
    const orderSummaryPage = pageObjectManager.getOrderSummaryPage();

    //Navigate to login page
    await clientAppLoginPage.navigateTOLoginPage(url);
    //Get product names
    await clientAppDashboardPage.getAllProductNames();
    //Search product and add to cart
    await clientAppDashboardPage.searchProductAndAddToCart(productName);
    //Navigate to cart page
    await clientAppDashboardPage.clickCartButton();
    //Verify Added product
    await myCartPage.verifyAddedProduct(productName);
    //Click checkout
    await myCartPage.clickCheckoutBtn();
    //Apply promo code
    await placeOrderPage.applyCoupon("rahulshettyacademy");
    //Verify email and select country
    await placeOrderPage.verifyEmailAndSelectCountry(username, country);
    //Place order
    await placeOrderPage.clickPlaceOrderButton();
    //Get order id
    const orderId = await orderConfirmationPage.verifyOrderMsgAndGetOrderId(message);
    //Navigate to my orders page
    await orderConfirmationPage.clickMyOrdersLink();
    //Verify order id
    await myOrdersPage.verifyOrderIdAndClickViewBtn(orderId);
    //Verify product and order id on order summary page
    await orderSummaryPage.verifyOrderIdAndProductName(orderId, productName);

});