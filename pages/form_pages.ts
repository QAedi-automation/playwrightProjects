import {Page} from "@playwright/test"
import { TestSelectors } from "../selectors/test_selectors"



export class FormPage{

    constructor(readonly page: Page){}

    
     returnElement(){
        let element = this.page.locator(TestSelectors.JOHNSCARD)
        return element   
    }
}
