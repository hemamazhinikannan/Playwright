//CSS Selector  - Cascading Style Sheet - help us to locate web elements 
// mostly when we need to traverse through many child elements inside a class

// 2 types - 1. Absolute CSS  2. Relative CSS 

//1. Absolute will use full path to find  an element. It is rarely used or should be avoided. 


//2. Relative path - will use short cut path to find the element. it is mostly preferred

//tag with id      tag#id  or  #id 
// tag with class  tag.class    or   .class
//tag with attribute  tag[attribute='value']
//tag with both class and attribute   tag.classname[attribute='value']


import {test,expect,Locator} from '@playwright/test';

test.only('CSS locators', async ({page})=>{


await page.goto('https://demowebshop.tricentis.com/')

let searchbox:Locator= page.locator('input#small-searchterms')
await searchbox.fill('laptop')
await page.locator("input[value='Search']").click()


//syntax: when traversing into multiple images or items inside a class:
//   locator tag:first-child
//   locator tag:last-child
// locator tag:nth-child(3).  or page.locator('tag').nth(3)

})




