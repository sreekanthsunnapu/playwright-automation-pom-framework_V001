import {test, expect} from '@playwright/test'

test.use({storageState:'auth.json'})

test("Verify AddToCart with Saved Login State",async ({page})=>{

    await page.goto('https://demoblaze.com/index.html');

    await expect(page.getByRole('link',{name:"Log out"})).toBeVisible();;
    console.log("Great! You're Logged in with a saved state")

    const productsList=await page.locator("#tbodyid h4 a").all();
    const searchProduct='Sony vaio i7'

    for(let product of productsList){
        const itemName=await product.innerText();
        console.log("Product on the Link: ",itemName)
        if(itemName===searchProduct){
            console.log("Prodcut you're searching is Matching, adding to cart")
            await product.click();
            break;
        }
    }
    await expect(page.getByRole("link", {name:"Add to cart"})).toBeVisible();

    page.on('dialog', async dialog=>{
        console.log(dialog.message());
        await dialog.accept();
    })
    await page.getByRole("link",{name:"Add to Cart"}).click();
})