import { test, expect } from '@playwright/test';

test('Handle multiple frames in Oracle Java docs', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // Open the URL
    await page.goto('https://docs.oracle.com/javase/8/docs/api/');
    // Wait for the page to load completely
    //await page.waitForLoadState('networkidle');
     await page.waitForTimeout(1000);

    // Get all frames
    const frames = page.frames();
    console.log(`Total frames: ${frames.length}`);


    // Click "java.awt" from first frame
/*    const firstFrame = frames[1]; // Index 1 is usually the first content frame
    await firstFrame.click('a:has-text("java.awt")');
    await page.waitForTimeout(1000); */
    const iframe1 = page.frameLocator('frame[name="packageListFrame"]');
    await iframe1.locator("//a[text()='java.awt']").click();
    await page.waitForTimeout(1000);
    //await page.pause();

    // Go back did not work with any of below trials 
  /*await page.goBack({ timeout: 5000 }); 
    await page.waitForTimeout(1000);
     try {
        await page.goBack({ timeout: 5000 });
    } catch (error) {
        console.log('goBack timed out, continuing anyway...');
    } */

    //insted of Go back doing reload
    await page.reload();

    await page.waitForTimeout(3000);

    // Click "AbstractBorder" from second frame
    const iframe2 = page.frameLocator('frame[name="packageFrame"]'); // Second frame
    await iframe2.locator('//a[text()="AbstractBorder"]').click();
    await page.waitForTimeout(1000);

    // Go back
    //await page.goBack();
    await page.reload();
    await page.waitForTimeout(1000);

    // Click "javax.xml.ws" from third frame
    /*const thirdFrame = frames[3]; // Third frame
    await thirdFrame.click('a:has-text("javax.xml.ws")');   */
    const iframe3 = page.frameLocator('frame[name="classFrame"]');
    await iframe3.locator("//a[text()='javax.xml.ws']").click();
    await page.waitForTimeout(1000);
    await page.locator('//table[@class=\'typeSummary\']').first().isVisible();

    await context.close();
    
});
