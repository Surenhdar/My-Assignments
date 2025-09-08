import test, {chromium} from '@playwright/test'

test('Editlead',async({page})=>{

await page.goto("http://leaftaps.com/opentaps/control/main")
await page.waitForTimeout(1000)
await page.locator('#username').fill("DemoSalesManager")
await page.locator('[name=PASSWORD]').fill("crmsfa")
await page.locator('.decorativeSubmit').click()
await page.waitForTimeout(1000)
await page.locator(`text='CRM/SFA'`).click()
await page.waitForTimeout(1000)
await page.locator(`text='Leads'`).click()
await page.waitForTimeout(1000)
await page.locator(`//a[text()='Create Lead']`).click()
await page.locator('[id="createLeadForm_companyName"]').fill('CTS')
await page.locator('[id="createLeadForm_firstName"]').fill('Suren')
await page.locator('[id="createLeadForm_lastName"]').fill('Mani')
await page.locator('[name="submitButton"]').click()
await page.waitForTimeout(1000)
await page.locator(`//a[text()='Edit']`).click()
await page.locator('[id="updateLeadForm_companyName"]').fill('sss1')
await page.locator(`.smallSubmit`).first().click()
await page.waitForTimeout(1000)

})
