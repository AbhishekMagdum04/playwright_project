import test, {page,expect}from '@playwright/test';
 
test('check assertion working',async ({page}) =>{
 
    await page.goto('https://kitchen.applitools.com/');
    await page.pause();
 
    //element present that is only single element present with this
    await expect(page.locator('text=The Kitchen')).toHaveCount(1);
 
    if (await page.$('text=The Kitchen')){
 
        await page.locator('text=The Kitchen').click();
    }
 
    // check visibility
    await expect(page.locator('text=The Kitchen')).toBeVisible();
    await expect.soft(page.locator('text=The Kitchen')).toBeHidden();
 
    //check enability
    await expect(page.locator('text=The Kitchen')).toBeEnabled();
    await expect.soft(page.locator('text=The Kitchen')).toBeDisabled();
 
    //check text
    await expect(page.locator('text=The Kitchen')).toHaveText('The Kitchen');
    await expect(page.locator('text=The Kitchen')).not.toHaveText('The Kitchen');
 
    //check attribute
    await expect(page.locator('text=The Kitchen')).toHaveAttribute('class', 'chakra-heading css-dpmy2a');
    //using regular expression
    await expect(page.locator('text=The Kitchen')).toHaveAttribute('class', /.*css-dpmy2a/);
    //direct check class attribute
    await expect(page.locator('text=The Kitchen')).toHaveClass('chakra-heading css-dpmy2a');
})