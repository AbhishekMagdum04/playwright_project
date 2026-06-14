import { test, expect } from '@playwright/test';
 
test('test', async ({ page }) => {
  await page.goto('https://omayo.blogspot.com/');
 
  //await page.pause();
 
  //select by visible text
  await page.locator('#drop1').selectOption('doc 3');
  await page.waitForTimeout(2000);
 
  //select by value
  await page.locator('#drop1').selectOption({value: 'def'});
  await page.waitForTimeout(2000);
 
  //select by index
  await page.locator('#drop1').selectOption({index: 3});
  await page.waitForTimeout(2000);
 
  //direct select without locator 
  await page.selectOption('#drop1','doc 2');
  await page.waitForTimeout(2000);
 
 
});