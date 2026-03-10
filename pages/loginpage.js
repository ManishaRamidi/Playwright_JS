const{expect}=require("@playwright/test")
const datafromfile=JSON.parse(JSON.stringify(require("../testdata.json")))

class LoginPage
{
    constructor(page)
    {
        this.page=page
        this.signintitle="//h2[normalize-space()='Sign In']"
        this.username="#email1"
        this.password="//input[@id='password1']"
        this.SignInbutton="//button[text()='Sign in']"
    }

    //method to work with above locators
    async verifySignInPageTitle()
    {
        await expect(this.page.locator(this.signintitle)).toBeVisible()
    } 
    async Logintoapplication(userName,PassWord)
    {
        await this.page.fill(this.username,userName)
        await this.page.waitForTimeout(2000);
        await this.page.fill(this.password,PassWord)
        await this.page.click(this.SignInbutton)

        await this.page.waitForTimeout(4000);
    }
}
module.exports=LoginPage