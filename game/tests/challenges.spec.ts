import {test,expect} from '@playwright/test'
test('filed verdict contributes to the weekly challenge ledger once',async({page})=>{
 await page.goto('/')
 for(const n of ['Straight to the sandwich','Question the witness','Move on without a prank','999 years on hold','STAMP VERDICT'])await page.getByRole('button',{name:n}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 async function ledger(){
  return page.evaluate(()=>new Promise<{id:string;tp:number}[]>((resolve,reject)=>{
   const open=indexedDB.open('your-dishonor',1)
   open.onerror=()=>reject(open.error)
   open.onsuccess=()=>{
    const db=open.result,tx=db.transaction('saves','readonly'),get=tx.objectStore('saves').get('active')
    get.onsuccess=()=>resolve(get.result.archive.challengeEntries??[])
    tx.oncomplete=()=>db.close()
   }
  }))
 }
 await expect.poll(async()=>(await ledger()).length).toBe(1)
 const before=await ledger()
 expect(before[0].tp).toBeGreaterThan(0)
 await page.reload()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 expect(await ledger()).toEqual(before)
})
