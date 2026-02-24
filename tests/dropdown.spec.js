const {test, expect} = require('@playwright/test');


test("Select Values for Dropdown",async function ({page}) {
  
 await page.goto("https://freelance-learn-automation.vercel.app/signup")
 /*
    label
    value
    index
 */   
 //1st way to verify dropdown values
 
 await page.locator("#state").selectOption({label:"Goa"})

await page.locator("#state").selectOption({value:"Himachal Pradesh"})

await page.locator("#state").selectOption({index:4})
/*
const value=await page.locator("#state").textContent()
 
console.log("All dropdown values"+value)

 await expect(value.includes("Goa")).toBeTruthy()

*/
//2nd way to verify dropdown values

let state = await page.$("#state")

let allelements = await state.$$("option")

let ddstatus=false

for(let i=0;i<allelements.length;i++){

    let element = allelements[i]

    let value = await element.textContent()

     console.log("value from dropdown using for loop "+value);

    if(value.includes("Rajasthan"))
        {
            ddstatus=true
                break;

        }
    }
        await expect(ddstatus).toBeTruthy()

        //Way to select multiple values from dropdown
        await page.locator("#hobbies").selectOption(["Playing","Swimming"])
    
        await page.waitForTimeout(3000)
})









