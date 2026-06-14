import{test, except} from '@playwright/test';

test ('dropdown test' ,async({page})=> {

    await page.goto('https://the-internet.herokuapp.com/dropdown');

    await page.pause();
    await page.locator('[id="dropdown"]').selectOption('2');
    await page.locator('#dropdown').selectOption('1');

});