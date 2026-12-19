import { Page } from "@playwright/test";
import {FormSelectors} from "../selectors/test_formselectors"
import {PRODUCT_CONFIGURATION} from "../data/form_data"




export class FormPage {

    constructor (readonly page: Page){}


    async selectCategory(){
        await this.page.locator(FormSelectors.CATEGORY).selectOption({label: PRODUCT_CONFIGURATION.category})
    }

    async selectProduct(){
        await this.page.locator(FormSelectors.PRODUCT).selectOption({label: PRODUCT_CONFIGURATION.product})
    }

    async selectVariant(){
        await this.page.locator(FormSelectors.VARIANT).selectOption({label: PRODUCT_CONFIGURATION.variant})
    }

    async selectResetBtn(){
        await this.page.locator(FormSelectors.RESET_BTN).click()
    }
}