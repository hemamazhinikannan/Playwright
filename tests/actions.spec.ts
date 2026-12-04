// Textbox

import {test,expect} from '@playwright/test'

test('Actions', async ({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')
//testing

// const name = page.getByPlaceholder('Enter Name')

// await expect(name).toBeVisible()
// await expect(name).toBeEnabled()

// const maxlength = await name.getAttribute('maxlength')
// expect(maxlength).toBe('15')
// await name.fill('Hemamazhini K')
// const filledvalue = await name.inputValue()
// await expect(name).toHaveValue('Hemamazhini K')

//checkbox
// const maleradio = page.getByRole('radio', {name:'Male', exact:true})
// await maleradio.check()
// await expect(maleradio).toBeChecked()

// const femaleradio = page.getByRole('radio',{name:'Female', exact:true})
// await expect(femaleradio).not.toBeChecked()

// const boolcheck = await maleradio.isChecked()
// expect(boolcheck).toBeTruthy()


const days = ['Sunday','Monday', 'Tuesday', 'Wednesday','Thursday','Friday']

// const MonCheck = page.getByLabel('Monday')
// MonCheck.check()

const checkboxes = days.map((ele)=>page.getByLabel(ele))

// for (let e of checkboxes)
// {
// await e.check()
// await expect(e).toBeChecked()
// }

const indexex = [1,3,5]

for(const i of indexex)

    await checkboxes[i].check()

})

