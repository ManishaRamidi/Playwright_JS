import { test, expect } from '@playwright/test';

test('Working with multiple tabs', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    //it represent particular tab or window

    // Open the URL
    await page.goto('https://freelance-learn-automation.vercel.app/login');
    const [newPage]=await Promise.all 
    (
        [
            context.waitForEvent("page"),
            page.locator("(//a[contains(@href,'facebook')])[1]").click()

            

        ]
    )
    
await newPage.locator("(//input[@name='email'])[2]").fill("test@abc.com");
 await newPage.waitForTimeout(2000);
 await newPage.close()
 await page.locator("#email1").fill("admin@email.com")
 await page.waitForTimeout(2000);
 


})