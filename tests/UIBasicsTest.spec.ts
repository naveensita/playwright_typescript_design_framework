import { test, expect } from '@playwright/test';
import { PageObjectManager } from '../pageObjects/PageObjectManager';

const url = "https://rahulshettyacademy.com/loginpagePractise/";
const username = "rahulshettyacademy";
const password = "Learning@830$3mK2";
const invalidUsername = "rahulshetty";
const pageTitle = "LoginPage Practise | Rahul Shetty Academy";

test("Browser context test", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(url);
    console.log(await page.title());
    await expect(page).toHaveTitle(pageTitle);

});

test("Login Practice test", async ({ page }) => {
    //npx playwright test --headed
    //npx playwright show-report
    await page.goto(url);
    console.log(await page.title());
    await expect(page).toHaveTitle(pageTitle);
    //Locators
    const username = page.getByLabel("Username:");
    const password = page.getByLabel("Password:");
    const signInBtn = page.getByRole("button", { name: 'Sign In' });
    const userRadioBtn = page.locator("input[value='user']");
    const termsCheckBox = page.locator("input#terms");
    const blinkText = page.locator("a.blinkingText").first();
    //Actions
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signInBtn.click();
    //await page.pause();
});

test("Page Object Model Login Practice test", async ({ page }) => {

    //Abort the network calls
    //page.route("**/*.css", route=>route.abort());
    //page.route("**/*{.jpg,.jpeg,.png}", route=>route.abort());
    page.on('request', request=>console.log(request.url()));
    page.on('response', response=>console.log(response.url(), response.status()));
    const pageObjectManager = new PageObjectManager(page);
    const practiceLoginPage = pageObjectManager.getPracticeLoginPage();

    await practiceLoginPage.navigateToLoginPage(url);

    await expect(page).toHaveTitle(pageTitle);

    await practiceLoginPage.validLogin(username, password);
});

test("Invalid Login Practice test", async ({ page }) => {

    const pageObjectManager = new PageObjectManager(page);
    const practiceLoginPage = pageObjectManager.getPracticeLoginPage();

    await practiceLoginPage.navigateToLoginPage(url);

    await expect(page).toHaveTitle(pageTitle);

    const actualErrorMsg = await practiceLoginPage.invalidLogin(invalidUsername, password);
    console.log("Captured message:", actualErrorMsg);
});

test("End To End Practice test", async ({ page }) => {

    const pageObjectManager = new PageObjectManager(page);
    const practiceLoginPage = pageObjectManager.getPracticeLoginPage();

    await practiceLoginPage.navigateToLoginPage(url);

    await expect(page).toHaveTitle(pageTitle);

    const actualErrorMsg = await practiceLoginPage.invalidLogin(invalidUsername, password);
    console.log("Captured message:", actualErrorMsg);

    await practiceLoginPage.againValidLoginAndGetProducts(username);
});

test("Child window handling test", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    const pageObjectManager = new PageObjectManager(page);
    const practiceLoginPage = pageObjectManager.getPracticeLoginPage();

    await practiceLoginPage.navigateToLoginPage(url);

    await expect(page).toHaveTitle(pageTitle);

    const [newPage] = await Promise.all(
        [
            context.waitForEvent('page'),
            practiceLoginPage.blinkText.click(),
        ]
    );
    const text = await newPage.locator(".im-para.red").textContent();
    const usernameText = text?.split("@")[1].split('.')[0];
    console.log(usernameText);
    await practiceLoginPage.validLogin(usernameText ?? "", password);
});