import {test, expect} from '@playwright/test'
import { login } from '../Utils/LoginUtils'

test("verify login test", async({page})=>{
    await page.goto("https://demoblaze.com/index.html");
    await login(page,"admin", "admin");
    expect(page.getByRole('link', {name:"Log out"})).toBeVisible();
})
