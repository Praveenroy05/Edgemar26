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

test("Add the product to the cart", async ()=>{
    await dp.searchProduct(productName, 1)
    await expect(dp.addToCatSuccMsg).toHaveText("Product Added To Cart")
})

test("Validate the product details on the view page", async ()=>{
   await dp.searchProduct(productName, 0)
   await expect(dp.viewPageProductName).toHaveText(productName)
})

