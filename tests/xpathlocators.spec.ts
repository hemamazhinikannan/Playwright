
//XPath --- XML Path language

// Absolute xpath -- takes full path from root to target element
// Relative xpath -- takes only the target element 
//syntax:  //tag[@attributename='value']. or *[@attributename='value']


import {test, expect} from '@playwright/test'

test.only('XPATH Locator', async ({page})=>{

await page.goto('https://demowebshop.tricentis.com/')

await page.locator("//input[@id='small-searchterms']").fill('Hema')
// await page.locator("//input[starts-with(@id,'small-searchterms')]").fill('Hema')
//await page.locator("//input[contains(@id,'small-searchterms')]").fill('Hema')
//to select based on index: //table[@id='customer']/tbody/tr[7]


//XPath Axes - defines relationship between the current node and other nodes present in the DOM
//syntax:  //tagname[@attribute='value']/xpathaxes::tagname or *


//self - we will never use it
//parent. ---     to get the immediate parent of a particular tag
//child  --  to get the child of a particular tags
//anchestor
//descendent
//following
//preceding
//following-sibling 
//preceding-sibling


})
