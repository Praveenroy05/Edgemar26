// Hooks - A special type of method which performs a setup and tear down process.

// 1. test.beforeAll() - It will be executed before running any of the test cases. - db connect, initialization of a report, log file

// 2. test.beforeEach() - It will run before running each and every test. - Common steps of all the test cases (Pre-condition)

// 3. test() - Test case

// 4. test.afterEach() - It will run after running each and every test.

// 5. test.afterAll() - It will be executed after execution of all the test cases. - close the db connection, close the report, log file.


import {test, expect} from '@playwright/test'

test.beforeAll(async ()=>{
    console.log("Before ALL");
})

test.beforeEach(async ()=>{
    console.log("Before Each");

})

test.afterAll(async ()=>{
    console.log("After ALL");
})

test.afterEach(async ()=>{
    console.log("After Each");

})


test("Title1", async ()=>{
    console.log("Test1");
})

test("Title2", async ()=>{
    console.log("Test2");
})

test("Title3", async ()=>{
    console.log("Test3");
})