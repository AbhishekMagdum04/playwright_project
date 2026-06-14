const {test,expect} = require('@playwright/test');

test('this is my first test',async({page})=> {
   
    await page.goto('https://www.google.com/');

    await expect(page).toHaveTitle('Google');


})