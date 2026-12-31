import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
const html=readFileSync('dist/index.html','utf8')
assert(html.includes('Your Dishonor!'))
assert(html.includes('type="module"'))
assert(readdirSync('dist/assets').some(n=>n.endsWith('.js')))
assert(!html.includes('Storybook'))
console.log('Standalone game output verified')
