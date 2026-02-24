const { test, expect } = require('@playwright/test')

test('Working with multiple windows',async({browser})=>{

const context = await browser.newContext()

const page = await context.newPage()

await page.goto('https://freelance-learn-automation.vercel.app/login')

const [newpage] = await Promise.all
(
    [
     context.waitForEvent('page'),

     page.locator("(//a[contains(@href,facebook)])[7]").click()
    ]
)

await newpage.waitForTimeout(5000)

await newpage.locator("(//input[@name='email'])[2]").fill("test@gmail.com")

await newpage.waitForTimeout(3000)

await newpage.close()

await page.locator("#email1").fill("admin@gmail.com")

await page.waitForTimeout(3000)
})
