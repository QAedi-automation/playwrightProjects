import {test, expect} from "@playwright/test";
import { FormPage } from "../pages/form_pages";



let driver : FormPage


test.beforeEach("Go to url",async ({page})=>{
    driver = new FormPage(page)
    page.goto("index.html")
})



test.describe("Verify people's card" , {
    tag: "@card",
}, async ()=>{

   test("should verify Johns card",
    async ()=>{
        await expect(driver.returnJohnElement()).toBeVisible()
     })


    test("should verify Sarah card",
     async()=>{
        await expect(driver.returnSarahElement()).toBeVisible()
})

    test("should verify Micheal card",
     async ()=>{
        await expect(driver.returnMichealElement()).toBeVisible()
}) 

})


