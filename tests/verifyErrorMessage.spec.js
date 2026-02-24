const {test, expect} = require('@playwright/test');

test("Verify error message", async function ({page})
{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByPlaceholder('Username').type('Admin')
    
    await page.getByPlaceholder('Password').type('admin789')

    await page.locator('//button[normalize-space()="Login"]').click()

     const errormessage =await page.locator('//p[contains(@class,"oxd-text oxd-text--p oxd-alert-content-text")]').textContent()

     console.log("Error message is: " + errormessage)

     expect(errormessage.includes("Invalid")).toBeTruthy()

     expect(errormessage==="Invalid credentials").toBeTruthy()
    
})

