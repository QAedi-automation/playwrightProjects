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

}
