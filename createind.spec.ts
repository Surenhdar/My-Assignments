import test,{chromium} from '@playwright/test'

test('createind',async({page})=>{
await page.goto("https://login.salesforce.com/?locale=in")
await page.waitForTimeout(1000)
await page.locator('#username').fill("ravindran.ramdas@testleaf.com")
await page.locator('[name=pw]').fill("RaviTestleaf#1432")
await page.locator('#Login').click()
await page.waitForTimeout(1000)
await page.locator('.slds-r5').click()
await page.waitForTimeout(1000)
await page.locator("//button[@aria-label='View All Applications']").click()
await page.waitForTimeout(1000)
await page.getByPlaceholder('Search apps or items...').click()
await page.waitForTimeout(1000)
await page.getByText("Individuals").click()
await page.waitForTimeout(1000)
await page.locator('//div[@title="New"]').click()
await page.waitForTimeout(1000)
//await page.getByPlaceholder("Last Name").click()
await page.locator(`input[placeholder='Last Name']`).fill('Surendhar')
await page.waitForTimeout(1000)
await page.locator('//button[@title="Save"]').click()
await page.waitForTimeout(1000)


})