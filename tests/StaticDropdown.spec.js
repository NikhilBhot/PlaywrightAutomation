import{test,expect} from '@playwright/test'

test.only("Static DropDown UI-Control",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("select.form-control").selectOption("Teacher");
    //await page.waitForTimeout(3000);
    await expect(page.locator("select.form-control")).toHaveValue("teach");
    await expect(page.locator("select.form-control").locator("option:checked")).toHaveText("Teacher");
   
    //Radio Button
    await page.locator(".radiotextsty").last().check();
    await page.locator("#okayBtn").click();
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    const checkOrNot=await page.locator(".radiotextsty").last().isChecked();
    expect(checkOrNot).toBeTruthy();

    //CheckBox
    await page.locator("#terms").check();
    await page.waitForTimeout(3000);
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    await expect(page.locator("#terms")).not.toBeChecked();
}) 

