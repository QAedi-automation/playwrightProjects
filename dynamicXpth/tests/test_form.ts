import {test, expect} from "@playwright/test";
import { FormPage } from "../pages/form_pages";
import { setTimeout } from "timers/promises";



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


test.describe("Type in inputs", {tag: "@type"}, ()=>{

    test("Should type in the john's input", async ()=>{
        await driver.typeJohnInput("This is a test for john")
    })

    test("Should type in the Sarah's  input", async ()=>{
        await driver.typeSarahInput("This is a test for sarah")
    })

    test("Should type in Michel's input", async ()=>{
        await driver.typeMichealInput()
    })

    test.afterEach(async () => {
    await new Promise<void>((resolve) => {
        globalThis.setTimeout(() => resolve(), 2000);
    });
});
        
})


