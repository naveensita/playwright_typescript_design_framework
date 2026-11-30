import { Locator, Page } from "@playwright/test";

export class MyOrdersPage{
    page : Page;
    orderTable : Locator;
    orderTableRows : Locator;
    orderId : Locator
    constructor(page: Page){
        this.page = page;
        this.orderTable = this.page.locator("tbody");
        this.orderTableRows = this.page.locator("tbody  tr");
        this.orderId = this.page.locator(".col-text");
        
    }

    async  verifyOrderIdAndClickViewBtn(orderId : any) {
        await this.orderTableRows.first().waitFor();
        const count = await this.orderTableRows.count();
        for (let i = 0; i < await count; i++) {
            const rowOrderId = await this.orderTableRows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await this.orderTableRows.nth(i).locator("button").first().click();
                await this.page.waitForLoadState('networkidle');
                break;
            }
        }
    }

}