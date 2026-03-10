/*const{test,expect}=require('@playwright/test')
test.only("verify title",async function({page}){
    await page.goto('https://www.ups.com', {
    waitUntil: 'commit' // or 'commit'
  });
    await page.waitForTimeout(8000);
    const url=await page.url()
    console.log("title is"+url)
})

*/
const { title } = require('node:process');
const {test,chromium } = require('playwright/test');
test("verify title",
(async function(){
  const browser = await chromium.launch({
    headless: false,
    args: ['--disable-http2'] // Disable HTTP2
  });
  
  const page = await browser.newPage();
  
  await page.goto('https://www.ups.com');
  
  const url=await page.url()
   console.log("url is"+" "+url);
  await page.waitForTimeout(3000);

  const urltitle=await page.title()
   console.log("title is"+" "+urltitle);

     await browser.close();
  
}))