import {test, expect} from '@playwright/test';

test.describe.configure({mode:'parallel'});
test("@web Popup and Frames Validation Test", async ({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.goto("https://google.com/");
    await page.goBack();
    await page.goForward();
    await page.goBack();
    await page.on("dialog", dialog=>dialog.dismiss());
    await page.locator("#confirmbtn").click();
    await expect(page.getByPlaceholder("Hide/Show Example")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.getByPlaceholder("Hide/Show Example")).toBeHidden();
    await page.locator("#mousehover").hover();
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href='lifetime-access']:visible").click();
    const text = await framesPage.locator(".text h2").textContent();
    console.log(text);
});

test("Screenshot and Visual Testing Test", async ({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path:'partialScreenshot.png'});
    await page.locator("#hide-textbox").click();
    
    await page.screenshot({path:'Screenshot.png'});
    await expect(page.getByPlaceholder("Hide/Show Example")).toBeHidden();
});

test("Visual Testing Test", async ({page})=>{

    await page.goto("https://www.google.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png', {maxDiffPixelRatio: 0.99});
    
});