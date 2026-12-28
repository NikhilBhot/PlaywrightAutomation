import{test,expect} from '@playwright/test'

test.only("Static DropDown UI-Control",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("select.form-control").selectOption("Teacher");
    await expect(page.locator("select.form-control")).toHaveValue("teach");
    await expect(page.locator("select.form-control").locator("option:checked")).toHaveText("Teacher");
   
    await page.locator(".radiotextsty").first().check();
    await expect(page.locator(".radiotextsty").first()).toBeChecked();
}) 