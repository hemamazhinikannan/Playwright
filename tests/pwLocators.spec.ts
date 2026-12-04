//Locators

/* Built in locators
CSS locators
xpath */

import {test,expect, Locator} from '@playwright/test';

test('Playwright locators', async ({page})=>{


// await page.goto('https://demowebshop.tricentis.com/')

// //page.getByAltText - used to locate image element by alt attribute

// let logo:Locator = page.getByAltText('Tricentis Demo Web Shop')
// await expect(logo).toBeVisible();

// //page.getByText - used to locate any element by the text it contains

// let heading:Locator = page.getByText('Welcome to our store')
// await expect(heading).toBeVisible();

// // page.getByRole - used to locate teh elements by its role. eg: link, button  - It is the most preferred locator in playwright

//  await page.getByRole('link',{name:'Register'}).click()

// //page.getByLabel - used to locate element 

// page.getByLabel('First name:').fill('Hema')

// page.getByPlaceholder - Inputs may have a placeholder attribute to hint to the user what value should be entered. 
// You can locate such an input using page.getByPlaceholder()
// await page.goto('https://testautomationpractice.blogspot.com/')
// await page.getByPlaceholder('Enter Name').fill('Hema')


//page.getByTitle

// await expect(page.getByTitle('Automation Testing Practice')).toBeVisible()




page.goto('https://www.sreenidhirajakrishnan.com/practice#section-5')
await page.getByTestId('check-b').click()

})
