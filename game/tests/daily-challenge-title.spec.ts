import {test,expect} from '@playwright/test'

test('title screen advertises the daily challenge before play begins',async({page})=>{
 await page.goto('/')
 const docket=page.getByRole('complementary',{name:'Daily challenge'})
 await expect(docket).toBeVisible()
 await expect(docket.getByText(/today[’']s challenge seal|Challenge stamped today/)).toBeVisible()
})
