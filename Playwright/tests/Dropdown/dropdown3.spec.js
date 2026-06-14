import {test, expect} from '@playwright/test';

test('test dropdown', async ({page}) => {

await page.goto('https://omayo.blogspot.com/');

//await page.pasue();
//print options : take in array

const arr1 = await page.$$('#drop1 Option');
for (const var1 of arr1){

    console.log(await var1.textContent());

}

//count total options in dropdown 

const countoption = await page.$$('#drop1 Option');
await expect(countoption).toHaveCount(5);


//check if any perticular value is present in the list
let status = false;
const arr2 = await page.$$('#drop1 Option');

for (const var2 of arr2){
    let value = await var2.textContent();
    if(value.includes('doc 3')){
        status = true;
        break;
    }
}
expect (status).toBeTruthy();

}
)