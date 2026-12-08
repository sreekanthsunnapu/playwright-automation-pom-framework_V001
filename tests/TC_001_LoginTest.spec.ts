import {test,expect} from '@playwright/test'
import {LoginPage} from '../Pages/LoginPage'

test("Verify Login",async({page})=>{
    const loginPage=new LoginPage(page);

    const usernameFromEnv=process.env.TEST_USERNAME;
    const passwordFromENV=process.env.TEST_PASSWORD;
    
    if(!usernameFromEnv || !passwordFromENV){
        throw new Error("Username or Password is missing in .env file");
    }

    console.log("username loaded: ", !!process.env.TEST_USERNAME);
    console.log("password loaded: ", !!process.env.TEST_PASSWORD);
    
    await loginPage.navigate();
    await loginPage.login(usernameFromEnv,passwordFromENV);
    await loginPage.verifyLoginSuccess();
})