import {test,expect} from '@playwright/test'
for(const width of [390,1366]){
 test('sentencing reveals the cartoon in view at '+width,async({page})=>{
  await page.setViewportSize({width,height:844})
  await page.goto('/')
  for(const name of ['Straight to the sandwich','Question the witness','Move on without a prank','999 years on hold','STAMP VERDICT']){
   await page.getByRole('button',{name,exact:false}).click()
  }
  await expect(page.locator('.performance h1')).toBeFocused()
  const box=await page.locator('.theatre').boundingBox()
  expect(box).not.toBeNull()
  expect(box!.y).toBeGreaterThanOrEqual(0)
  expect(box!.y+box!.height).toBeLessThanOrEqual(844)
 })
}
