import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/search?q=nodejs&oq=nodejs&gs_lcrp=EgZjaHJvbWUyBggAEEUYOdIBCTEyNzA5ajBqMqgCALACAA&sourceid=chrome&ie=UTF-8');
  await page.getByRole('link', { name: 'Node.js Node.js https://nodejs.org › ...' }).click();
  await page1.goto('https://www.google.com/search?q=selenium&oq=selenium&gs_lcrp=EgZjaHJvbWUyBggAEEUYOdIBCDI1MDJqMGoxqAIAsAIA&sourceid=chrome&ie=UTF-8');
  await page1.getByRole('link', { name: 'Selenium Selenium https://www.selenium.dev' }).click();
  await page1.getByRole('link', { name: 'Read more ', exact: true }).first().click();
  await page.getByRole('link', { name: 'About' }).click();
});