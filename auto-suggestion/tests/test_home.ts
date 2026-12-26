import { HomePage } from "../pages/home_page";
import { DATA } from "../data/page_data";
import {expect, test} from "@playwright/test"


let driver : HomePage


test.beforeEach("Go to page", async ({page})=>{
    driver = new HomePage(page)
    page.goto("index.html")
})


test("Should display the searched word in the suggestion list", async ({page})=>{
    await driver.typeWord(DATA.word)
    expect(await driver.resultSuggestionText()).toBe(DATA.word)
    
})

test("Should display the selected word", async()=>{
    await driver.typeWord(DATA.word)
    await driver.clickResult()
    expect (await driver.resultSuggestionText()).toBe(DATA.word)
})