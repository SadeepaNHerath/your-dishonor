import {test,expect} from '@playwright/test'
test('unlocked decorations and secret verdict persist',async({page})=>{
 await page.goto('/')
 await page.getByRole('button',{name:'Straight to the sandwich'}).click()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.evaluate(()=>new Promise<void>((resolve,reject)=>{
  const open=indexedDB.open('your-dishonor',1)
  open.onerror=()=>reject(open.error)
  open.onsuccess=()=>{
   const db=open.result,tx=db.transaction('saves','readwrite'),store=tx.objectStore('saves'),get=store.get('active')
   get.onsuccess=()=>{
    const save=get.result
    save.archive={seen:{A11:1,A12:1,A13:1,A14:1,B11:1,B12:1},postcards:[],best:1000,weeks:1,riots:1}
    save.screen='folders'
    store.put(save,'active')
   }
   tx.oncomplete=()=>{db.close();resolve()}
   tx.onerror=()=>reject(tx.error)
  }
 }))
 await page.reload()
 await page.getByText('Judge’s cabinet',{exact:false}).click()
 await page.getByRole('button',{name:/Royal lunch banner/}).click()
 await expect(page.locator('.court .decoration')).toContainText('ROYAL LUNCH')
 await page.getByText('Secret hearing · The cat v. the alphabet').click()
 await page.getByRole('button',{name:'Appoint a translator'}).click()
 await expect(page.getByText(/Every letter is now pronounced meow/)).toBeVisible()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.reload()
 await expect(page.locator('.court .decoration')).toContainText('ROYAL LUNCH')
 await page.getByText('Judge’s cabinet',{exact:false}).click()
 await page.getByText('Secret hearing · The cat v. the alphabet').click()
 await expect(page.getByText(/Every letter is now pronounced meow/)).toBeVisible()
})
