const { test, expect, request } = require('@playwright/test');
const {APIUtils} =require('./Utils/APIUtils');
const loginPayload = {
    userEmail: "ramaammu@gmail.com",
    userPassword: "Ammu@2023"
};
const orderPayLoad={
    orders: [{country: "Andorra", 
              productOrderedId: "6960ea76c941646b7a8b3dd5"}]
            };
const fakePayLoadOrders={data:[],message:"No Order"};
let response;

test.beforeAll(async () => {
//login API
    const apiContext = 
await request.newContext();
     const apiUtils = new APIUtils(apiContext,loginPayload);
     response=await apiUtils.createOrder(orderPayLoad);

    //creating order via API

    

})

test('PlaceOrder', async ({ page }) => {    

    // Inject token into local storage before page loads
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);
    
    await page.goto("https://rahulshettyacademy.com/client");
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route=>

    {
      const response= await page.request.fetch(route.request());
       let body=JSON.stringify(fakePayLoadOrders);
      route.fulfill(
      {
         response,
         body,
      });
     //intercepting response- API response->
     // {playwright fake response}->Browser-> render the data on frontend
      });
    // Go to Orders page
    await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    console.log(await page.locator(".mt-4").textContent());
    
    //await page.locator("tbody").waitFor();
    //const rows = page.locator("tbody tr");

});