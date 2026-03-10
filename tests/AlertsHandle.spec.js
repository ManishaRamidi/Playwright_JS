import { test, expect } from '@playwright/test';
import { log } from 'console';

test('handling Alert with one button ', async function ({ page }) {
 
await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
await page.waitForTimeout(2000);
page.on('dialog', async(d)=>{
    expect(d.type()).toBe('alert');
    expect(d.message()).toBe("I am a JS Alert");
    log(d.message());
    await d.accept();

});
await page.getByRole('button', { name: 'Click for JS Alert' }).click();
})

test.only('handling Alert with Okay and Cancel buttons ', async function ({ page }) {
 
await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
await page.waitForTimeout(2000);
await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
await page.waitForTimeout(2000);
page.on('dialog', async(d)=>{
    expect(d.type()).toBe('confirm');
    expect(d.message()).toBe("I am a JS Confirm");
    log(d.message());
    //await d.accept();
    await d.dismiss();

});
await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

})

test.only('handling Alert with input field ', async function ({ page }) {
 
await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
await page.waitForTimeout(2000);
page.on('dialog', async(d)=>{
    expect(d.type()).toBe('prompt');
    expect(d.message()).toBe("I am a JS prompt");
    log(d.message());
    //await d.accept();
    //await d.dismiss();
    await d.accept("MAnish");
    await page.waitForTimeout(2000);
     

});
await page.getByRole('button', { name: 'Click for JS Prompt' }).click();

await page.waitForTimeout(2000);
await expect(page.locator("#result")).toHaveText("You entered: MAnish");
  await page.waitForTimeout(2000); 
})

