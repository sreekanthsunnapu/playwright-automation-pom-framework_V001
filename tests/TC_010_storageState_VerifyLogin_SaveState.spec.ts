import {test, expect} from '@playwright/test'

test("Verify Login and Save State", async({page})=>{
    await page.goto("https://demoblaze.com/index.html")

    await page.getByRole("link",{name:"Log in"}).click();
    await page.locator("#loginusername").fill("admin");
    await page.locator("#loginpassword").fill("admin");
    await page.getByRole('button',{name:"Log in"}).click();


    await expect(page.getByRole('link',{name:"Log out"})).toBeVisible();
    await expect(page.locator("#nameofuser")).toContainText("Welcome");

    await page.context().storageState({path:'auth.json'});
})