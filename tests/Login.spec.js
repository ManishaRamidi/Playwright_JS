const{test,expect}=require("@playwright/test")

test("valid login",async function({page}){
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page.getByRole('heading',{name:'Login'})).toBeVisible()
    await page.getByRole('textbox',{name:'Username'}).fill('admin')
 //   await page.getByRole('textbox',{name:'password'}).fill('admin123')
    await page.getByRole('textbox',{name:'password'}).fill("admin123",{delay:100})
    await page.locator("//button[@type='submit']").click()
    await expect(page).toHaveURL(/dashboard/)
    await expect(page.getByRole('heading',{name:'Dashboard'})).toBeVisible()
//    await page.getByAltText("profile picture']").click()
    await page.locator("//img[@class='oxd-userdropdown-img']").click()
    await expect(page.locator("//ul[@role='menu']")).toBeVisible()
    

    await page.getByText('Logout').click()
    await expect(page).toHaveURL(/login/)


    page.close()

})