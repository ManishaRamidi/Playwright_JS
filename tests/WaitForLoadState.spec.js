import { test, expect } from '@playwright/test';
import { log } from 'node:console';

test('Wait for load state', async ({ page }) => {
     await page.goto('https://freelance-learn-automation.vercel.app/login');
    // wait
    await page.waitForTimeout(2000);
    await page.locator("//a[contains(@href,'signup')]").click();
    await page.waitForLoadState("networkidle");
     await page.waitForTimeout(2000);
    const count=await page.locator("//input[@type='checkbox']").count()
    console.log(count);
    expect(count).toBe(6)
    


})