import {test,expect} from '@playwright/test'
test('case illustration appears on stage and at the evidence desk',async({page})=>{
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
 await expect(page.getByRole('img',{name:'A chip costume'}).first()).toBeVisible()
 await page.getByRole('button',{name:'Hear the defence'}).click()
 await page.getByText('Describe the exhibit').click()
 await expect(page.getByRole('img',{name:'A chip costume'}).last()).toBeVisible()
})
