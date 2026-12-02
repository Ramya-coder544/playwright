const { test, expect } = require('@playwright/test');
const { PoManager } = require('../pageobjects/PoManager');
//json>>string>>javascript object
const dataset=JSON.parse(JSON.stringify(require("../Utils/placeorderTestData.json")));

test('Client App Login', async ({ page }) => {
   //const products = page.locator(".card-body");
   const poManager=new PoManager(page);
     const loginPage = poManager.getLoginPage();
     await loginPage.goTo();
     await loginPage.validLogin(dataset.username,dataset.password);
     const dashboardPage = poManager.getDashboardPage();
     await dashboardPage.searchProductAddCart(dataset.productName);
     await dashboardPage.navigateToCart();

    const cartpage = poManager.getcartPage();
    await cartpage.VerifyProductIsDisplayed(dataset.productName);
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