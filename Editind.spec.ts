import test,{chromium} from '@playwright/test'

test('Editindividuals', async({page})=>{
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
//await page.locator(`input[placeholder='Search apps or items...']`).fill('sss')
//await page.waitForTimeout(1000)
await page.locator('[title="Last Modified Date"]').click()
await page.waitForTimeout(1000)
await page.locator('//span[text()="sss"]').click()
await page.waitForTimeout(1000)
//await page.locator('data-col-key-value="Name-lstOutputLookup-1"').click()
//div[@class="slds-truncate"]/span , (//div[@class="slds-truncate"])[1]
//data-col-key-value="Name-lstOutputLookup-1"
await page.locator(`//div[@title='Edit']`).click()
await page.waitForTimeout(1000)
await page.locator(`//a[text()='--None--']`).first().click()
await page.waitForTimeout(1000)
await page.click('//a[text()="Mr."]')
await page.locator(`input[placeholder='First Name']`).fill('Mani')
await page.waitForTimeout(1000)
await page.locator(`//span[text()='Save']`).click()
await page.waitForTimeout(1000)
    

})