//import {test} from '@playwright/test'
const {test,expect,chromium} =require('@playwright/test');
const { clear } = require('node:console');

test('First Playwright Test',async()=>{
    const browser=await chromium.launch();
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://www.google.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
});

test("Browser Context Playwright Test",async({browser})=>{
    //Open A fresh Browser or new instance
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
})

test("Page Playwright Test",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
})