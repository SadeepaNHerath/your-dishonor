import {test,expect} from '@playwright/test'
test('a verdict exports a local silent video clip',async({page})=>{
 await page.goto('/')
 for(const name of ['Straight to the sandwich','Question the witness','Move on without a prank','999 years on hold','STAMP VERDICT'])
  await page.getByRole('button',{name,exact:false}).click()
 await page.getByText('Make a local share card').click()
 await expect(page.getByLabel('Include case spoilers')).not.toBeChecked()
 const prepare=page.getByRole('button',{name:'Save silent clip'})
 if(!await prepare.count()){
  // Some browser builds do not expose a supported canvas recording codec.
  await expect(page.getByRole('button',{name:'Save PNG'})).toBeVisible()
  await expect(page.getByRole('button',{name:'Save text'})).toBeVisible()
  return
 }
 await prepare.click()
 const link=page.getByRole('link',{name:'Download prepared clip'})
 await expect(link).toBeVisible({timeout:15000})
 const downloadPromise=page.waitForEvent('download',{timeout:15000})
 await link.click()
 const download=await downloadPromise
 expect(download.suggestedFilename()).toMatch(/your-dishonor-verdict\.(webm|mp4)$/)
 const stream=await download.createReadStream()
 let bytes=0
 for await(const chunk of stream!)bytes+=chunk.length
 expect(bytes).toBeGreaterThan(1000)
 await expect(page.getByText(/Clip prepared/)).toBeVisible()
})
