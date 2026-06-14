const{test,expect} =require('@playwright/test');
 
test('Working with frames',async({page})=>{
 
    await page.goto('https://ui.vision/demo/webtest/frames/');
 
    //find total frames
    const allf =await page.frames();
    console.log('Total frames: ',allf.length);
 
    //using framename or url of the page of frame that is frame object
    const frame1= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
    //const frame1=await page,frame('name of frame if avaible') //if u want to use name
    await frame1.fill("[name='mytext1']",'Welcome');
    await page.waitForTimeout(3000);
 
    //using frame locator
    const frameinput=await page.frameLocator("frame[src='frame_1.html']").locator("[name='mytext1']");
    await frameinput.fill('Hello');
    await page.waitForTimeout(3000);
 
 
})