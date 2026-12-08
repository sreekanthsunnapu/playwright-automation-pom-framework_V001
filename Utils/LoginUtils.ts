import {Page} from '@playwright/test'

export async function login(page:Page,username:string, password:string):Promise<void>{
    await page.locator("#loginusername").fill(username);
    await page.locator("#loginpassword").fill(password);
    await page.getByRole('button',{name:"Log in"}).click();
}