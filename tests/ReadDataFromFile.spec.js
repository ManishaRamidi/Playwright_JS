const{test,expect}=require("@playwright/test")
const datafromfile=JSON.parse(JSON.stringify(require("../testdata.json")))

test("valid login",async function({page}){
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.waitForTimeout(2000);
 /*   await page.locator("//input[@id='email1']").fill(datafromfile.eusername);
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='password1']").fill(datafromfile.epassword);
    await page.waitForTimeout(2000);
    await page.getByRole('button',{type:'submit'}).click()
    await page.waitForTimeout(4000);  */
    await page.locator("//a[contains(@href,'signup')]").click();
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2000);
    await page.locator("//input[@name='name']").fill(datafromfile.name);
    await page.locator("//input[@name='email']").fill(datafromfile.email);
    await page.locator("//input[@name='password']").fill(datafromfile.password);
 //   await page.locator("//input[@value='69a5a02a733429e267363545']").check()
    await page.locator(`//label[text()='${datafromfile.interests.find(i => i === 'AWS')}']`).check()
 //   await page.locator("//input[@value='Female']").click();
    await page.locator(`//input[@value='${datafromfile.Gender[1]}']`).click();
    await page.locator('#state').selectOption({ label: 'Telangana' })  
    await page.locator("#hobbies").selectOption(['Reading','Dancing'])
    page.pause();
//    await page.locator("//option[@value='Playing']").click();
    await page.waitForTimeout(3000);
    await page.getByRole('button',{name:'Sign up'}).click()
    await page.waitForTimeout(6000);


})