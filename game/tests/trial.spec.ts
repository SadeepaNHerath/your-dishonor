import {test,expect} from '@playwright/test'
test('a full week reaches the trial with the chosen law',async({page})=>{
 test.setTimeout(120000)
 await page.goto('/')
 for(const n of ['Take the bench','Skip opening','Call the first case'])await page.getByRole('button',{name:n}).click()
 for(let day=1;day<=7;day++){
  for(let slot=0;slot<3;slot++){
   if(await page.getByRole('heading',{name:'Which complaint comes first?'}).count())await page.locator('.folder-list button').first().click()
   if(await page.getByRole('button',{name:'Skip scene'}).count())await page.getByRole('button',{name:'Skip scene'}).click()
   for(const n of ['Hear the defence','Examine evidence','Question the witness','Move on without a prank','Walk / warning','STAMP VERDICT'])
    await page.getByRole('button',{name:n,exact:false}).click()
   await page.getByRole('button',{name:'Continue to next hearing'}).click()
   if(await page.locator('.folder-list button').count()&&slot!==2)await page.locator('.folder-list button').first().click()
  }
  if(day<7){await expect(page.getByRole('heading',{name:'Your law takes effect.'})).toBeVisible();await page.locator('.folder-list button').first().click()}
 }
 await expect(page.getByRole('heading',{name:'The law comes back.'})).toBeVisible()
 await page.getByRole('button',{name:'Honour the law'}).click()
 await expect(page.getByRole('heading',{name:'Who pays for noon?'})).toBeVisible()
 await page.getByRole('button',{name:/Take the debt yourself/}).click()
 await page.getByRole('button',{name:'Stamp final order'}).click()
 await expect(page.getByText(/We moved breakfast/)).toBeVisible()
 const postcard=await page.locator('.postcard').boundingBox()
 const desk=await page.locator('.desk').boundingBox()
 expect(postcard!.width).toBeGreaterThan(desk!.width*.8)
 await expect(page.getByText(/21\/63 cases/)).toBeVisible()
 await expect(page.getByRole('region',{name:'Filed highlight'})).toContainText('TP')
 await page.getByText('Gallery reaction reel').click()
 await page.getByLabel('Choose a day').selectOption('1')
 await expect(page.getByText('Scene 1 of 3')).toBeVisible()
 await page.getByLabel('Choose a day').selectOption('7')
 await page.getByRole('button',{name:'Start another week'}).click()
 await expect(page.getByRole('heading',{name:'Which complaint comes first?'})).toBeVisible()
 const viewport=await page.evaluate(()=>innerWidth)
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(viewport)
})
