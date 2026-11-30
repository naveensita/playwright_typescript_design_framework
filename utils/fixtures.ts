import {test as baseTest, Page} from '@playwright/test';
import {APIUtil} from './APIUtil';


const loginPayload = {
    userEmail: 'naveenpathak715@gmail.com',
    userPassword: 'Sonu123@#',
};
const createOrderPayload = {
    orders: [{ country: 'Cuba', productOrderedId: '6960eac0c941646b7a8b3e68' }],
};

type CustomFixtures = {
    authenticatedPage: Page;
    createOrder: {
        token: string;
        orderId: string;
    };
    testDataForOrder: {
        productName: string;
    };
};

export const customTest = baseTest.extend<CustomFixtures>({
    authenticatedPage: async ({page}, use)=>{
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill("naveenpathak715@gmail.com");
        await page.locator("#userPassword").fill("Sonu123@#");
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');

        await use(page);
    },
    createOrder: async({request}, use)=>{
        
        const apiUtil = new APIUtil(request, loginPayload);
        const response = await apiUtil.createOrder(createOrderPayload);

        await use(response);
    },
    testDataForOrder: {
        productName : "ADIDAS ORIGINAL"
    }
});