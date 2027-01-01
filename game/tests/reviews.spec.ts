import {test,expect} from '@playwright/test'
test('ending feedback can include optional aggregate run counts and review them before sharing',async({page})=>{
 const requests:string[]=[]
 page.on('request',request=>requests.push(request.url()))
 await page.goto('/')
 expect(requests.some(url=>/EndingDesk[^/]*\.js/.test(url))).toBe(false)
 for(const n of ['Straight to the sandwich','Question the witness','Move on without a prank','999 years on hold','STAMP VERDICT'])
  await page.getByRole('button',{name:n,exact:false}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.evaluate(()=>new Promise<void>((resolve,reject)=>{
  const open=indexedDB.open('your-dishonor',1)
  open.onerror=()=>reject(open.error)
  open.onsuccess=()=>{
   const db=open.result,tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves'),get=store.get('active')
   get.onsuccess=()=>{const save=get.result;save.screen='ending';save.ending=0;delete save.answer;store.put(save,'active')}
   tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>reject(tx.error)
  }
 }))
 await page.reload()
 await expect(page.getByText('Give playtest feedback')).toBeVisible()
 expect(requests.some(url=>/EndingDesk[^/]*\.js/.test(url))).toBe(true)
 await page.getByText('Give playtest feedback').click()
 await page.getByLabel('Enjoyment').selectOption('9')
 await page.getByLabel('Clarity').selectOption('8')
 await page.getByLabel('Would you play another week?').selectOption('yes')
 await page.getByLabel('Device').selectOption('phone')
 await page.getByLabel(/Include aggregate stats/).check()
 await page.getByRole('button',{name:'Prepare feedback'}).click()
 await expect(page.locator('.feedback pre')).toContainText('Hearings completed: 1')
 await expect(page.locator('.feedback pre')).toContainText('Order families used: 1')
 await expect(page.getByRole('link',{name:'Review on GitHub'})).toBeVisible()
 await page.getByRole('button',{name:'Edit feedback'}).click()
 await page.getByLabel(/Include aggregate stats/).uncheck()
 await page.getByRole('button',{name:'Prepare feedback'}).click()
 await expect(page.locator('.feedback pre')).not.toContainText('run summary')
})

test('ending desk code preloads before the final day ends',async({page})=>{
 const requests:string[]=[]
 page.on('request',request=>requests.push(request.url()))
 await page.goto('/')
 for(const n of ['Straight to the sandwich','Question the witness','Move on without a prank','999 years on hold','STAMP VERDICT'])
  await page.getByRole('button',{name:n,exact:false}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 expect(requests.some(url=>/EndingDesk[^/]*\.js/.test(url))).toBe(false)
 await page.evaluate(()=>new Promise<void>((resolve,reject)=>{
  const open=indexedDB.open('your-dishonor',1)
  open.onerror=()=>reject(open.error)
  open.onsuccess=()=>{
   const db=open.result,tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves'),get=store.get('active')
   get.onsuccess=()=>{const save=get.result;save.screen='hearing';save.campaign.day=6;save.campaign.slot=0;save.campaign.offers=['A61'];save.progress.caseId='A61';save.progress.phase='claim';save.progress.pressed=false;delete save.ending;store.put(save,'active')}
   tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>reject(tx.error)
  }
 }))
 await page.reload()
 await expect.poll(()=>requests.some(url=>/EndingDesk[^/]*\.js/.test(url))).toBe(true)
 await expect(page.getByRole('button',{name:'Question the witness'})).toBeVisible()
})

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
