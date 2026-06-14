const {test,expect,chromium} = require('@playwright/test');
 
test('working on windows/pages',async()=>{
 
    //create browser instant for chromium
    const browser=await chromium.launch();
    //create new context 
    const context = await browser.newContext();
    //create new page
    const myPage1= await context.newPage();
    const myPage2= await context.newPage();
    //count pages you created in context
    const mypages= context.pages();
    console.log('no. of pages or windows I created: ',mypages.length);
 
    //first page open application url
    await myPage1.goto('https://www.google.com/');
    await expect(myPage1).toHaveTitle('Google');
 
    //second page open another url
    await myPage2.goto('https://playwright.dev/docs/pages');
    await expect(myPage2).toHaveTitle('Pages | Playwright');
 
})