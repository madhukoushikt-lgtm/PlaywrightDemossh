const{test,expect}=require('@playwright/test');

test("Verify Application Title Using Keyboard",async({page})=>{

    await page.goto('https://www.google.com/')
    
    await page.locator("textarea[name='q']").type("Mukesh otwani")

    await page.locator("//li[@role='presentation']")

    await page.keyboard.press("ArrowDown")
    
    await page.keyboard.press("ArrowDown")

    await page.keyboard.press("Enter")
    
})

test("Verify Application Title Using Loop",async({page})=>{

    await page.goto('https://www.google.com/')
    
    await page.locator("textarea[name='q']").type("Mukesh otwani")

    await page.locator("//li[@role='presentation']")

   const elements= await page.$$("//li[@role='presentation']")

for(let i=0;i<elements.length;i++)
    {

   const text= await elements[i].textContent()
    if(text.includes("youtube"))
{
        await elements[i].click()
    break;
}
}

})