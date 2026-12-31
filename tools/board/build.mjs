import {writeFileSync} from 'node:fs'
import {marked} from 'marked'
import {read,cards,orders} from './model.mjs'
const load=f=>read('tools/board/'+f)
const docs = {story:'01-story',play:'03-play',tech:'04-engineering',review:'05-review'}
const html = load('template.html').replace('/*STYLE*/',load('style.css'))
 .replace('<!--ILLUSTRATION-->',load('witness.svg'))
 .replace('<!--DOCS-->',Object.entries(docs).map(([id,name])=>{
   const md = read('plan/'+name+'.md')
   const html = marked.parse(md).replaceAll('<table>','<div tabindex="0" class="scroll"><table>').replaceAll('</table>','</table></div>')
   return '<article class="sheet" id="'+id+'" hidden>'+html+'</article>'
 }).join('\n'))
 .replace('/*SCRIPT*/',()=> 'const cards='+JSON.stringify(cards)+', orders='+JSON.stringify(orders)+';\n'+load('scoring.mjs').replaceAll('export ','')+'\n'+load('ui.js'))
writeFileSync('index.html',html)
