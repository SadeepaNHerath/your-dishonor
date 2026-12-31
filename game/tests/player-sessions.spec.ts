import {test,expect,type Page} from '@playwright/test'

async function firstVerdict(page:Page){
 await page.goto('/')
 for(const name of ['Straight to the sandwich','Question the witness','Call an object','Prepare a verdict','999 years on hold','STAMP VERDICT'])
  await page.getByRole('button',{name,exact:false}).click()
}

test('Player 1 hears the opening and can replay a voice',async({page,browserName})=>{
 await page.addInitScript(()=>{
  const played:string[]=[]
  Object.assign(window,{played})
  const original=HTMLMediaElement.prototype.play
  HTMLMediaElement.prototype.play=function(){
   const result=original.call(this)
   result.then(()=>played.push(this.currentSrc||this.src)).catch(()=>{})
   return result
  }
 })
 await page.goto('/')
 await page.getByRole('button',{name:'Take the bench'}).click()
 await expect(page.getByRole('heading',{name:'Sunday lunch with Min. Last shift before retirement.'})).toBeVisible()
 if(browserName==='chromium'){
  await expect.poll(()=>page.evaluate(()=>(window as unknown as {played:string[]}).played.some(s=>s.includes('opening0.mp3')))).toBe(true)
  await expect.poll(()=>page.evaluate(()=>(window as unknown as {played:string[]}).played.some(s=>s.includes('/music/court.mp3')))).toBe(true)
 }
 await page.getByRole('button',{name:'Skip opening'}).click()
 await page.getByRole('button',{name:'Call the first case'}).click()
 await page.getByRole('button',{name:'Hear it again'}).click()
 await expect(page.getByRole('heading',{name:'I marked the thief with mustard.'})).toBeVisible()
})

test('Player 2 explores both sides of the exhibit',async({page})=>{
 await page.goto('/')
 for(const name of ['Take the bench','Skip opening','Call the first case','Hear the defence','Examine evidence'])
  await page.getByRole('button',{name}).click()
 await page.getByRole('button',{name:'Turn the exhibit over'}).click()
 await expect(page.getByText('Notes on the back')).toBeVisible()
 await page.getByRole('button',{name:'Turn to the front'}).click()
 await expect(page.getByText('Filed evidence',{exact:true})).toBeVisible()
 await page.getByRole('button',{name:'Question the witness'}).click()
 await expect(page.getByRole('button',{name:'Press the witness'})).toBeVisible()
})

test('Player 3 plays with the gavel and replays the performance',async({page})=>{
 await firstVerdict(page)
 await page.getByText('Try the court contraption').click()
 for(let i=0;i<3;i++){
  await page.getByRole('button',{name:'Swing',exact:true}).click()
  await expect(page.getByRole('status').filter({hasText:(i+1)+' hits'})).toBeVisible()
  await page.waitForTimeout(450)
 }
 await expect(page.getByText('Your call is important to the phone',{exact:true})).toBeVisible()
 await page.getByRole('button',{name:'Reset',exact:true}).click()
 await expect(page.getByText(/The gavel is ready/)).toBeVisible()
 await page.getByRole('button',{name:'Replay performance'}).click()
 await expect(page.getByRole('button',{name:'Continue to next hearing'})).toBeVisible()
})

test('Player 4 uses a small screen and reduced motion',async({page})=>{
 await page.setViewportSize({width:320,height:800})
 await page.emulateMedia({reducedMotion:'reduce'})
 await firstVerdict(page)
 await page.getByText('Try the court contraption').click()
 await page.getByRole('button',{name:'Swing',exact:true}).click()
 await expect(page.getByRole('status').filter({hasText:'1 hits'})).toBeVisible()
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320)
})

test('Player 5 mutes sound and continues the docket',async({page})=>{
 await page.goto('/')
 await page.getByRole('button',{name:'Take the bench'}).click()
 await page.getByRole('button',{name:'Settings'}).click()
 await page.getByLabel('Court music').uncheck()
 await page.getByLabel('Character voices').uncheck()
 await page.getByRole('button',{name:'Back to court'}).click()
 await page.getByRole('button',{name:'Skip opening'}).click()
 await page.getByRole('button',{name:'Call the first case'}).click()
 await page.getByRole('button',{name:'Hear it again'}).click()
 await expect(page.getByRole('button',{name:'Hear the defence'})).toBeVisible()
 await page.getByRole('button',{name:'Settings'}).click()
 await expect(page.getByLabel('Court music')).not.toBeChecked()
 await expect(page.getByLabel('Character voices')).not.toBeChecked()
})
