import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'


const url = "https://rahulshettyacademy.com/client"
const username = "testnHNk@gmail.com"
const password = "Testing@1234"
const incorrectPwd = "Test"

let lp : LoginPage
test.beforeEach(async ({page})=>{
    lp = new LoginPage(page)
    await lp.launchURL(url)
})

test("Valid login test", async ()=>{
    await lp.loginIntoApplication(username, password)
    await expect(lp.homePageidentifier).toBeVisible()
})

test("invalid login test", async ()=>{
    await lp.invalidLogin(username, incorrectPwd)
    await expect(lp.errorMessage).toHaveText("Incorrect email or password.")
})

