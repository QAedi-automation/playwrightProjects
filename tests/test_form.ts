import {test, expect} from "@playwright/test";
import { FormPage } from "../pages/form_pages";




test("should verify that element exits on the page",
    async ({page})=>{
        const driver = new FormPage(page)
        page.goto("index.html")
        await expect(driver.returnElement()).toBeVisible()
     })