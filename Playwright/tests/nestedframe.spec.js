const{test,expect} =require('@playwright/test');
 
test('Working with frames',async({page})=>{
 
    await page.goto('https://ui.vision/demo/webtest/frames/');
 
    //use frame object to get frame3
 
    const frame3= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'});
    await frame3.locator("[name='mytext3']").fill('frame3');
    await page.waitForTimeout(3000);
 
    //nested frame
    const countchild = await frame3.childFrames();
    console.log('Total childframes: ',countchild.length);
    await countchild[0].locator("//*[@id='i5']/div[3]/div").check();
 
    await page.waitForTimeout(4000);
})