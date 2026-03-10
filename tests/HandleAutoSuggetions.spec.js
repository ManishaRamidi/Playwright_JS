import { test, expect } from '@playwright/test';
import { log } from 'console';

test('handling auto suggestions using keyboard ', async function ({ page }) {
 
await page.goto('https://www.google.com/');
await page.waitForTimeout(2000);
await page.locator("textarea[name='q']").fill("QA Automation");
await page.waitForSelector('[data-attrid="AutocompletePrediction"]');
await page.waitForTimeout(2000);
await page.locator("li[data-attrid='AutocompletePrediction']").nth(1).click();
/*await page.press("ArrowDown");
await page.waitForTimeout(2000);
await page.press("ArrowDown"); */
await page.waitForTimeout(2000);

})

test.only('handling auto suggestions using loop ', async function ({ page }) {
 
await page.goto('https://www.google.com/');
await page.waitForTimeout(2000);
await page.locator("textarea[name='q']").fill("QA Automation");
await page.waitForSelector('[data-attrid="AutocompletePrediction"]');
const elements=await page.$$('[data-attrid="AutocompletePrediction"]');
for(let i=0; i<elements.length; i++){
    const text=await elements[i].innerText();
    if(text.includes("tools")){
        await page.waitForTimeout(2000);
        await elements[i].click();
        await page.waitForTimeout(2000);
        break;
    }

  }
})

