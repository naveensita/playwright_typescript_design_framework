import { Locator, Page } from "@playwright/test";

export class ClientAppLoginPage {
    page: Page;
    registrationLink: Locator;
    email: Locator;
    password: Locator;
    loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.registrationLink = this.page.locator(".login-wrapper-footer-text a");
        this.email = this.page.getByPlaceholder("email@example.com");
        this.password = this.page.getByPlaceholder("enter your passsword");
        this.loginButton = this.page.getByRole("button", {name: "Login"});
    }

    async navigateTOLoginPage(url: string){
        await this.page.goto(url);
    }

    async clickRegistrationLink(){
        await this.registrationLink.click();
        this.page.waitForLoadState('networkidle');
    }

    async validLogin(username: string, password: string){
        await this.email.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');

    }

}