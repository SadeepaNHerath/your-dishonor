import {spawn} from 'node:child_process'
import {setTimeout as delay} from 'node:timers/promises'
import {fileURLToPath} from 'node:url'
import {chromium} from '@playwright/test'

const host='http://127.0.0.1:4173'
const vitePath=fileURLToPath(new URL('../node_modules/vite/bin/vite.js',import.meta.url))
let server
let browser
try{
 const build=spawn(process.execPath,[vitePath,'build'],{stdio:'inherit'})
 const buildCode=await new Promise((resolve,reject)=>{build.once('error',reject);build.once('exit',resolve)})
 if(buildCode!==0)throw new Error(`Production build exited with code ${buildCode}`)
 server=spawn(process.execPath,[vitePath,'preview','--host','127.0.0.1','--port','4173','--strictPort'],{stdio:'ignore'})
 let ready=false
 for(let attempt=0;attempt<80;attempt++){
  if(server.exitCode!==null)throw new Error(`Preview server exited with code ${server.exitCode}`)
  try{const response=await fetch(host);if(response.ok){ready=true;break}}catch{}
  await delay(200)
 }
 if(!ready)throw new Error('Timed out waiting for the production preview on port 4173')
 browser=await chromium.launch()
 const runs=[]
 for(let index=0;index<3;index++){
  const context=await browser.newContext({viewport:{width:390,height:844}})
  const page=await context.newPage()
  const cdp=await context.newCDPSession(page)
  await cdp.send('Network.enable')
  await cdp.send('Network.emulateNetworkConditions',{offline:false,downloadThroughput:200*1024/8,uploadThroughput:100*1024/8,latency:150,connectionType:'cellular3g'})
  await page.addInitScript(()=>{new PerformanceObserver(list=>{window.__mobileLcp=list.getEntries().at(-1)?.startTime}).observe({type:'largest-contentful-paint',buffered:true})})
  await page.goto(host,{waitUntil:'load'})
  await page.getByRole('button',{name:'Straight to the sandwich'}).waitFor()
  await page.waitForTimeout(300)
  runs.push(await page.evaluate(()=>({
   lcp:Math.round(window.__mobileLcp??0),
   initialEncodedBytes:Math.round(performance.getEntriesByType('resource').filter(resource=>resource.name.includes('/assets/')&&/\.(js|css)(\?|$)/.test(resource.name)).reduce((total,resource)=>total+resource.encodedBodySize,0))
  })))
  await context.close()
 }
 const sorted=runs.map(run=>run.lcp).sort((a,b)=>a-b)
 console.log(JSON.stringify({viewport:'390x844',latencyMs:150,downloadKbps:200,runs,medianLcpMs:sorted[1],medianInitialEncodedBytes:runs.map(run=>run.initialEncodedBytes).sort((a,b)=>a-b)[1]},null,2))
}finally{
 await browser?.close()
 server?.kill('SIGTERM')
}
