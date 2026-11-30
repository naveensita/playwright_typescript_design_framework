import { expect, Locator, Page } from "@playwright/test";

export class OrderSummaryPage {

    page : Page;
    orderId : Locator;
    productTitle: Locator;
    
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page : Page) {
        this.page = page;
        this.orderId = this.page.locator(".col-text");
        this.productTitle = this.page.locator(".title");
    }

    async verifyOrderIdAndProductName(orderId: any, productName: string){
        await expect(this.orderId).toHaveText(orderId);
        await expect(this.productTitle).toHaveText(productName);
    }

}