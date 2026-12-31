import {test,expect} from '@playwright/test'
test('optional identity hearing gives feedback and persists',async({page})=>{
 await page.goto('/')
 await page.getByRole('button',{name:'Straight to the sandwich'}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.evaluate(()=>new Promise<void>((resolve,reject)=>{
  const open=indexedDB.open('your-dishonor',1)
  open.onerror=()=>reject(open.error)
  open.onsuccess=()=>{
   const db=open.result,tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves'),get=store.get('active')
   get.onsuccess=()=>{const save=get.result;save.campaign.day=1;save.campaign.slot=1;save.campaign.offers=['B13'];save.progress.caseId='B13';save.progress.phase='claim';store.put(save,'active')}
   tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>reject(tx.error)
  }
 }))
 await page.reload()
 await page.getByText('Identity parade · Optional hearing').click()
 await page.getByRole('button',{name:'The person holding the bouquet'}).click()
 await expect(page.getByText(/The testimony points elsewhere/)).toBeVisible()
 await page.getByRole('button',{name:'The person with the new dental work'}).click()
 await expect(page.getByText(/The bouquet points its ribbon/)).toBeVisible()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.reload()
 await page.getByText('Identity parade · Resolved').click()
 await expect(page.getByText(/The bouquet points its ribbon/)).toBeVisible()
 await page.getByRole('button',{name:'Question the witness'}).click()
 await page.getByRole('button',{name:'Move on without a prank'}).click()
 await page.getByRole('button',{name:'STAMP VERDICT'}).click()
 await expect(page.locator('.performance')).toBeVisible()
})
