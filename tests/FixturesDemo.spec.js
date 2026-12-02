const {test, expect,request}= require('@playwright/test');
const {customtest}=require("./Utils/Fixtures.js");

customtest('Fixtures demo',async ({authenticatedPage, createOrder, testDataForOrder })=>{

// these 3 steps are done in 3 lines of code using fixtures
await authenticatedPage.goto('https://rahulshettyacademy.com/client');
await authenticatedPage.locator("button[routelink*='myorders']").click();
await authenticatedPage.locator("tbody").waitFor();
await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
console.log(testDataForOrder.productName);
});
