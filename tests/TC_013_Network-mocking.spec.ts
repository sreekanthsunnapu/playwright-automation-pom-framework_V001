import {test, expect} from '@playwright/test'
import { mock } from 'node:test';

test("Mock Product API Response", async ({page})=>{
    //1.Intercept the API Request
    await page.route("**/api/v1/fruitss", async (route)=>{

        //2. Prepare our mock response
        const mockData=[
            {id:1, name: 'Apple'},
            {id:2, name: 'Banana'},
            {id:3, name: 'Orange'}
        ];
        //3.return the mock response instead of calling the real API - complete the intercepted request
        await route.fulfill({
            status:200,
            contentType: 'application/json',
            body: JSON.stringify(mockData)
        });
    });
    
    //4.open the application after registering the route
    await page.goto('https://playwright.dev/api-mocking')
    
    //5. verify the UI displays the mocked data
    await expect(page.getByText("Apple")).toBeVisible();
    await page.waitForTimeout(5000)
})