import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'


const url = "https://rahulshettyacademy.com/client"
const username = "testnHNk@gmail.com"
const password = "Testing@1234"
const productName = "iphone 13 pro"

let lp : LoginPage
let dp : DashboardPage
test.beforeEach(async ({page})=>{
    lp = new LoginPage(page)
    dp = new DashboardPage(page)
    await lp.launchURL(url)
    await lp.loginIntoApplication(username, password)
    await expect(lp.homePageidentifier).toBeVisible()
})

test.describe("Dashboard Page Test", async ()=>{
    test("Add the product to the cart", {tag:'@smoke'},async ()=>{
        await test.step("Search for the product", async ()=>{
            await dp.searchProduct(productName, 1)
        }) 
        await test.step("Validate the success message is displayed", async ()=>{ 
            await expect(dp.addToCatSuccMsg).toHaveText("Product Added To Cart")
        })
    })

    test("@regression Validate the product details on the view page", async ()=>{
    await dp.searchProduct(productName, 0)
    await expect(dp.viewPageProductName).toHaveText(productName)
    })
})

