const { test, expect, request } = require('@playwright/test');

const loginPayload = {
    userEmail: "ramaammu@gmail.com",
    userPassword: "Ammu@2023"
};
const orderPayLoad={
    orders: [{country: "Andorra", 
              productOrderedId: "6960ea76c941646b7a8b3dd5"}]
            };

let token;
let orderId;

test.beforeAll(async () => {

    const apiContext = await request.newContext();

    const loginResponse = await apiContext.post(
        'https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data: loginPayload
        }
    );

    expect(loginResponse.ok()).toBeTruthy();

    const loginResponseJson = await loginResponse.json();

    token = loginResponseJson.token;

    console.log(token);

    //creating order via API

    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {

         data: orderPayLoad,
         headers: {
                   Authorization : token,
                   'content-type' :'application/json'
                },

        })
        const orderResponseJson=await orderResponse.json();
        console.log(orderResponseJson);
        orderId= orderResponseJson.orders[0];
  

});

test('PlaceOrder', async ({ page }) => {    

    // Inject token into local storage before page loads
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);
    
    await page.goto("https://rahulshettyacademy.com/client");

    // Go to Orders page
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    for (let i = 0; i < await rows.count(); i++) {

        const rowOrderId = await rows.nth(i).locator("th")
            .textContent();

        if (orderId.includes(rowOrderId.trim())) {

            await rows.nth(i).locator("button").first().click();

            break;
        }
    }
    // Verify order details page
    const orderDetails = await page.locator(".col-text") .textContent();
    await page.pause();
    expect(orderId.includes(orderDetails.trim())).toBeTruthy();

});