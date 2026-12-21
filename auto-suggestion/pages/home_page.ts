import { Page } from "@playwright/test";
import { PageSelectors } from "../locators/page_selectors";



export class HomePage {

    constructor(readonly page: Page, timeout: number = 10){}

    async typeWord(value: string = "Germany"){
        let input = this.page.getByPlaceholder(PageSelectors.INPUT)
        await input.clear()
        await input.fill(value)
    }

    private async resultSuggestionElement(){
       let element = this.page.locator(PageSelectors.SUGGESTION)
       return element
    }

    async resultSuggestionText(){
        return (await this.resultSuggestionElement()).textContent()
    }

    async clickResult(){
        (await this.resultSuggestionElement()).click()
    }

     selectedWord(){
        let element = this.page.locator(PageSelectors.SELECTED)
        return element
    }
    

}