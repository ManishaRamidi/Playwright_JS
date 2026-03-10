import { test, expect } from '@playwright/test';
import { log } from 'console';

test('Dropdwon handling ', async function ({ page }) {

    await page.goto('https://freelance-learn-automation.vercel.app/login');
    await page.getByPlaceholder('Enter email').fill('admin@email.com');
    await page.getByPlaceholder('Enter password').fill('admin@123');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await page.waitForTimeout(4000);
    await page.locator("//span[text()='Manage']").hover();
    await page.waitForTimeout(4000);
    await page.locator("//a[normalize-space()='Manage Courses']").click();
    await page.waitForTimeout(4000);
})