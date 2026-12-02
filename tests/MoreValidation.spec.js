const {test,expect}=require('@playwright/test');

test("MoreValidation", async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    //await page.pause();
   //dilog box accept or delete
   //automatically handle browser popups (dialogs).
   //page.on() listens for an event on the page.
   //'dialog' is the event that occurs when a browser dialog appears.
    page.on('dialog',dialog=>dialog.accept());
    await page.locator("#confirmbtn").click();
    //mouse hover
    await page.locator("#mousehover").hover();
    //<a> tag locator
    await page.locator('a:text("Top")').click();
    // i frames
    const framespage=page.frameLocator('div #courses-iframe');
    await framespage.locator('a:text("All Access plan"):visible').click();
    //const frametext=await framespage.locator(".text h2").textContent();
    const frametext=await framespage.getByText('13,522').textContent();
    console.log(frametext.split(" ")[0]);
    

})
//screenshots element level and page level
test("Screenshot & Visual Comparision", async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator('#displayed-text').screenshot({path: 'partialscreenshot.png'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path: 'screenshot.png'});
    await expect(page.locator("#displayed-text")).toBeHidden();


});
//Visual testing 
test.only("VisualTesting",async({page})=>{
    await page.goto("https://www.google.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
})