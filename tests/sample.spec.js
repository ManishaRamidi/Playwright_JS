const{test,expect}=require('@playwright/test')
const { clear } = require('node:console')
test("this is first test",async function({page}) {
    expect(4).toBe(4)
    expect(true).toBeTruthy()
})
test("this is Second test",async function ({page}) {
    expect(7).toBe(8)
    expect(false).toBeFalsy()
})
test("this is third test",async function ({page}) {
    expect("Manisha Ramidi").toContain("Manisha")
})