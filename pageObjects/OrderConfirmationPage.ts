import { expect, Locator, Page } from "@playwright/test";

export class OrderConfirmationPage{
    page: Page;
    orderMsg: Locator;
    orderIdText: Locator;
    myOrdersLink: Locator;

    constructor(page: Page){
        this.page = page;
        this.orderMsg = this.page.locator(".hero-primary");
        this.orderIdText = this.page.locator("tr.ng-star-inserted td.em-spacer-1");
        this.myOrdersLink = this.page.locator("button[routerlink*='/dashboard/myorders']");
    }

    async verifyOrderMsgAndGetOrderId(message: string){
        await this.orderMsg.textContent();
        await expect(this.orderMsg).toHaveText(message);
        const orderId = (await this.orderIdText.textContent())?.trim().split(" ")[1];
        console.log(orderId);
        return orderId;
    }

    async clickMyOrdersLink(){
        await this.myOrdersLink.click();
    }

}