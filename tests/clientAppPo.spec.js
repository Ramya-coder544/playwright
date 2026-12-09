const { test, expect } = require('@playwright/test');
const {customtest}=require('../Utils/test-base');
const { PoManager } = require('../pageobjects/PoManager');
//json>>string>>javascript object
const dataset=JSON.parse(JSON.stringify(require("../Utils/placeorderTestData.json")));

for(const data of dataset)
   {
test(`Client App Login ${data.productName}`, async ({ page }) => {
   //const products = page.locator(".card-body");
   const poManager=new PoManager(page);
     const loginPage = poManager.getLoginPage();
     await loginPage.goTo();
     await loginPage.validLogin(data.username,data.password);
     const dashboardPage = poManager.getDashboardPage();
     await dashboardPage.searchProductAddCart(data.productName);
     await dashboardPage.navigateToCart();

    const cartpage = poManager.getcartPage();
    await cartpage.VerifyProductIsDisplayed(data.productName);
    await cartpage.Checkout();

    const ordersreviewpage = poManager.getordersReviewPage();
    await ordersreviewpage.searchCountryAndSelect("ind","India");
    const orderId = await ordersreviewpage.SubmitAndGetOrderId();
    console.log(orderId);
   await dashboardPage.navigateToOrders();
   const ordersHistoryPage = poManager.getorderHistoryPage();
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

});

   }
customtest.only('Client App Login', async ({ page,testDataForOrder }) => 
   {
   //const products = page.locator(".card-body");
   const poManager=new PoManager(page);
     const loginPage = poManager.getLoginPage();
     await loginPage.goTo();
     await loginPage.validLogin(testDataForOrder.username,testDataForOrder.password);
     const dashboardPage = poManager.getDashboardPage();
     await dashboardPage.searchProductAddCart(testDataForOrder.productName);
     await dashboardPage.navigateToCart();

    const cartpage = poManager.getcartPage();
    await cartpage.VerifyProductIsDisplayed(testDataForOrder.productName);
    await cartpage.Checkout();
});
   