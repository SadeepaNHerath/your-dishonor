import {test,expect} from '@playwright/test'
test('a filed verdict survives reload without a second stamp',async({page})=>{
 await page.goto('/')
 for(const name of ['Take the bench','Skip opening','Call the first case','Hear the defence','Examine evidence','Question the witness','Call an object','Prepare a verdict','999 years on hold','STAMP VERDICT'])
  await page.getByRole('button',{name,exact:false}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.reload()
 await expect(page.getByText('115 trolling points · 50 heat',{exact:true})).toBeVisible()
 await expect(page.getByRole('button',{name:'STAMP VERDICT'})).toHaveCount(0)
 const download=page.waitForEvent('download')
 await page.getByRole('button',{name:'Export record'}).click()
 expect((await download).suggestedFilename()).toBe('your-dishonor-save.json')
})
