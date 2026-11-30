import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from '@playwright/test';
import { PageObjectManager } from '../../pageObjects/PageObjectManager';
import { ClientAppLoginPage } from '../../pageObjects/ClientAppLoginPage';
import { ClientAppDashboardPage } from '../../pageObjects/ClientAppDashboardPage';
import { MyCartPage } from '../../pageObjects/MyCartPage';
import { PlaceOrderPage } from '../../pageObjects/PlaceOrderPage';
import { OrderConfirmationPage } from '../../pageObjects/OrderConfirmationPage';
import { MyOrdersPage } from '../../pageObjects/MyOrdersPage';
import { OrderSummaryPage } from '../../pageObjects/OrderSummaryPage';

export class CustomWorld extends World {
    browser!: Browser;
    context!: BrowserContext;
    page!: Page;
    pageObjectManager!: PageObjectManager;

    loginPage!: ClientAppLoginPage;
    dashboardPage!: ClientAppDashboardPage;
    myCartPage!: MyCartPage;
    placeOrderPage!: PlaceOrderPage;
    orderConfirmationPage!: OrderConfirmationPage;
    myOrdersPage!: MyOrdersPage;
    orderSummaryPage!: OrderSummaryPage;
    orderId!: string;
    username!: string;
    password!: string;
    productName!: string;

    constructor(options: IWorldOptions) {
        super(options);
    }
}

setWorldConstructor(CustomWorld);