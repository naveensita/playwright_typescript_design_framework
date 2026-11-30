import { expect, Locator, Page } from "@playwright/test";


export class MyCartPage{
    page: Page;
    productTitles: Locator;
    checkoutBtn: Locator;

    constructor(page: Page){
        this.page = page;
        this.productTitles = this.page.locator(".cartSection h3");
        this.checkoutBtn = this.page.getByRole("button", {name:'Checkout'});

    }
    
    async verifyAddedProduct(productName: string){
        const productTitles = await this.productTitles.allTextContents();
        for(let i=0; i<await productTitles.length; i++){
            if(productTitles[i]===productName){
                await expect(this.productTitles.nth(i)).toHaveText(productName);
            }
        }
    }

    async clickCheckoutBtn(){
        await this.checkoutBtn.click();
    }
}