import { Locator, Page } from "@playwright/test";

export class ClientAppRegistrationPage {
    
    page: Page;
    firstName: Locator
    lastName: Locator;
    email: Locator;
    phoneNumber: Locator;
    occupation: Locator;
    gender: Locator;
    password: Locator;
    confirmPassword: Locator;
    termsCheckBox: Locator;
    registerButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstName = this.page.getByPlaceholder("First Name");
        this.lastName = this.page.getByPlaceholder("Last Name");
        this.email = this.email = this.page.getByPlaceholder("email@example.com");
        this.phoneNumber = this.page.getByPlaceholder("enter your number");
        this.occupation = this.page.locator("select[formcontrolname='occupation']");
        this.gender = this.page.locator("input[value='Male']");
        this.password = this.page.locator("#userPassword");
        this.confirmPassword = this.page.getByPlaceholder("Confirm Passsword");
        this.termsCheckBox = this.page.locator("[formcontrolname='required']");
        this.registerButton = this.page.getByRole("button", { name: 'Register' });
    }

    async registerAndCreateAccount(){
        await this.firstName.fill("Naveen");
        await this.lastName.fill("Pathak");
        await this.email.fill("abc@email.com");
        await this.phoneNumber.fill("9444499444");
        await this.occupation.selectOption("3: Engineer");
        await this.gender.click();
        await this.password.fill("Hello123@#");
        await this.confirmPassword.fill("Hello123@#");
        await this.termsCheckBox.check();
        await this.page.pause();
        await this.registerButton.click();
    }
}