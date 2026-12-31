import {test,expect} from '@playwright/test'
import {orders} from '../src/domain/content'
test('every order opens its own replayable cartoon performance',async({browser,baseURL})=>{
 test.setTimeout(120000)
 for(const order of orders){
  const page=await browser.newPage({reducedMotion:'reduce'})
  await page.goto(baseURL!)
  await page.getByRole('button',{name:'Straight to the sandwich'}).click()
  await page.getByRole('button',{name:'Question the witness'}).click()
  await page.getByRole('button',{name:'Move on without a prank'}).click()
  await page.getByRole('button',{name:'All 10 orders'}).click()
  const name=order.id==='Gold'?'Make Kit a sandwich witness.':order.name
  await page.getByRole('button',{name,exact:false}).click()
  await page.getByRole('button',{name:'STAMP VERDICT'}).click()
  await expect(page.locator('.theatre')).toHaveClass(new RegExp(order.id))
  await page.getByRole('button',{name:'Replay performance'}).click()
  await expect(page.getByRole('button',{name:'Continue to next hearing'})).toBeVisible()
  await page.close()
 }
})
test('fast hearings preserve the exhibit and go directly to questioning',async({page})=>{
 await page.goto('/')
 await page.getByRole('button',{name:'Straight to the sandwich'}).click()
 await expect(page.getByText('Fast hearing · Read the whole file')).toBeVisible()
 await expect(page.getByText(/At 12:07, Kit puts the sandwich back/)).toBeVisible()
 await page.getByRole('button',{name:'Question the witness'}).click()
 await expect(page.getByRole('button',{name:'Press the witness'})).toBeVisible()
})
