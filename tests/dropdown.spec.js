import { test, expect } from '@playwright/test';
import { log } from 'console';

test('Dropdwon handling ', async function ({ page }) {
    await page.goto('https://freelance-learn-automation.vercel.app/signup');
    await page.locator('#state').selectOption({ label: 'Telangana' })
    // lable is visible text.
    await page.waitForTimeout(2000);
    await page.locator('#state').selectOption({value:'Maharashtra'})
    await page.waitForTimeout(2000);
    await page.locator('#state').selectOption({index:3})
    await page.waitForTimeout(2000);
    const values=await page.locator('option').allTextContents();
    console.log("the number of states in dropdown are: ", values.length);
    console.log("All values in dropdown are: ", values);
    await expect(values.includes('Karnataka')).toBeTruthy();
    await expect(values.includes('Manisha')).toBeFalsy();
    //using for loop

    let allValues=await page.$('#state')
    let allOptions=await allValues.$$('option')

    for(let i=0; i<allOptions.length; i++){
        let optionText=await allOptions[i].textContent();
        if(optionText==='Telangana'||optionText==='Maharashtra'){
            console.log(optionText + " is present in dropdown");
            //break; // to stop loop after finding first match
        }
    }
    await page.locator("#hobbies").selectOption(['Reading','Dancing'])

    await page.waitForTimeout(2000);

})