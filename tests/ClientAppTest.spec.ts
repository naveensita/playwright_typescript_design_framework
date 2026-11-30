import { test, expect } from '@playwright/test';
import { PageObjectManager } from '../pageObjects/PageObjectManager';
import rawDataSet from '../resources/PlaceOrderTestData.json';
const dataSet = JSON.parse(JSON.stringify(rawDataSet));
import {customtest} from '../utils/test-base';


const url = "https://rahulshettyacademy.com/client/#/auth/login";


for (const data of dataSet) {
    test(`@web Client App End to End test for ${data.productName}`, async ({ page }) => {

        //Setting assertion timeout whhich overrides default 5 sec for this test if we use slowExpect not expect
        const slowExpect = expect.configure({ timeout: 10000 });
        //Setting test timeout whhich overrides default 30 sec for this test
        test.setTimeout(60000);
        //Setting page level timeout and we can also set timeout on action level also in steps
        page.setDefaultTimeout(9000);
        //Create object of pageobjectmanager
        const pageObjectManager = new PageObjectManager(page);
        //Get object of pages
        const clientAppLoginPage = pageObjectManager.getClientAppLoginPage();
        const clientAppDashboardPage = pageObjectManager.getClientAppDashboardPage();
        const myCartPage = pageObjectManager.getMyCartPage();
        const placeOrderPage = pageObjectManager.getPlaceOrderPage();
        const orderConfirmationPage = pageObjectManager.getOrderConfirmationPage();
        const myOrdersPage = pageObjectManager.getMyOrdersPage();
        const orderSummaryPage = pageObjectManager.getOrderSummaryPage();

        //Navigate to login page
        await clientAppLoginPage.navigateTOLoginPage(url);
        //Login
        await clientAppLoginPage.validLogin(data.username, data.password);
        //Get product names
        await clientAppDashboardPage.getAllProductNames();
        //Search product and add to cart
        await clientAppDashboardPage.searchProductAndAddToCart(data.productName);
        //Navigate to cart page
        await clientAppDashboardPage.clickCartButton();
        //Verify Added product
        await myCartPage.verifyAddedProduct(data.productName);
        //Click checkout
        await myCartPage.clickCheckoutBtn();
        //Apply promo code
        await placeOrderPage.applyCoupon("rahulshettyacademy");
        //Verify email and select country
        await placeOrderPage.verifyEmailAndSelectCountry(data.username, data.country);
        //Place order
        await placeOrderPage.clickPlaceOrderButton();
        //Get order id
        const orderId = await orderConfirmationPage.verifyOrderMsgAndGetOrderId(data.message);
        //Navigate to my orders page
        await orderConfirmationPage.clickMyOrdersLink();
        //Verify order id
        await myOrdersPage.verifyOrderIdAndClickViewBtn(orderId);
        //Verify product and order id on order summary page
        await orderSummaryPage.verifyOrderIdAndProductName(orderId, data.productName);

    });
};

customtest(`@web Client App End to End test`, async ({ page, testDataForOrder }) => {

        //Setting assertion timeout whhich overrides default 5 sec for this test if we use slowExpect not expect
        const slowExpect = expect.configure({ timeout: 10000 });
        //Setting test timeout whhich overrides default 30 sec for this test
        test.setTimeout(60000);
        //Setting page level timeout and we can also set timeout on action level also in steps
        page.setDefaultTimeout(9000);
        //Create object of pageobjectmanager
        const pageObjectManager = new PageObjectManager(page);
        //Get object of pages
        const clientAppLoginPage = pageObjectManager.getClientAppLoginPage();
        const clientAppDashboardPage = pageObjectManager.getClientAppDashboardPage();
        const myCartPage = pageObjectManager.getMyCartPage();
        const placeOrderPage = pageObjectManager.getPlaceOrderPage();
        const orderConfirmationPage = pageObjectManager.getOrderConfirmationPage();
        const myOrdersPage = pageObjectManager.getMyOrdersPage();
        const orderSummaryPage = pageObjectManager.getOrderSummaryPage();

        //Navigate to login page
        await clientAppLoginPage.navigateTOLoginPage(url);
        //Login to application
        await clientAppLoginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
        //Get product names
        await clientAppDashboardPage.getAllProductNames();
        //Search product and add to cart
        await clientAppDashboardPage.searchProductAndAddToCart(testDataForOrder.productName);
        //Navigate to cart page
        await clientAppDashboardPage.clickCartButton();
        //Verify Added product
        await myCartPage.verifyAddedProduct(testDataForOrder.productName);
        //Click checkout
        await myCartPage.clickCheckoutBtn();
        //Apply promo code
        await placeOrderPage.applyCoupon("rahulshettyacademy");
        //Verify email and select country
        await placeOrderPage.verifyEmailAndSelectCountry(testDataForOrder.username, testDataForOrder.country);
        //Place order
        await placeOrderPage.clickPlaceOrderButton();
        //Get order id
        const orderId = await orderConfirmationPage.verifyOrderMsgAndGetOrderId(testDataForOrder.message);
        //Navigate to my orders page
        await orderConfirmationPage.clickMyOrdersLink();
        //Verify order id
        await myOrdersPage.verifyOrderIdAndClickViewBtn(orderId);
        //Verify product and order id on order summary page
        await orderSummaryPage.verifyOrderIdAndProductName(orderId, testDataForOrder.productName);

    });