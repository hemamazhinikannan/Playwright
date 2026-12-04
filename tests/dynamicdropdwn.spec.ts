import {expect,test} from '@playwright/test'

test('Dynamic dropdown', async({page})=>{

    await page.goto("https://www.flipkart.com/")
    await page.locator('.b3wTlE').click()
    await page.getByRole('textbox', {name:'Search for Products, Brands and More'}).fill('smart')
    const drpdown = page.locator('ul>li')
    //await drpdown.waitFor({state:"visible"})
    await expect(drpdown.first()).toBeVisible();
    console.log('drpdown',drpdown)
    const drpdwnoption = await drpdown.all()
    console.log('option',drpdwnoption)

    for (let i of drpdwnoption)
    {
        const text = await i.innerText()
        if(text === 'smartphone under 10000')
        {
            await i.click()
            break
        }
    }
   // await drpdown.filter({hasText:'smartphone under 10000'}).click()


})