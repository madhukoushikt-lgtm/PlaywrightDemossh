const {expect}=require("@playwright/test")

class Homepage{

constructor(page)
{
    this.page=page 
    this.cartoption="//button[text()='Cart']"
    this.menu="//img[@alt='menu']"
    this.logoutoption="//button[text()='Sign out']"

}
async verifycartoption()
{

    await expect(this.page.locator(this.cartoption)).toBeVisible()
}

async logoutfromApplication()
{

    await this.page.click(this.menu)

    await this.page.click(this.logoutoption)
}

}
module.exports=Homepage; 