// It will consists of the locators and methods related to login page ONLY

import { Locator, Page } from "@playwright/test";


export class DashboardPage{

    page: Page
    products: Locator
    addToCatSuccMsg: Locator
    viewPageProductName: Locator
    viewPageProductPrice: Locator

    constructor(page: Page){
        this.page = page
        this.products = this.page.locator("div.card-body")
        this.addToCatSuccMsg = this.page.locator("#toast-container")
        this.viewPageProductName = this.page.locator("div.rtl-text h2")
        this.viewPageProductPrice = this.page.locator("div.rtl-text h3")
    }

    async searchProduct(productName:string, index:number){
        await this.products.last().waitFor()
        // count() - Returns the total number of elements matching on the web page
        const countOfProducts = await this.products.count()

        for(let i =0; i< countOfProducts; i++){
            const productText = await this.products.nth(i).locator("b").textContent()
            if(productText === productName){
                await this.products.nth(i).locator("button").nth(index).click()
                break;
            }
        }
    }


    //   async searchAndViewProductDetails(productName:string){
    //     await this.products.last().waitFor()
    //     const countOfProducts = await this.products.count()

    //     for(let i =0; i< countOfProducts; i++){
    //         const productText = await this.products.nth(i).locator("b").textContent()
    //         if(productText === productName){
    //             await this.products.nth(i).locator("button").nth().click()
    //             break;
    //         }
    //     }
    // }









}