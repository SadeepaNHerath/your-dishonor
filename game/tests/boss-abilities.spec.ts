import {test,expect} from '@playwright/test'
test('final round boss move survives reload',async({page})=>{
 await page.goto('/')
 await page.getByRole('button',{name:'Settings'}).click()
 await page.getByLabel('Untimed riots').check()
 await page.getByRole('button',{name:'Back to court'}).click()
 for(const name of ['Take the bench','Skip opening','Call the first case'])await page.getByRole('button',{name}).click()
 for(let c=0;c<3;c++){
  if(c===2)await page.getByRole('button',{name:'Skip scene'}).click()
  for(const name of ['Hear the defence','Examine evidence','Question the witness','Press the witness'])
   await page.getByRole('button',{name}).click()
  await page.getByRole('button',{name:['Call an object','Fine print','Demonstrate'][c]}).click()
  await page.getByRole('button',{name:'Prepare a verdict'}).click()
  if(c===0||c===2)await page.getByRole('button',{name:'999 years on hold'}).click()
  else await page.getByRole('button',{name:'Blame the filer'}).click()
  await page.getByRole('button',{name:'STAMP VERDICT'}).click()
  await page.getByRole('button',{name:'Continue to next hearing'}).click()
 }
 await expect(page.getByRole('heading',{name:'Protect the custard!'})).toBeVisible()
 await page.keyboard.press('r')
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.evaluate(()=>new Promise<void>((resolve,reject)=>{
  const open=indexedDB.open('your-dishonor',1)
  open.onerror=()=>reject(open.error)
  open.onsuccess=()=>{
   const db=open.result,tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves'),get=store.get('active')
   get.onsuccess=()=>{const save=get.result;save.riot.boss=3;save.riot.beat=6;save.riot.hits=4;store.put(save,'active')}
   tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>reject(tx.error)
  }
 }))
 await page.reload()
 await page.getByRole('button',{name:'Resume riot'}).click()
 await page.getByRole('button',{name:/Draw curtain/}).click()
 await expect(page.locator('.combat-message')).toContainText('A giant deli menu catches two attacks.')
 await expect(page.locator('.theatre svg')).toContainText('Giant deli menu')
 await expect(page.getByRole('button',{name:/Dismiss the procession/})).toBeEnabled()
 await page.keyboard.press('g')
 await expect(page.getByText('5 hits · Combo 1')).toBeVisible()
 await expect(page.getByRole('button',{name:/Dismiss the procession/})).toBeDisabled()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.reload()
 if(await page.getByRole('button',{name:'Resume riot'}).count())await page.getByRole('button',{name:'Resume riot'}).click()
 await expect(page.getByRole('button',{name:/Dismiss the procession/})).toBeDisabled()
})
