const {test,expect}=require("@playwright/test");

test("Valid Login", async function({page})
{
    await page.goto("https://freelance-learn-automation.vercel.app/login")

    await page.getByPlaceholder("Enter Email").type("madhukoushikt@gmail.com")
   
    await page.getByPlaceholder("Enter Password").type("koushik@123")

    await page.getByRole("button",{name:"Sign in"}).hover({force:true})

    await page.getByAltText("menu").hover()

  

})