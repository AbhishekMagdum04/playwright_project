import { test, expect } from '@playwright/test';
 
test('test', async ({ page }) => {
  await page.goto('https://omayo.blogspot.com/');
 
  
//scroll down
  await page.evaluate(() =>{
    window.scrollBy(0,900);
 
})
 
//work on table
 
const table = await page.locator('#table1')
await page.waitForTimeout(2000);
 
//total number of rows and col
const columns = await table.locator('thead tr th'); //return all col
console.log('Number of col: ', await columns.count());
const rows = await table.locator('tbody tr'); //return all rows
console.log('Number of rows: ', await rows.count());
 
//add assertion
expect(await columns.count()).toBe(3);
expect(await rows.count()).toBe(4);
 
 
})