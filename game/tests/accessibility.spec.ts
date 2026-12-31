import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
test('title and settings meet automated accessibility checks',async({page})=>{
 await page.goto('/')
 await expect(page.getByRole('heading',{name:'Your Dishonor!'})).toBeVisible()
 const scan=async()=>new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
 expect((await scan()).violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))).toEqual([])
 await page.getByRole('button',{name:'Settings'}).click()
 expect((await scan()).violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))).toEqual([])
 await page.getByRole('button',{name:'Back to court'}).click()
 await expect(page.getByRole('button',{name:'Settings'})).toBeFocused()
})
