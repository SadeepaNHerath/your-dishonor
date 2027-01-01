import {test,expect} from '@playwright/test'
test('a hot Monday triggers a playable riot and resets heat',async({page})=>{
 const requests:string[]=[]
 page.on('request',request=>requests.push(request.url()))
 await page.goto('/')
 expect(requests.some(url=>/RiotPanel[^/]*\.js/.test(url))).toBe(false)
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
 expect(requests.some(url=>/RiotPanel[^/]*\.js/.test(url))).toBe(true)
 for(let i=0;i<10;i++){
  const cue=await page.locator('.riot-panel p[aria-live]').textContent()
  const lane=['Left','Centre','Right'].find(l=>cue?.includes(l+' lane'))!
  await page.getByRole('button',{name:new RegExp('^'+lane)}).click()
 }
 await expect(page.getByRole('heading',{name:'Order restored!'})).toBeVisible()
 await page.getByRole('button',{name:'File the riot report'}).click()
 await expect(page.getByRole('heading',{name:'Your law takes effect.'})).toBeVisible()
 await page.getByRole('button',{name:/Anything that rings must testify/}).click()
 await expect(page.getByRole('heading',{name:'Which complaint comes first?'})).toBeVisible()
 const viewport=await page.evaluate(()=>innerWidth)
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(viewport)
})
