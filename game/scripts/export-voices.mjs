import {createServer} from 'vite'
import {writeFileSync,mkdirSync,existsSync,statSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
const server=await createServer({server:{middlewareMode:true},appType:'custom'})
try {
 const {week}=await server.ssrLoadModule('/src/content/week.ts')
 const {scenes}=await server.ssrLoadModule('/src/content/story.ts')
 const {characterFor}=await server.ssrLoadModule('/src/domain/cast.ts')
 const {opening}=await server.ssrLoadModule('/src/content/opening.ts')
 const lines=opening.map(([speaker,text],i)=>({id:'opening'+i,text,voice:characterFor(speaker)}))
 for(const c of week){
  for(const [part,text,name] of [['claim',c.claim,c.filer],['defence',c.defence,c.accused],['press',c.press,'Min'],...c.prankReplies.map((text,i)=>['prank'+i,text,'Min']),...Object.entries(c.reactions).map(([f,text])=>['reaction'+f,text,c.accused])]){
   lines.push({id:c.id+'_'+part,text,voice:characterFor(name)})
  }
 }
 for(const [id,scene] of Object.entries(scenes))scene.forEach((line,i)=>lines.push({id:id+'_scene'+i,text:line.line,voice:characterFor(line.speaker)}))
 const destination=process.env.VOICE_LINES_PATH??resolve('.cache/voice-lines.json')
 mkdirSync(dirname(destination),{recursive:true})
 writeFileSync(destination,JSON.stringify(lines))
 if(process.argv.includes('--check')){
  const missing=lines.filter(({id})=>{
   const path=resolve('public/voices',id+'.mp3')
   return !existsSync(path)||statSync(path).size<1000
  })
  if(missing.length)throw new Error('Missing or empty clips: '+missing.map(l=>l.id).join(', '))
  console.log('All dialogue clips are present')
 }
 console.log(lines.length+' lines prepared')
} finally {await server.close()}
