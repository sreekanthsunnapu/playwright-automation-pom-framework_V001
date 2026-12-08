import {test, expect} from '@playwright/test'

test("Session Storage Demo", async ({page})=>{
    await page.goto("https://demoblaze.com/index.html");

    //store a value in the browser
    await page.evaluate(()=>sessionStorage.setItem("QAUserRole","Tester"));

    //read the value
    const QAUserRole=await page.evaluate(()=>{return sessionStorage.getItem("QAUserRole")})
    console.log("QA User Role: ",QAUserRole);

    await page.evaluate(()=>sessionStorage.setItem("DevUserRole","Developer"));
    const DevUserRole=await page.evaluate(()=>{return sessionStorage.getItem("DevUserRole")})
    console.log("Dev User Role: ",DevUserRole)

    await page.evaluate(()=>sessionStorage.removeItem("DevUserRole"))
    const DevUserRoleAfterRemoving=await page.evaluate(()=>{return sessionStorage.getItem("DevUserRole")})
    console.log("Dev User Role: ",DevUserRoleAfterRemoving)


    await page.evaluate(()=>sessionStorage.clear());
    const roleAfterSessionClear=await page.evaluate(()=>{return sessionStorage.getItem("QAUserRole")})
    console.log("Role after Session Clear1: ", roleAfterSessionClear)

    const roleAfterSessionClear2=await page.evaluate(()=>{return sessionStorage.getItem("DevUserRole")})
    console.log("Role after Session Clear2: ",roleAfterSessionClear2)

    

})