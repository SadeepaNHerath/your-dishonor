import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const browser=await chromium.launch()
try {
for(const width of [1280,390,320,1050]){
 const page=await browser.newPage({viewport:{width,height:900}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(new URL('../../index.html',import.meta.url).href)
 if(width===1280||width===390)await page.screenshot({path:'/tmp/cover'+width+'.png'})
 for(const id of ['cover','story','play','tech','review','bench','docket']){
   await page.locator('nav [href="#'+id+'"]').click()
   await page.waitForSelector('#'+id+':visible',{timeout:1500})
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,id+width)
 }
 assert.equal(await page.locator('details:visible').count(),63)
 await page.selectOption('#day','1')
 await page.selectOption('#desk','A')
 assert.equal(await page.locator('details:visible').count(),4)
 await page.fill('#search','kit lift')
 assert.equal(await page.locator('details:visible').count(),1)
 await page.locator('summary:visible').first().click()
 assert((await page.locator('details[open]').textContent()).includes('12:07'))
 await page.click('nav [href="#bench"]')
 assert.equal(await page.textContent('#result'),'380 TP · 80 heat · 0 riots')
 await page.click('#riot')
 assert.equal(await page.textContent('#result'),'345 TP · 25 heat · 1 riot')
 await page.click('#reset')
 await page.locator('.controls select').first().selectOption('Warning')
 assert.notEqual(await page.textContent('#result'),'380 TP · 80 heat · 0 riots')
 if(width===390)await page.screenshot({path:'/tmp/bench.png',fullPage:true})
 assert.deepEqual(errors,[])
 console.log(width,'passed')
 await page.close()
}
}finally{await browser.close()}
