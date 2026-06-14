import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/search?q=filpcart&oq=filpcart&gs_lcrp=EgZjaHJvbWUyBggAEEUYOdIBCDU2NDRqMGoyqAIAsAIA&sourceid=chrome&ie=UTF-8');
  await page.getByRole('link', { name: 'Flipkart Flipkart https://www.flipkart.com' }).click();
  await page.getByRole('button', { name: '✕' }).click();
  await page.getByRole('link', { name: 'Image Image Soft Toys Upto 70% Off' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Omex 4 Feet Teddy Bear Soft Toys For Someone Special Gift-121 Cm (Cream) - 121 cm' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('button', { name: 'Add to cart' }).click();
  await page1.getByText('Remove').click();
  await page1.getByRole('button', { name: '✕' }).click();
  await page1.getByPlaceholder('Search for products, brands and more').click();
  await page1.getByRole('link', { name: 'mobiles' }).click();
  const page2Promise = page1.waitForEvent('popup');
  await page1.getByRole('link', { name: 'vivo T2x 5G (Glimmer Black, 128 GB) Add to Compare vivo T2x 5G (Glimmer Black, 128 GB) 4.4 1,29,123 Ratings & 6,836 Reviews • 4 GB RAM | 128 GB ROM • 16.71 cm (6.58 inch) Full HD+ Display • 50MP + 2MP | 8MP Front Camera • 5000 mAh Battery • Dimensity 6020 Processor • 1 Year of Device & 6 Months for Inbox Accessories ₹11,999 ₹17,999 33% off Free delivery Bank Offer' }).click();
  const page2 = await page2Promise;
  await page2.getByRole('button', { name: 'Buy Now' }).click();
  await page2.getByText('Delivery Address').click();
  await page2.getByRole('heading', { name: '2Delivery Address' }).click();
  await page2.getByRole('button', { name: 'CONTINUE' }).click();
  await page2.getByRole('textbox').click();
  await page2.getByRole('textbox').fill('9579901937');
  await page2.getByRole('button', { name: 'CONTINUE' }).click();
});