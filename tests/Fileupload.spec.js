import { test, expect } from '@playwright/test';
import { log } from 'console';

test('Dropdwon handling ', async function ({ page }) {
 
    await page.goto('https://the-internet.herokuapp.com/upload');
    await page.waitForTimeout(3000);
 // await page.locator("#file-upload").setInputFiles("C:\\MyData\\learnings\\test.jpg");
    await page.locator("#file-upload").setInputFiles("./upload/test.jpg");
    await page.waitForTimeout(3000);
    await page.locator("#file-submit").click();
    await page.waitForTimeout(3000);
    expect(page.locator("//h3")).toHaveText("File Uploaded!");

})