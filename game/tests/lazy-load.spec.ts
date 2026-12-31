import {test,expect} from '@playwright/test'

test('hearing UI loads when the player chooses a game',async({page})=>{
 const requests:string[]=[]
 const errors:string[]=[]
 page.on('request',request=>requests.push(request.url()))
 page.on('pageerror',error=>errors.push(error.message))
 await page.goto('/')
 await expect(page.getByRole('button',{name:'Straight to the sandwich'})).toBeVisible()
 expect(requests.some(url=>/week-[^/]*\.js/.test(url))).toBe(false)
 expect(requests.some(url=>/HearingPanel[^/]*\.js/.test(url))).toBe(false)
 expect(requests.some(url=>/StageControls[^/]*\.js/.test(url))).toBe(false)
 await page.getByRole('button',{name:'Straight to the sandwich'}).click()
 await expect(page.getByRole('button',{name:'Question the witness'})).toBeVisible()
 await expect.poll(()=>requests.some(url=>/week-[^/]*\.js/.test(url))).toBe(true)
 expect(requests.some(url=>/HearingPanel[^/]*\.js/.test(url))).toBe(true)
 expect(requests.some(url=>/StageControls[^/]*\.js/.test(url))).toBe(true)
 expect(errors).toEqual([])
})

test('the first hearing becomes playable while the rest of the docket loads',async({page})=>{
 let releaseWeek!:()=>void
 let weekRequested=false
 const holdWeek=new Promise<void>(resolve=>releaseWeek=resolve)
 await page.route(/week-[^/]*\.js/,async route=>{weekRequested=true;await holdWeek;await route.continue()})
 try{
  await page.goto('/')
  await page.getByRole('button',{name:'Straight to the sandwich'}).click()
  await expect(page.getByRole('button',{name:'Question the witness'})).toBeVisible()
  expect(weekRequested).toBe(true)
  await page.getByRole('button',{name:'Question the witness'}).click()
  await page.getByRole('button',{name:'Call an object'}).click()
  await page.getByRole('button',{name:'Prepare a verdict'}).click()
  await expect(page.getByRole('button',{name:'999 years on hold'})).toBeVisible()
  await page.getByRole('button',{name:'999 years on hold'}).click()
  await page.getByRole('button',{name:'STAMP VERDICT'}).click()
  await expect(page.getByRole('heading',{name:/Kit Lift receives 999 years on hold/})).toBeVisible()
 }finally{releaseWeek()}
})
