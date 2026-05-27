import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import data from '../testdata/logindata.json'
// console.log(data);

// let data1 = 
// {
//   url: 'https://rahulshettyacademy.com/client',
//   username: 'testnHNk@gmail.com',
//   password: 'Testing@1234',
//   incorrectPassword: 'Test'
// }

// console.log(data1.username);

let lp : LoginPage
test.beforeEach(async ({page})=>{
    lp = new LoginPage(page)
    await lp.launchURL(data.url)
})

test("Valid login test", async ()=>{
    await lp.loginIntoApplication(data.username, data.password)
    await expect(lp.homePageidentifier).toBeVisible()
})

test("invalid login test", async ()=>{
    await lp.invalidLogin(data.username, data.incorrectPassword)
    await expect(lp.errorMessage).toHaveText("Incorrect email or password.")
})

