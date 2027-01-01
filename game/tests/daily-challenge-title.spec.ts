import {test,expect} from '@playwright/test'

test('title screen advertises the daily challenge before play begins',async({page})=>{
 await page.goto('/')
 const chip=page.getByLabel('Daily challenge')
 await expect(chip).toBeVisible()
 await expect(chip).toContainText(/Daily ·/)
 const firstAction=await page.getByRole('button',{name:'Take the bench'}).boundingBox()
 expect(firstAction).not.toBeNull()
 expect(firstAction!.y+firstAction!.height).toBeLessThan(await page.evaluate(()=>innerHeight))
})
