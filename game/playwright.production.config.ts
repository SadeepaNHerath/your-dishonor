import {defineConfig,devices} from '@playwright/test'

export default defineConfig({
 testDir:'./tests',
 testMatch:['trial.spec.ts','sequel.spec.ts','riot.spec.ts'],
 timeout:120_000,
 workers:1,
 use:{baseURL:'https://your-dishonor-ashen.vercel.app',trace:'retain-on-failure'},
 projects:[{name:'chromium-production',use:{...devices['Desktop Chrome']}}]
})
