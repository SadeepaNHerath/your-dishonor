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
 expect(requests.some(url=>/week-[^/]*\.js/.test(url))).toBe(true)
 expect(requests.some(url=>/HearingPanel[^/]*\.js/.test(url))).toBe(true)
 expect(requests.some(url=>/StageControls[^/]*\.js/.test(url))).toBe(true)
 expect(errors).toEqual([])
})
