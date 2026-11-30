import { Page } from "@playwright/test";
import { PracticeLoginPage } from "./PracticeLoginPage";
import { ClientAppRegistrationPage } from "./ClientAppRegistrationPage";
import { ClientAppLoginPage } from "./ClientAppLoginPage";
import { ClientAppDashboardPage } from "./ClientAppDashboardPage";
import { MyCartPage } from "./MyCartPage";
import { PlaceOrderPage } from "./PlaceOrderPage";
import { OrderConfirmationPage } from "./OrderConfirmationPage";
import { MyOrdersPage } from "./MyOrdersPage";
import { OrderSummaryPage } from "./OrderSummaryPage";

export class PageObjectManager {
    page: Page;
    practiceLoginPage: PracticeLoginPage;
    clientAppRegistrationPage: ClientAppRegistrationPage;
    clientAppLoginPage: ClientAppLoginPage;
    clientAppDashboardPage: ClientAppDashboardPage;
    myCartPage: MyCartPage;
    placeOrderPage: PlaceOrderPage;
    orderConfirmationPage: OrderConfirmationPage;
    myOrdersPage: MyOrdersPage;
    orderSummaryPage: OrderSummaryPage;

    
    constructor(page: Page) {
        this.page = page;
        this.practiceLoginPage = new PracticeLoginPage(page);
        this.clientAppRegistrationPage = new ClientAppRegistrationPage(page);
        this.clientAppLoginPage = new ClientAppLoginPage(page);
        this.clientAppDashboardPage = new ClientAppDashboardPage(page);
        this.myCartPage = new MyCartPage(page);
        this.placeOrderPage = new PlaceOrderPage(page);
        this.orderConfirmationPage = new OrderConfirmationPage(page);
        this.myOrdersPage = new MyOrdersPage(page);
        this.orderSummaryPage = new OrderSummaryPage(page);
    }

    getPracticeLoginPage(){
        return this.practiceLoginPage;
    }

    getClientAppRegistrationPage(){
        return this.clientAppRegistrationPage;
    }

    getClientAppLoginPage(){
        return this.clientAppLoginPage;
    }

    getClientAppDashboardPage(){
        return this.clientAppDashboardPage;
    }

    getMyCartPage(){
        return this.myCartPage;
    }

    getPlaceOrderPage(){
        return this.placeOrderPage;
    }

    getOrderConfirmationPage(){
        return this.orderConfirmationPage;
    }

    getMyOrdersPage(){
        return this.myOrdersPage;
    }

    getOrderSummaryPage(){
        return this.orderSummaryPage;
    }


}