import {defineConfig,devices} from '@playwright/test'

export default defineConfig({
 testDir:'./tests',
 testMatch:['trial.spec.ts','sequel.spec.ts','riot.spec.ts','playtest.spec.ts'],
 outputDir:'test-results-production',
 timeout:120_000,
 workers:1,
 use:{baseURL:process.env.PLAYWRIGHT_BASE_URL??'https://your-dishonor-ashen.vercel.app',trace:'retain-on-failure'},
 projects:[
  {name:'chromium-production-desktop',use:{...devices['Desktop Chrome']}},
  {name:'chromium-production-mobile',use:{...devices['Desktop Chrome'],viewport:{width:390,height:844},isMobile:true,hasTouch:true}}
 ]
})
