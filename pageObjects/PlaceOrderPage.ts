import { expect, Locator, Page } from "@playwright/test";

export class PlaceOrderPage{
    page: Page;
    couponTextBox: Locator;
    applyCouponBtn: Locator;
    spinner: Locator;
    couponAppliedMsg: Locator;
    emailLabel: Locator;
    emailTextBox: Locator;
    countryDropdown: Locator;
    countryListArea: Locator;
    countryListButtons: Locator;
    placeOrderBtn: Locator;

    constructor(page: Page){
        this.page = page;
        this.couponTextBox = this.page.locator("[name='coupon']");
        this.applyCouponBtn = this.page.getByRole("button", {name:'Apply Coupon'});
        this.spinner = this.page.locator(".ngx-spinner-overlay");
        this.couponAppliedMsg = this.page.locator(".mt-1.ng-star-inserted");
        this.emailLabel = this.page.locator(".user__name label");
        this.emailTextBox = this.page.locator("input.input.txt.text-validated.ng-pristine");
        this.countryDropdown = this.page.locator("[placeholder='Select Country']");
        this.countryListArea = this.page.locator(".ta-results");
        this.countryListButtons = this.page.locator(".ta-results button");
        this.placeOrderBtn = this.page.locator(".action__submit");
    }

    async applyCoupon(couponcode: string){
        await this.couponTextBox.fill(couponcode);
        await this.applyCouponBtn.click();
        await this.spinner.waitFor({ state: "hidden" });
        await expect(this.couponAppliedMsg).toBeVisible({timeout: 10000});
        const msg = await this.couponAppliedMsg.textContent();
        console.log(msg);
    }

    async verifyEmailAndSelectCountry(email: string, country: string){
        await expect(this.emailLabel).toHaveText(email);
        console.log(await this.emailTextBox.inputValue());
        expect(await this.emailTextBox).toHaveValue(email);
        await this.countryDropdown.pressSequentially(country);
        await this.countryListArea.waitFor();
        for(let i=0; i<await this.countryListButtons.count(); i++){
            const text = (await this.countryListButtons.nth(i).innerText()).trim();
            if(text===country){
                await this.countryListButtons.nth(i).click();
                break;
            }
        }
        //await this.page.getByRole("button", {name:country}).nth(1).click();
        //await this.page.pause();

    }

    async clickPlaceOrderButton(){
        await this.placeOrderBtn.click();
    }

}