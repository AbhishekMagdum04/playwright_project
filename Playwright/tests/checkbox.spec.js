const {test,expect} = require('@playwright/test');

test('working on checkbox',async({page}) => {
await page.goto('https://the-internet.herokuapp.com/checkboxes');

await page.pause();


await page.getByRole('checkbox').nth(1).uncheck();
await page.getByRole('checkbox').first().check();
await page.getByRole('checkbox').nth(1).check();



})