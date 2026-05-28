import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'
import path from 'path'
import { ExcelUtils } from '../utils/ExcelUtils'

const filePath = path.join(__dirname, '../testdata/excel.xlsx')
const sheetName = "Login"

let datas;
try{
  datas = ExcelUtils.getExcelData(filePath, sheetName)
}
catch(e){
  console.log(e)
}
// console.log(datas);


let lp : LoginPage
let dp : DashboardPage
test.beforeEach(async ({page})=>{
    lp = new LoginPage(page)
    dp = new DashboardPage(page)
})

for(let data of datas){
    test(`Add the product to the cart for ${data.productName}`, async ()=>{
        await lp.launchURL(data.url)
        await lp.loginIntoApplication(data.username, data.password)
        await expect(lp.homePageidentifier).toBeVisible()
        await dp.searchProduct(data.productName, 1)
        await expect(dp.addToCatSuccMsg).toHaveText(data.cartSuccessMsg)
    })
}


// console.log(datas);
/*
const datas1 = 
[
  {
    url: 'https://rahulshettyacademy.com/client',
    username: 'testnHNk@gmail.com',
    password: 'Testing@1234',
    productName: 'iphone 13 pro'
  },
  {
    url: 'https://rahulshettyacademy.com/client',
    username: 'testnHNk@gmail.com',
    password: 'Testing@1234',
    productName: 'ADIDAS ORIGINAL'
  },
  {
    url: 'https://rahulshettyacademy.com/client',
    username: 'testnHNk@gmail.com',
    password: 'Testing@1234',
    productName: 'ZARA COAT 3'
  }
]

// console.log(datas[0].productName);
// console.log(datas[1].productName);
// console.log(datas[2].productName);

for(let product of datas1){
    console.log("for-loop", product.productName);
}

*/


// annotations
// tag
// Allure report generation