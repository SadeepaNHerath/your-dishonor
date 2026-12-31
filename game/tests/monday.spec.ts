import {test,expect} from '@playwright/test'
test('Monday includes the soup complaint and mandatory bell clue',async({page})=>{
 await page.goto('/')
 for(const name of ['Take the bench','Skip opening','Call the first case'])await page.getByRole('button',{name}).click()
 for(const name of ['Hear the defence','Examine evidence','Question the witness','Call an object','Prepare a verdict','STAMP VERDICT','Continue to next hearing'])
  await page.getByRole('button',{name,exact:false}).click()
 await expect(page.getByText('B11 · Serving soup that is too loud')).toBeVisible()
 for(const name of ['Hear the defence','Examine evidence','Question the witness','Fine print','Prepare a verdict','STAMP VERDICT','Continue to next hearing'])
  await page.getByRole('button',{name,exact:false}).click()
 await expect(page.getByText('C1 · Failure to ring at noon')).toBeVisible()
 await page.getByRole('button',{name:'Hear the defence'}).click()
 await page.getByRole('button',{name:'Examine evidence'}).click()
 await expect(page.getByText(/ONE HOUR, COLLECTED/)).toBeVisible()
})
