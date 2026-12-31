import {test,expect} from '@playwright/test'
test('the next week audits the settlement with new testimony',async({page})=>{
 await page.goto('/')
 for(const n of ['Straight to the sandwich','Question the witness','Move on without a prank','999 years on hold','STAMP VERDICT'])
  await page.getByRole('button',{name:n,exact:false}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 async function editSave(edit:'ending'|'audit'){
  await page.evaluate(mode=>new Promise<void>((resolve,reject)=>{
   const open=indexedDB.open('your-dishonor',1)
   open.onerror=()=>reject(open.error)
   open.onsuccess=()=>{
    const db=open.result,tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves'),get=store.get('active')
    get.onsuccess=()=>{const s=get.result
     if(mode==='ending'){s.screen='ending';s.ending=1;s.answer='tear'}
     else{s.screen='hearing';s.campaign.slot=2;s.campaign.offers=['C1'];s.progress.caseId='C1';s.progress.phase='claim'}
     store.put(s,'active')
    }
    tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>reject(tx.error)
   }
  }),edit)
 }
 await editSave('ending');await page.reload()
 await page.getByRole('button',{name:'Start another week'}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await editSave('audit');await page.reload()
 await expect(page.getByRole('heading',{name:/bridge is our crossing/})).toBeVisible()
 await page.getByRole('button',{name:'Skip scene'}).click()
 await expect(page.getByText(/settlement bell billed us/)).toBeVisible()
 await expect(page.getByRole('button',{name:'Hear the claim'})).toHaveCount(0)
 await page.getByRole('button',{name:'Question the witness'}).click()
 await page.getByRole('button',{name:'Move on without a prank'}).click()
 await page.getByRole('button',{name:'STAMP VERDICT'}).click()
 await expect(page.locator('.performance')).toContainText('bell print a receipt')
})
test('the audit week reaches its own ending through all seven story hearings',async({page})=>{
 test.setTimeout(120000)
 await page.goto('/')
 for(const n of ['Straight to the sandwich','Question the witness','Move on without a prank','999 years on hold','STAMP VERDICT'])
  await page.getByRole('button',{name:n,exact:false}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.evaluate(()=>new Promise<void>((resolve,reject)=>{
  const open=indexedDB.open('your-dishonor',1)
  open.onerror=()=>reject(open.error)
  open.onsuccess=()=>{
   const db=open.result,tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves'),get=store.get('active')
   get.onsuccess=()=>{const s=get.result;s.screen='ending';s.ending=1;s.answer='honour';store.put(s,'active')}
   tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>reject(tx.error)
  }
 }))
 await page.reload()
 await page.getByRole('button',{name:'Start another week'}).click()
 const titles=['The inspection bell','The crossing account','A broker’s wet invoice','Nell’s meal invoice']
 for(let day=1;day<=7;day++){
  for(let slot=0;slot<3;slot++){
   if(await page.getByRole('heading',{name:'Which complaint comes first?'}).count())await page.locator('.folder-list button').first().click()
   const skipScene=page.getByRole('button',{name:'Skip scene'})
   const question=page.getByRole('button',{name:'Question the witness'})
   await expect.poll(async()=>await skipScene.count()+await question.count()).toBeGreaterThan(0)
   if(await skipScene.count()){
    await expect(page.locator('.hearing-top')).toContainText('Story desk')
    await skipScene.click()
    if(titles[day-1])await expect(page.locator('.exhibit-sheet h1')).toHaveText(titles[day-1])
   }
   await question.click()
   await page.getByRole('button',{name:'Move on without a prank'}).click()
   await page.getByRole('button',{name:'Walk / warning'}).click()
   await page.getByRole('button',{name:'STAMP VERDICT'}).click()
   await page.getByRole('button',{name:'Continue to next hearing'}).click()
   if(slot!==2&&await page.locator('.folder-list button').count())await page.locator('.folder-list button').first().click()
  }
  if(day<7){await expect(page.getByRole('heading',{name:'Your law takes effect.'})).toBeVisible();await page.locator('.folder-list button').first().click()}
 }
 await page.getByRole('button',{name:'Honour the law'}).click()
 await expect(page.getByRole('heading',{name:'Who pays after the audit?'})).toBeVisible()
 await page.getByRole('button',{name:/Fund the crossing from the yacht account/}).click()
 await page.getByRole('button',{name:'Stamp final order'}).click()
 await expect(page.getByRole('heading',{name:'Fund the crossing from the yacht account.'})).toBeVisible()
})
test('the third week recalls the council and opens the ballot docket',async({page})=>{
 test.setTimeout(120000)
 await page.goto('/')
 for(const n of ['Straight to the sandwich','Question the witness','Move on without a prank','999 years on hold','STAMP VERDICT'])
  await page.getByRole('button',{name:n,exact:false}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 async function editSave(mode:'ending'|'ballot'){
  await page.evaluate(mode=>new Promise<void>((resolve,reject)=>{
   const open=indexedDB.open('your-dishonor',1)
   open.onerror=()=>reject(open.error)
   open.onsuccess=()=>{
    const db=open.result,tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves'),get=store.get('active')
    get.onsuccess=()=>{const s=get.result
     if(mode==='ending'){s.screen='ending';s.ending=1;s.answer='honour'}
     else{s.screen='hearing';s.campaign.slot=2;s.campaign.offers=['C1'];s.progress.caseId='C1';s.progress.phase='claim'}
     store.put(s,'active')
    }
    tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>reject(tx.error)
   }
  }),mode)
 }
 await editSave('ending');await page.reload()
 await page.getByRole('button',{name:'Start another week'}).click()
 await page.getByRole('button',{name:/Buy the handrail/}).click()
 await expect(page.getByText(/Project funded/)).toBeVisible()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await editSave('ending');await page.reload()
 await page.getByRole('button',{name:'Start another week'}).click()
 await expect(page.getByText(/The crew installs a handrail/)).toBeVisible()
 await expect(page.getByRole('heading',{name:'A ballot on the bridge'})).toBeVisible()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await editSave('ballot');await page.reload()
 await expect(page.getByRole('heading',{name:/bridge is open/})).toBeVisible()
 await page.getByRole('button',{name:'Skip scene'}).click()
 await expect(page.getByRole('heading',{name:'The bell’s election deposit'})).toBeVisible()
 await page.getByRole('button',{name:'Question the witness'}).click()
 await page.getByRole('button',{name:'Move on without a prank'}).click()
 await page.getByRole('button',{name:'STAMP VERDICT'}).click()
 await expect(page.locator('.performance h1')).toContainText('coin twelve')
 await page.getByRole('button',{name:'Continue to next hearing'}).click()
 await page.locator('.folder-list button').first().click()
 const titles=['A plank gets a vote','The velvet ballot box','Breakfast at the ballot','The referendum on receipts','An empty mandate','The judge’s casting vote']
 for(let day=2;day<=7;day++){
  for(let slot=0;slot<3;slot++){
   if(await page.getByRole('heading',{name:'Which complaint comes first?'}).count())await page.locator('.folder-list button').first().click()
   const skipScene=page.getByRole('button',{name:'Skip scene'})
   const question=page.getByRole('button',{name:'Question the witness'})
   await expect.poll(async()=>await skipScene.count()+await question.count()).toBeGreaterThan(0)
   if(await skipScene.count()){
    await skipScene.click()
    await expect(page.locator('.exhibit-sheet h1')).toHaveText(titles[day-2])
   }
   await question.click()
   await page.getByRole('button',{name:'Move on without a prank'}).click()
   await page.getByRole('button',{name:'Walk / warning'}).click()
   await page.getByRole('button',{name:'STAMP VERDICT'}).click()
   await page.getByRole('button',{name:'Continue to next hearing'}).click()
   if(slot!==2&&await page.locator('.folder-list button').count())await page.locator('.folder-list button').first().click()
  }
  if(day<7){await expect(page.getByRole('heading',{name:'Your law takes effect.'})).toBeVisible();await page.locator('.folder-list button').first().click()}
 }
 await page.getByRole('button',{name:'Honour the law'}).click()
 await expect(page.getByRole('heading',{name:'Who pays for the ballot?'})).toBeVisible()
 await page.getByRole('button',{name:/Keep the lease under an open ballot/}).click()
 await page.getByRole('button',{name:'Stamp final order'}).click()
 await expect(page.getByRole('heading',{name:'Keep the lease under an open ballot.'})).toBeVisible()
})
