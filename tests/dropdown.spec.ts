import {test,expect} from '@playwright/test'

test('Dropdown', async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    // const country = page.getByLabel('Country:')
    // await country.selectOption('Germany')
    // await country.selectOption({label:'India'})
    // await country.selectOption({index:5})

    // await expect(country).toHaveValue('australia')

    // const colors = page.locator('#colors')
    // await colors.selectOption(['Red','Blue','Yellow'])
    // await expect(colors).toHaveValues(['red','blue','yellow'])
    
    //count of options
    const coloroptions = page.locator('#colors>option')
    const count = await coloroptions.count()
    expect(count).toBe(7)

    await expect(coloroptions).toHaveCount(7)

    //check specific option exists or not 

    const countryoptions = await page.locator("#country>option").allTextContents()
    console.log(countryoptions)

    //expect(res).toBeTruthy()
    //expect(countryoptions).toContain('India')

    const trimoptions = countryoptions.map((ele)=>ele.trim())
    console.log(trimoptions)
    const res = trimoptions.includes('India')
    expect(res).toBeTruthy()

    for(const i of trimoptions)
    {
        console.log(i)
    }

    const coloroption = await page.locator('#colors>option').allTextContents()
    const trimcolour = coloroption.map((el)=>el.trim())

    const set = new Set();
    const duplicate = [];

    for ( const i of trimcolour)
    {
        if(set.has(i))
            duplicate.push(i)
        else
            set.add(i)
        
        
    }
    console.log("Set values",set)

    console.log("Duplicate values",duplicate)

    const newarray = Array.from(set)
    console.log(newarray)




})