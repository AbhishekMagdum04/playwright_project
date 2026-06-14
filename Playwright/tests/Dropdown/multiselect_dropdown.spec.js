import { test, expect } from '@playwright/test';
 
test('test', async ({ page }) => {
  await page.goto('https://omayo.blogspot.com/');
 
  await page.selectOption('#multiselect1',['Swift','Audi']);
 
  await page.waitForTimeout(3000);
})