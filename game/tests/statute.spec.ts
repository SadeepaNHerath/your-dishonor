import {test,expect} from '@playwright/test'
test('Monday law returns in Tuesday complaint',async({page})=>{
 await page.goto('/')
 for(const n of ['Take the bench','Skip opening','Call the first case'])await page.getByRole('button',{name:n}).click()
 async function file(prank:string){
  const skip=page.getByRole('button',{name:'Skip scene'});if(await skip.count())await skip.click()
  for(const n of ['Hear the defence','Examine evidence','Question the witness',prank,...(prank==='Move on without a prank'?[]:['Prepare a verdict']),'STAMP VERDICT','Continue to next hearing'])
   await page.getByRole('button',{name:n,exact:false}).click()
 }
 await file('Call an object');await file('Fine print');await file('Demonstrate')
 await page.getByRole('button',{name:/Anything that rings must testify/}).click()
 await page.locator('.folder-list button').first().click()
 await file('Move on without a prank')
 await page.getByRole('button',{name:/Which complaint comes first/}).count()
 const folder=page.locator('.folder-list button').first()
 await folder.click()
 for(const n of ['Hear the defence','Examine evidence','Question the witness','Move on without a prank'])await page.getByRole('button',{name:n}).click()
 await page.getByRole('button',{name:'Invoke law · Anything that rings must testify.'}).click()
 await expect(page.getByText(/law \+20/)).toBeVisible()
})
