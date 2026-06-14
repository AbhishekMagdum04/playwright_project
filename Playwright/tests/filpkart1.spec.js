import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/search?q=amazon&oq=amazon&gs_lcrp=EgZjaHJvbWUyBggAEEUYOdIBCTExNTA0ajBqMqgCALACAA&sourceid=chrome&ie=UTF-8');
  await page.getByRole('link', { name: 'Shop online at Amazon India - Great deals on Amazon Amazon.in https://www.amazon.in' }).click();
  await page.getByPlaceholder('Search Amazon.in').click();
  await page.getByPlaceholder('Search Amazon.in').fill('mo');
  await page.getByLabel('motorola edge 40 neo').click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Motorola Edge 40 5G (Eclipse Black, 8GB RAM, 256GB Storage)' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('link', { name: 'See All Buying Options' }).click();
  await page1.locator('#aod-background').first().click();
});