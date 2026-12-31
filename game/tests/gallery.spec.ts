import {test,expect} from '@playwright/test'
test('the next day opens a playable gallery reel',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/')
 for(const n of ['Take the bench','Skip opening','Call the first case'])await page.getByRole('button',{name:n}).click()
 for(let slot=0;slot<3;slot++){
  if(await page.getByRole('heading',{name:'Which complaint comes first?'}).count())await page.locator('.folder-list button').first().click()
  if(await page.getByRole('button',{name:'Skip scene'}).count())await page.getByRole('button',{name:'Skip scene'}).click()
  for(const n of ['Hear the defence','Examine evidence','Question the witness','Move on without a prank','Walk / warning','STAMP VERDICT','Continue to next hearing'])
   await page.getByRole('button',{name:n,exact:false}).click()
 }
 await page.locator('.folder-list button').first().click()
 await page.getByText('Gallery reaction reel').click()
 await expect(page.getByRole('img',{name:/The gallery looks/})).toBeVisible()
 await expect(page.getByText('Scene 1 of 3')).toBeVisible()
 await page.getByRole('button',{name:'Next',exact:true}).click()
 await expect(page.getByText('Scene 2 of 3')).toBeVisible()
 await page.getByRole('button',{name:'Previous'}).click()
 await page.getByRole('button',{name:'Play reel'}).click()
 await expect(page.getByRole('button',{name:'Pause reel'})).toBeVisible()
 await page.getByRole('button',{name:'Pause reel'}).click()
 await page.getByText('Gallery reaction reel').click()
 await expect(page.getByRole('button',{name:'Play reel'})).toBeHidden()
})
