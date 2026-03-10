const{expect}=require("@playwright/test")
class Homepage{

    constructor(page)
    {
        this.page=page
        this.manageoption="//span[normalize-space()='Manage']"
        this.menu="//img[@alt='menu']"
        this.homeoption="//div[text()='Home']"
        this.Practiceoption="//div[text()='Practise']"
        this.SignOutOption="//button[text()='Sign out']"

    }
    async verifyManageOption()
    {
        await expect(this.page.locator(this.manageoption)).toBeVisible()
    } 
    async logoutfromapp()
    {
        await this.page.click(this.menu)
        await this.page.waitForTimeout(2000);
        await this.page.click(this.SignOutOption)
    }

}

module.exports=Homepage