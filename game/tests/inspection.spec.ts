import {test,expect} from '@playwright/test'

test('matching evidence unlocks a hint and survives reload',async({page})=>{
 await page.goto('/')
 for(const name of ['Take the bench','Skip opening','Call the first case','Hear the defence','Examine evidence' ])
  await page.getByRole('button',{name,exact:false}).click()
 await page.getByText('Match the evidence note').click()
 // The matching note is the one printed on the back of the sandwich exhibit.
 const correct=page.getByRole('button',{name:/A clock on the security footage reads 12:07/})
 await expect(correct).toBeVisible()
 const wrong=page.locator('.notes button').filter({hasNotText:'A clock on the security footage'}).first()
 await wrong.click()
 await expect(page.getByText(/That note does not match this exhibit/)).toBeVisible()
 const hint=page.waitForResponse(response=>response.url().includes("/voices/hint2.mp3")&&response.ok())
 await correct.click()
 await hint
 await expect(page.getByText(/Min’s note: Try/)).toBeVisible()
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.reload()
 await page.getByText('Match the evidence note').click()
 await expect(page.getByText(/Min’s note: Try/)).toBeVisible()
 await page.getByRole('button',{name:'Question the witness'}).click()
 await expect(page.getByText(/Min’s note: Try/)).toBeVisible()
})

test('gallery forecast changes with the proposed ruling',async({page})=>{
 await page.goto('/')
 for(const name of ['Straight to the sandwich','Question the witness','Move on without a prank'])
  await page.getByRole('button',{name,exact:false}).click()
 await expect(page.getByLabel('Predicted gallery heat')).toHaveJSProperty('value',35)
 await page.getByRole('button',{name:'999 years on hold'}).click()
 await page.getByRole('button',{name:'Blame the filer'}).click()
 await expect(page.getByLabel('Predicted gallery heat')).toHaveJSProperty('value',70)
 await expect(page.getByText('Bea has one hand on the seating chart.')).toBeVisible()
})
