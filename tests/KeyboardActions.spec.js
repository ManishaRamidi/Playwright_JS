import { test, expect } from '@playwright/test';
import { log } from 'console';

test('Dropdwon handling ', async function ({ page }) {
 
await page.goto('https://www.google.com/');
await page.waitForTimeout(2000);
await page.locator("textarea[name='q']").fill("Automation Testing Courses");
await page.waitForTimeout(2000);
//await page.keyboard.press('Enter');
//await page.waitForTimeout(2000);
await page.keyboard.press('Control+A');
await page.waitForTimeout(2000);
await page.keyboard.press('Control+C');
await page.waitForTimeout(2000);
await page.keyboard.press('Backspace');
await page.waitForTimeout(2000);
//await page.keyboard.press('Control+V');
await page.locator("textarea[name='q']").focus();
await page.keyboard.type('Todays news');
await page.waitForTimeout(2000);
await page.keyboard.press('ArrowLeft')
await page.keyboard.down('Shift');
//for loop to select news word
for(let i=0; i<'news'.length; i++){
    await page.keyboard.press('ArrowLeft');
}
await page.keyboard.up('Shift');
await page.waitForTimeout(2000);
await page.keyboard.press('Backspace');
await page.waitForTimeout(2000);

})
