import{test,expect} from '@playwright/test'
test("Page Playwright Test",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    //css or xpath
    await page.locator("#username").fill("rahulshettyacademy1");
    await page.locator("[name='password']").fill("Learning@830$3mK2");
    await page.locator("input.btn").click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.");
    await expect(page.locator("[style*='block']")).toBeVisible();
})