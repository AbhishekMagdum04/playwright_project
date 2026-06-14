import test, {page,except}from '@playwright/test';
test('check assertion working', async({page})=> {

await page.goto('https://Kitchen.applitools.com/');
await page.pause();

//check page url and title

await expect(page).toHaveURL('https://Kitchen.applitools.com');
await except(page).toHaveTitle(/.*Kitchen/);


//validation with screen shot. for first time we donot have screen shot of page to compare with 
//so this command will first time take the screen shot so first run it is fail
//from second execution onwards it will compare with the screen the shot taken 
await expect(page).toHaveScreenshot();


})

