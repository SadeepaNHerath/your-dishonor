import {test,expect} from '@playwright/test'
import {extremeCallback} from '../src/domain/extreme-callbacks'
test('an extreme ruling reveals the case-specific callback on its receipt',async({page})=>{
 await page.goto('/')
 await page.getByRole('button',{name:'Straight to the sandwich'}).click()
 for(let slot=0;slot<3;slot++){
  if(await page.getByRole('button',{name:'Skip scene'}).count())await page.getByRole('button',{name:'Skip scene'}).click()
  await page.getByRole('button',{name:'Question the witness'}).click()
  await page.getByRole('button',{name:'Move on without a prank'}).click()
  await page.getByRole('button',{name:'STAMP VERDICT'}).click()
  await page.getByRole('button',{name:'Continue to next hearing'}).click()
  if(slot<2&&await page.locator('.folder-list button').count())await page.locator('.folder-list button').first().click()
 }
 await page.locator('.folder-list button').first().click()
 await page.locator('.folder-list button').first().click()
 const id=(await page.locator('.hearing-top span').innerText()).split(' ')[0]
 const callback=extremeCallback(id,'Jury')
 expect(callback).toBeTruthy()
 await page.getByRole('button',{name:'Question the witness'}).click()
 await page.getByRole('button',{name:'Move on without a prank'}).click()
 await page.getByRole('button',{name:'All 10 orders'}).click()
 await page.getByRole('button',{name:'Forty years of jury duty'}).click()
 await page.getByRole('button',{name:'STAMP VERDICT'}).click()
 await expect(page.locator('.performance blockquote').first()).toContainText(callback!)
})
