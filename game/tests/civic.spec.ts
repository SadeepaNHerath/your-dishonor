import {test,expect} from '@playwright/test'
test('a new week opens the council and preserves its decision',async({page})=>{
 await page.goto('/')
 for(const n of ['Straight to the sandwich','Question the witness','Move on without a prank','999 years on hold','STAMP VERDICT'])
  await page.getByRole('button',{name:n,exact:false}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.evaluate(()=>new Promise<void>((resolve,reject)=>{
  const open=indexedDB.open('your-dishonor',1)
  open.onerror=()=>reject(open.error)
  open.onsuccess=()=>{
   const db=open.result,tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves'),get=store.get('active')
   get.onsuccess=()=>{const save=get.result;save.screen='ending';save.ending=0;save.answer='tear';store.put(save,'active')}
   tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>reject(tx.error)
  }
 }))
 await page.reload()
 await page.getByRole('button',{name:'Start another week'}).click()
 const council=page.getByRole('complementary',{name:'Civic council'})
 await expect(council.getByRole('heading',{name:'Ferry inspection'})).toBeVisible()
 const councilBox=await council.boundingBox()
 const docketBox=await page.getByRole('heading',{name:'Which complaint comes first?'}).boundingBox()
 expect(councilBox!.y+councilBox!.height).toBeLessThanOrEqual(docketBox!.y)
 await page.setViewportSize({width:390,height:844})
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390)
 await council.getByRole('button',{name:/Build the ramp/}).click()
 await expect(council.getByText('Public fund · 5 tokens')).toBeVisible()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.reload()
 await expect(council.getByText('Filed · Project funded')).toBeVisible()
 await expect(council.getByText('Public fund · 5 tokens')).toBeVisible()
})
