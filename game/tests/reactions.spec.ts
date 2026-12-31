import {test,expect} from '@playwright/test'
test('moon sentence stays coherent after reloading a filed receipt',async({page})=>{
 await page.goto('/')
 for(const name of ['Straight to the sandwich','Question the witness','Move on without a prank','All 10 orders','Fine one moon','STAMP VERDICT'])
  await page.getByRole('button',{name,exact:false}).click()
 await expect(page.locator('.performance blockquote')).toContainText('cheeses')
 await expect(page.getByRole('button',{name:'Hear the reaction'})).toHaveCount(0)
 await expect(page.getByText('Saved',{exact:true})).toBeVisible()
 await page.reload()
 await expect(page.locator('.performance blockquote')).toContainText('cheeses')
})
