import{test,expect} from '@playwright/test'
test("Page Playwright Test",async({page})=>{
    const username=page.locator("#username");
    const password=page.locator("[name='password']");
    const signInButton=page.locator("input.btn");
    const productTitle= page.locator(".card-body a");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    //css or xpath
    await page.locator("#username").fill("rahulshettyacademy1");
    await page.locator("[name='password']").fill("Learning@830$3mK2");
    await page.locator("input.btn").click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.");
    await expect(page.locator("[style*='block']")).toBeVisible();
    await username.fill("");
    await username.fill("rahulshettyacademy");
    await signInButton.click();

    console.log(await page.locator(".card-body a").nth(0).textContent());
    console.log(await productTitle.first().textContent());
    console.log(await productTitle.last().textContent());
    console.log("___________________________");
    const allTitle=await productTitle.allTextContents();
    console.log(allTitle);
})

