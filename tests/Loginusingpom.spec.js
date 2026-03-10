const{test,expect}=require("@playwright/test")
const datafromfile=JSON.parse(JSON.stringify(require("../testdata.json")))
const LoginPage=require("../pages/loginpage")
const HomePage=require("../pages/homepage")


test("valid login",async function({page}){
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    //create object for imported class
    const loginpage = new LoginPage(page)
    await loginpage.Logintoapplication(datafromfile.eusername,datafromfile.epassword)

 //   await page.pause()
    const homepage=new HomePage(page)
    await homepage.verifyManageOption()
    await homepage.logoutfromapp()
    await page.waitForTimeout(2000)

    await loginpage.verifySignInPageTitle()
    


})