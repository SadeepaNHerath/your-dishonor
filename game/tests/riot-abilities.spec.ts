import {test,expect} from '@playwright/test'
test('riot abilities support keyboard play and survive a saved interruption',async({page})=>{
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

 for(let i=0;i<3;i++){
  const cue=await page.locator('.riot-panel p[aria-live]').textContent()
  const lane=['Left','Centre','Right'].findIndex(l=>cue?.includes(l+' lane'))
  await page.keyboard.press(String(lane+1))
 }
 await expect(page.getByRole('button',{name:/Charged slam/})).toBeEnabled()
 await page.keyboard.press('s')
 await expect(page.getByText('4 hits · Combo 4')).toBeVisible()
 await page.keyboard.press('b')
 await expect(page.getByText('Bea is guarding your next missed strike.')).toBeVisible()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.reload()
 if(await page.getByRole('button',{name:'Resume riot'}).count())await page.getByRole('button',{name:'Resume riot'}).click()
 const cue=await page.locator('.riot-panel p[aria-live]').textContent()
 const lane=['Left','Centre','Right'].findIndex(l=>cue?.includes(l+' lane'))
 await page.keyboard.press(String((lane+1)%3+1))
 await expect(page.getByText('5 hits · Combo 5')).toBeVisible()
 await expect(page.getByRole('button',{name:/Summon Bea/})).toBeDisabled()
 await page.keyboard.press('c')
 await expect(page.getByText('Curtain protection: 2 misses remaining.')).toBeVisible()
 await expect(page.locator('.theatre .curtain')).toBeVisible()
 await page.keyboard.press('1')
 for(let i=6;i<10;i++){
  const cue=await page.locator('.riot-panel p[aria-live]').textContent()
  const lane=['Left','Centre','Right'].find(l=>cue?.includes(l+' lane'))!
  await page.getByRole('button',{name:new RegExp('^'+lane)}).click()
 }
 await expect(page.getByRole('heading',{name:'Order restored!'})).toBeVisible()
 await page.getByRole('button',{name:'File the riot report'}).click()
 await expect(page.getByRole('heading',{name:'Your law takes effect.'})).toBeVisible()
 await page.getByRole('button',{name:/Anything that rings must testify/}).click()
 await expect(page.getByRole('heading',{name:'Which complaint comes first?'})).toBeVisible()
})
