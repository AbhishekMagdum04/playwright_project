const {test,expect,chromium} = require('@playwright/test');
 
test('working on windows/pages',async()=>{
 
    //create browser instant for chromium
    const browser=await chromium.launch();
    //create new context 
    const context = await browser.newContext();
    //create new page
    const myPage1= await context.newPage();
    //first page open application url
    await myPage1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(myPage1).toHaveTitle('OrangeHRM');
 
    //promis is it will return or trigger event with empty tab
    const pagePromis = context.waitForEvent('page');
    //now click on link which will open new tab
    await myPage1.locator('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[3]/div[2]/p[2]/a').click();
 
    const myNewpage = await pagePromis;
    await expect(myNewpage).toHaveTitle('OrangeHRM HR Software | OrangeHRM');
 
    await myPage1.waitForTimeout(3000);
    await myNewpage.waitForTimeout(3000);
    await browser.close();
 
 
})
