const{test,expect}=require("@playwright/test")

test("verify error",async function({page}){
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    console.log(page.viewportSize().width)
    console.log(page.viewportSize().height)
    await page.waitForTimeout(3000)
    await page.setViewportSize({width:1280,height:800})
    await page.waitForTimeout(3000)

 /*   const viewport = page.viewportSize();
    console.log('Width:', viewport.width);
    console.log('Height:', viewport.height); */
    await expect(page.getByRole('heading',{name:'Login'})).toBeVisible()
    await page.getByRole('textbox',{name:'Username'}).fill('admin')
    await page.getByRole('textbox',{name:'password'}).fill('admin12')
    await page.locator("//button[@type='submit']").click()
    await page.locator("//i[contains(@class,'oxd-alert-content-icon')]").isVisible()
    await expect(page.locator("//p[contains(@class,'alert-content-text')]")).toBeVisible()
    const error=page.locator("//p[contains(@class,'alert-content-text')]")
    const geterror=await error.textContent()
    console.log(geterror);
 //   await expect(geterror.toContainText("Invalid credentials"))
    await expect(geterror).toContain("Invalid")
    await expect(geterror==="Invalid credentials").toBeTruthy()
    

})