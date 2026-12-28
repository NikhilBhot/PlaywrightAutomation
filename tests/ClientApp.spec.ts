import{test,expect} from '@playwright/test'

test.only("Login",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const emailTextBox=page.locator("#userEmail");
    const password=page.locator("#userPassword");
    const loginButton=page.locator("#login");
    await expect(page).toHaveTitle("Let's Shop");
    await expect(page.locator(".login-title")).toHaveText("Log in");
    await emailTextBox.fill("bhotnikhil@gmail.com");
    await password.fill("Nikhil@25");
    await loginButton.click();
    await expect(page.locator("div[class='left mt-1'] h3")).toHaveText("Automation");
    //console.log(await page.locator(".card-body b").nth(0).textContent());
    await page.waitForLoadState('networkidle');
    //or
    await page.locator(".card-body b").first().waitFor();
    console.log(await page.locator(".card-body b").allTextContents());

})