import { test, expect } from '@playwright/test';
import { FormPage } from "../pages/test_form_page";


let driver: FormPage

test.beforeEach("Go to page", async ({page})=>{
    driver = new FormPage(page)
    await page.goto("index.html")
})



test("Should select a product", {tag: "@happy"}, async ({page})=>{
    await driver.selectCategory()
    await page.waitForTimeout(2000)
    await driver.selectProduct()
    await page.waitForTimeout(2000)
    await driver.selectVariant()
    await page.waitForTimeout(2000)
    await driver.selectResetBtn()
    await page.waitForTimeout(2000)

})

