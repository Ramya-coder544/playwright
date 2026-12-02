const { test,expect } = require("@playwright/test");



test('API Request', async ({ page }) =>{
//Login and reach order page
await page.goto("https://rahulshettyacademy.com/client");
await page.getByPlaceholder("email@example.com").fill("ammu2247@gmail.com");
await page.getByPlaceholder("enter your passsword").fill("Ammu@2023");
await page.getByRole('button', {hastext:"Login"}).click();
//await page.waitForLoadState('networkidle');
await page.locator(".card-body b").first().waitFor();
await page.locator("button[routerLink*='myorders']").click();
//Moking the request with route.continue()

await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    route=>route.continue({url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6'}));
    await page.locator("button:has-text('View')").click();
   //Assertions
  await expect(page.getByText("You are not authorize to view this order")).toBeVisible();
});