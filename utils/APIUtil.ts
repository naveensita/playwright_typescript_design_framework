import { expect, APIRequestContext } from '@playwright/test';

export class APIUtil {

    apiContext: APIRequestContext;
    loginPayload: any;
    constructor(apiContext: APIRequestContext, loginPayload: any) {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

    async getToken() {

        //Login and get token
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayload
            });
        await expect(loginResponse).toBeOK();
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        return token;
    }

    async createOrder(orderPayload: any) {
        let response = { token: '', orderId: '' };
        response.token = await this.getToken();
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: orderPayload,
                headers: {
                    'Authorization': response.token,
                    'Content-Type': 'application/json'
                }
            });
        await expect(orderResponse).toBeOK();
        const creteOrderResponseJson = await orderResponse.json();
        console.log(creteOrderResponseJson);
        const orderId = creteOrderResponseJson.orders[0];
        response.orderId = orderId;
        return response;
    }

}