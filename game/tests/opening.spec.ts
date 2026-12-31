import {test,expect} from '@playwright/test'
for(const width of [320,390,1280]){
 test('opening and settings at '+width,async({page})=>{
  await page.setViewportSize({width,height:900})
  await page.goto('/')
  await expect(page.getByRole('heading',{name:'Your Dishonor!'})).toBeVisible()
  await page.getByRole('button',{name:'Settings'}).click()
  await page.getByLabel('Reduce motion').check()
  await page.getByLabel('Larger text').check()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button',{name:'Settings'})).toBeFocused()
  await page.getByRole('button',{name:'Take the bench'}).click()
  await expect(page.getByRole('heading')).toBeFocused()
  for(let n=0;n<5;n++)await page.getByRole('button',{name:'Continue',exact:false}).click()
  await page.getByRole('button',{name:'Take your seat'}).click()
  await expect(page.getByRole('heading',{name:'First on the docket. A sandwich with an alibi.'})).toBeVisible()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
 })
}
test('opening can be skipped and replayed',async({page})=>{
 await page.goto('/')
 await page.getByRole('button',{name:'Take the bench'}).click()
 await page.getByRole('button',{name:'Skip opening'}).click()
 await page.getByRole('button',{name:'Replay opening'}).click()
 await expect(page.getByRole('heading',{name:'Sunday lunch with Min. Last shift before retirement.'})).toBeVisible()
})
