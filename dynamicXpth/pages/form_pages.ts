import {Page} from "@playwright/test"
import { TestSelectors } from "../selectors/test_selectors"



export class FormPage{

    constructor(readonly page: Page){}

    
     returnJohnElement(){
        let element = this.page.locator(TestSelectors.JOHNSCARD)
        return element   
    }

    returnSarahElement(){
        let element = this.page.locator(TestSelectors.SARAHCARD)
        return element
    }

    returnMichealElement(){
        let element = this.page.locator(TestSelectors.MICHEALCARD)
        return element
    }

    async typeJohnInput(value: string = "Jhon"){
        let element = this.page.locator(TestSelectors.JOHNSINPUT)
        await element.fill(value)
    }

    async typeSarahInput(value: string = "Sarah"){
        let element = this.page.locator(TestSelectors.SARAHINPUT)
        await element.fill(value)
    }

    async typeMichealInput(value: string = "Michel"){
        let element = this.page.locator(TestSelectors.MICHEALINPUT)
        await element.fill(value)
    }

}
