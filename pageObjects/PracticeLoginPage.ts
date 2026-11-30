import { expect, Locator, Page } from "@playwright/test";

export class PracticeLoginPage {
    page: Page;
    username: Locator;
    password: Locator;
    signInBtn: Locator;
    userRadioBtn: Locator;
    popupOkayBtn: Locator;
    termsCheckBox: Locator;
    blinkText: Locator;
    errorMsg: Locator;
    productTitles: Locator;
    link: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.getByLabel("Username:");
        this.password = page.getByLabel("Password:");
        this.signInBtn = page.getByRole("button", { name: 'Sign In' });
        this.errorMsg = page.locator("[style*='block']");
        this.userRadioBtn = page.locator("input[value='user']");
        this.popupOkayBtn = page.locator(".btn-success");
        this.termsCheckBox = page.locator("input#terms");
        this.blinkText = page.locator("a.blinkingText").first();
        this.link = page.locator(".im-para.red");
        this.productTitles = page.locator(".card-title");
    }

    async navigateToLoginPage(url: string) {
        await this.page.goto(url);
        console.log(await this.page.title());
    }

    async validLogin(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.userRadioBtn.click();
        await this.popupOkayBtn.click();
        await this.termsCheckBox.check();
        await expect(this.termsCheckBox).toBeChecked();
        await this.termsCheckBox.click();
        expect(await this.termsCheckBox.isChecked()).toBeFalsy();
        await expect(this.blinkText).toHaveAttribute('class', 'blinkingText');
        await this.signInBtn.click();
        await this.page.waitForLoadState('networkidle');
    }

    async invalidLogin(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signInBtn.click();
        const errorMsg = (await this.errorMsg.textContent())?.trim();
        expect(this.errorMsg).toContainText("Incorrect username/password.");
        return errorMsg;
    }

    async againValidLoginAndGetProducts(usernmae: string) {
        await this.username.fill("");
        await this.username.fill(usernmae);
        await this.signInBtn.click();
        await this.page.waitForLoadState('networkidle');
        console.log((await this.productTitles.first().textContent())?.trim());
        console.log((await this.productTitles.nth(1).textContent())?.trim());
        const allTitles = (await this.productTitles.allTextContents()).map(t => t.trim());
        console.log(allTitles);
    }

}