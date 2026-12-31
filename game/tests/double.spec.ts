import {test,expect} from '@playwright/test'
test('counterclaim can be resolved separately and saved',async({page})=>{
 await page.goto('/')
 await page.getByRole('button',{name:'Straight to the sandwich'}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.evaluate(()=>new Promise<void>((resolve,reject)=>{
  const open=indexedDB.open('your-dishonor',1)
  open.onerror=()=>reject(open.error)
  open.onsuccess=()=>{
   const db=open.result
   const tx=db.transaction('saves','readwrite')
   const store=tx.objectStore('saves')
   const get=store.get('active')
   get.onsuccess=()=>{
    const save=get.result
    save.campaign.day=2;save.campaign.slot=1;save.campaign.offers=['B22']
    save.progress.caseId='B22';save.progress.phase='claim'
    store.put(save,'active')
   }
   tx.oncomplete=()=>{db.close();resolve()}
   tx.onerror=()=>reject(tx.error)
  }
 }))
 await page.reload()
 await page.getByRole('button',{name:'Question the witness'}).click()
 await page.getByRole('button',{name:'Move on without a prank'}).click()
 await expect(page.getByText(/gull says the sailor threatened/)).toBeVisible()
 await page.getByRole('button',{name:'Clear the filer'}).click()
 await page.getByRole('button',{name:'Acquit',exact:false}).click()
 await expect(page.locator('.receipt h2')).toContainText('Sailor is cleared')
 await page.getByRole('button',{name:'STAMP VERDICT'}).click()
 await expect(page.locator('.performance h1')).toContainText('Sailor is cleared')
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.reload()
 await expect(page.locator('.performance h1')).toContainText('Sailor is cleared')
})
