import {test,expect} from '@playwright/test'
test('reopened sentences require a countersign and persist',async({page})=>{
 await page.goto('/')
 for(const n of ['Straight to the sandwich','Question the witness','Move on without a prank','999 years on hold','STAMP VERDICT'])
  await page.getByRole('button',{name:n,exact:false}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.evaluate(()=>new Promise<void>((resolve,reject)=>{
  const open=indexedDB.open('your-dishonor',1)
  open.onerror=()=>reject(open.error)
  open.onsuccess=()=>{
   const db=open.result,tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves'),get=store.get('active')
   get.onsuccess=()=>{const save=get.result;save.screen='ending';save.ending=0;save.answer='tear';save.progress.receipts[0].terms.law=20;store.put(save,'active')}
   tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>reject(tx.error)
  }
 }))
 await page.reload()
 await expect(page.getByRole('heading',{name:'Citizen review desk'})).toBeVisible()
 await page.getByRole('button',{name:'Uphold the order'}).click()
 await expect(page.getByText(/The panel declines/)).toBeVisible()
 await page.getByRole('button',{name:'Grant relief'}).click()
 await expect(page.getByText('Countersigned · Relief granted')).toBeVisible()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.reload()
 await expect(page.getByText('Countersigned · Relief granted')).toBeVisible()
})
