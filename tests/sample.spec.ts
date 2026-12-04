// Fixtures -> Built in feature available in playwright which will do the setup and tear down logic for our test. It will be used as an arguement in the function
import { test, expect } from '@playwright/test';

test('Playwright title', async ({page})=>{


  await page.goto('https://playwright.dev/')

console.log(page.title())
await expect(page).toHaveTitle(/Playwright/)

})


//promise  - pending, fulfilled, rejected

