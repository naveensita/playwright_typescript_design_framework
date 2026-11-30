import { chromium } from '@playwright/test';
import { PageObjectManager } from '../../pageObjects/PageObjectManager';
import { BeforeAll, Before, After, BeforeStep, AfterStep, Status } from '@cucumber/cucumber';
import * as fs from 'fs';

BeforeAll(async function () {
    // Automatically deletes allure-results-cucumber once before any scenario runs
    await fs.rmSync('./allure-results-cucumber', { recursive: true, force: true });
    console.log("Cleaned old allure-results-cucumber folder!");
});

Before({ tags: '@Validation or @Regression' }, async function () {
    this.browser = await chromium.launch({ headless: true });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.pageObjectManager = new PageObjectManager(this.page);
});

After(async function () {
    console.log("I am last to execute.");
    if (this.page) {
        await this.page.close();
    }
    if (this.context) {
        await this.context.close();
    }
    if (this.browser) {
        await this.browser.close();
    }
    console.log("Browser closed for scenario");
});

BeforeStep(async function () {
    // This hook will be executed before all steps in a scenario
});

AfterStep(async function ({ result }) {
    // This hook will be executed after all steps, and take a screenshot on step failure
    if (result?.status === Status.FAILED && this.page) {
        // 1. Capture screenshot as a buffer
        const screenshotBuffer = await this.page.screenshot({ path: 'screenshot1.png' });

        // 2. Attach buffer to Cucumber world -> Allure automatically picks this up
        await this.attach(screenshotBuffer, 'image/png');
    }
});

