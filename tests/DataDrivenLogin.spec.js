const{test,expect}=require("@playwright/test")
const Logindatafromfile=JSON.parse(JSON.stringify(require("../testdataLogin.json")))

test.describe("Data Drivern Login test",function()
{
    for(const data of Logindatafromfile)
    {
        test.describe(`Login with users ${data.user}`,function(){

            test('valid login for multiple users',async ({page}) => {
                await page.goto("https://freelance-learn-automation.vercel.app/login")
                await page.waitForTimeout(2000);
                await page.locator("//input[@id='email1']").fill(data.username)
                await page.waitForTimeout(2000);
                await page.locator("//input[@id='password1']").fill(data.password);
                await page.waitForTimeout(2000);
                await page.getByRole('button',{type:'submit'}).click()
                await page.waitForTimeout(4000); 

            });

        });
    }

});