const base=require('@playwright/test');

const {APIUtils} =require('./APIUtils.js');
const {request}= require('@playwright/test');
const loginPayload = {
    userEmail: "ramaammu@gmail.com",
    userPassword: "Ammu@2023"
};
const orderPayLoad={
    orders: [{country: "Andorra", 
              productOrderedId: "6960ea76c941646b7a8b3dd5"}]
            };
exports.customtest=base.test.extend(
    {
authenticatedPage: async({browser},use)=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
await page.getByPlaceholder("email@example.com").fill("ammu2247@gmail.com");
await page.getByPlaceholder("enter your passsword").fill("Ammu@2023");
await page.getByRole('button', {hastext:"Login"}).click();
await page.waitForLoadState('networkidle');

await use(page);
//tear down code
await context.close();

},

createOrder: async({},use)=>{
     const apiContext = await request.newContext();
     const apiUtils = new APIUtils(apiContext,loginPayload);
     const response=await apiUtils.createOrder(orderPayLoad);
     await use (response);
     await apiContext.dispose();


    },
    testDataForOrder:{
        productName:'ADIDAS ORIGINAL'
    }

});
