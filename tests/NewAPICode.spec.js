const { test, expect, request } = require('@playwright/test');
const {APIUtils} =require('./utils/APIUtils');
const loginPayload = {
    userEmail: "ramaammu@gmail.com",
    userPassword: "Ammu@2023"
};
const orderPayLoad={
    orders: [{country: "Andorra", 
              productOrderedId: "6960ea76c941646b7a8b3dd5"}]
            };

let response;

test.beforeAll(async () => {
//login API
    const apiContext = 
await request.newContext();
     const apiUtils = new APIUtils(apiContext,loginPayload);
     response=await apiUtils.createOrder(orderPayLoad);

    //creating order via API

    

});

test('PlaceOrder', async ({ page }) => {    

    // Inject token into local storage before page loads
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);
    
    await page.goto("https://rahulshettyacademy.com/client");

    // Go to Orders page
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    for (let i = 0; i < await rows.count(); i++) {

        const rowOrderId = await rows.nth(i).locator("th")
            .textContent();

        if (response.orderId.includes(rowOrderId.trim())) {

            await rows.nth(i).locator("button").first().click();

            break;
        }
    }
    // Verify order details page
    const orderDetails = await page.locator(".col-text") .textContent();
    await page.pause();
    expect(response.orderId.includes(orderDetails.trim())).toBeTruthy();

});