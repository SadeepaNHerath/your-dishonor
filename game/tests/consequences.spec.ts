import {test,expect} from '@playwright/test'
test('returning witness decisions persist through reload and cannot be changed twice',async({page})=>{
 await page.goto('/')
 for(const n of ['Take the bench','Skip opening','Call the first case'])await page.getByRole('button',{name:n}).click()
 for(let slot=0;slot<3;slot++){
  if(await page.getByRole('button',{name:'Skip scene'}).count())await page.getByRole('button',{name:'Skip scene'}).click()
  for(const n of ['Hear the defence','Examine evidence','Question the witness','Move on without a prank','Walk / warning','STAMP VERDICT','Continue to next hearing'])await page.getByRole('button',{name:n,exact:false}).click()
 }
 await page.locator('.folder-list button').first().click()
 if(await page.getByRole('heading',{name:'Which complaint comes first?'}).count())await page.locator('.folder-list button').first().click()
 await page.getByRole('button',{name:/Grant relief/}).click()
 await expect(page.locator('.return [role=status]')).toContainText('People can leave again')
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.reload()
 await expect(page.locator('.return [role=status]')).toContainText('People can leave again')
 await expect(page.getByRole('button',{name:/Enforce the order/})).toHaveCount(0)
 await page.locator('.town summary').click()
 await expect(page.locator('.town')).toContainText('People can leave again')
})
