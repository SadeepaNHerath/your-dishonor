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
test('importing an older portable revision saves over the current slot',async({page})=>{
 await page.goto('/')
 for(const name of ['Take the bench','Skip opening','Call the first case','Hear the defence'])
  await page.getByRole('button',{name,exact:false}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 const downloadPromise=page.waitForEvent('download')
 await page.getByRole('button',{name:'Export record'}).click()
 const download=await downloadPromise
 const stream=await download.createReadStream()
 const chunks:Buffer[]=[]
 for await(const chunk of stream)chunks.push(Buffer.from(chunk))
 const save=JSON.parse(Buffer.concat(chunks).toString())
 save.revision=0
 await page.getByRole('button',{name:'Examine evidence'}).click()
 await page.getByRole('button',{name:'Settings'}).click()
 await page.locator('input[type=file]').setInputFiles({name:'record.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(save))})
 await expect(page.getByRole('button',{name:'Examine evidence'})).toBeVisible()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.reload()
 await expect(page.getByRole('button',{name:'Examine evidence'})).toBeVisible()
})
