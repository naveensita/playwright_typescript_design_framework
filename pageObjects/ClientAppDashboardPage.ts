import { expect, Locator, Page } from "@playwright/test";

export class ClientAppDashboardPage {

    page: Page;
    products: Locator;
    productTitles: Locator;
    cartButton: Locator;
    spinner: Locator;
    addSuccessMsg: Locator;

    constructor(page: Page) {
        this.page = page;
        this.products = this.page.locator(".card-body");
        this.productTitles = this.page.locator(".card-body b");
        this.spinner = this.page.locator(".ngx-spinner-overlay");
        this.addSuccessMsg = this.page.locator(".toast-success div");
        this.cartButton = this.page.locator("button[routerlink*='/dashboard/cart']");
    }

    async getAllProductNames() {
        this.productTitles.first().waitFor();
        const titles = await this.productTitles.allTextContents();
        console.log(titles);
    }

    async searchProductAndAddToCart(productName: string) {
        // const titles = await this.productTitles.allTextContents();
        // for (let i = 0; i < await titles.length; i++) {
        //     if (titles[i].trim() === productName) {
        //         await this.products.nth(i).locator("button").nth(1).click();
        //     }
        // }
        await this.products.filter({hasText:productName}).getByRole("button",{name: 'Add To Cart'}).click();
        await expect(this.addSuccessMsg).toHaveText("Product Added To Cart");
        const message = await this.addSuccessMsg.textContent();
        console.log(message);
    }
    
    async clickCartButton(){
        await this.cartButton.click();
    }

}