const {test,expect}=require('@playwright/test');
const LoginPage=require("../pages/loginpage")
const HomePage=require("../pages/homepage")

test("Login to Application Using POM",async({page})=>
{
    await page.goto('https://freelance-learn-automation.vercel.app/login')

    const loginpage=  new LoginPage(page)

    await loginpage.logintoApplication("madhukoushikt@gmail.com","koushik@123")

    const homepage= new HomePage(page)

    await homepage.verifycartoption()

    await homepage.logoutfromApplication()

    await loginpage.verifySignin()


 
 })
