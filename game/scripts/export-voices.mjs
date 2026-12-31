import {createServer} from 'vite'
import {writeFileSync,mkdirSync,existsSync,statSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
const server=await createServer({server:{middlewareMode:true},appType:'custom'})
try {
 const {week}=await server.ssrLoadModule('/src/content/week.ts')
 const {scenes}=await server.ssrLoadModule('/src/content/story.ts')
 const {characterFor}=await server.ssrLoadModule('/src/domain/cast.ts')
 const {opening}=await server.ssrLoadModule('/src/content/opening.ts')
 const {prepareSpeech}=await server.ssrLoadModule('/src/domain/speech.ts')
 const {hintLines}=await server.ssrLoadModule('/src/content/speech-prompts.ts')
 const lines=opening.map(([speaker,text],i)=>({id:'opening'+i,text,speaker,kind:'opening',voice:characterFor(speaker)}))
 hintLines.forEach((text,i)=>lines.push({id:'hint'+i,text,speaker:'Min',kind:'hint',voice:'min'}))
 for(const c of week){
  for(const [part,text,name] of [['claim',c.claim,c.filer],['defence',c.defence,c.accused],['press',c.press,'Min'],...c.prankReplies.map((text,i)=>['prank'+i,text,'Min']),...Object.entries(c.reactions).map(([f,text])=>['reaction'+f,text,c.accused])]){
   lines.push({id:c.id+'_'+part,text,speaker:name,kind:part,voice:characterFor(name)})
  }
 }
 for(const [id,scene] of Object.entries(scenes))scene.forEach((line,i)=>lines.push({id:id+'_scene'+i,text:line.line,speaker:line.speaker,kind:'scene',voice:characterFor(line.speaker)}))
 for(const line of lines){
  line.speechText=prepareSpeech(line.text)
  line.speechHash=createHash('sha256').update(JSON.stringify([line.voice,line.speechText,'kokoro-v1:1.04'])).digest('hex')
 }
 const destination=process.env.VOICE_LINES_PATH??resolve('.cache/voice-lines.json')
 mkdirSync(dirname(destination),{recursive:true})
 writeFileSync(destination,JSON.stringify(lines))
 if(process.argv.includes('--cast')){
  const roles=['kit','min','nell','quill','bea']
  const csv=value=>'"'+String(value).replaceAll('"','""')+'"'
  const folder=resolve('casting')
  mkdirSync(folder,{recursive:true})
  for(const role of roles){
   const linesForRole=lines.filter(l=>l.voice===role&&['claim','defence','scene','opening','hint'].includes(l.kind))
   const rows=[['take','speaker','context','line','spoken'],...linesForRole.map(l=>[l.id,l.speaker,l.kind,l.text,l.speechText])]
   writeFileSync(resolve(folder,role+'.csv'),rows.map(row=>row.map(csv).join(',')).join('\n')+'\n')
  }
  console.log('Casting sheets written to casting')
 }
 if(process.argv.includes('--check')){
  const unspoken=lines.filter(line=>/\d/.test(line.speechText))
  if(unspoken.length)throw new Error('Unprepared numbers: '+unspoken.map(l=>l.id).join(', '))
  const manifest=JSON.parse(readFileSync('voice-manifest.json','utf8'))
  const stale=lines.filter(line=>manifest[line.id]!==line.speechHash)
  if(stale.length)throw new Error('Dialogue needs rendering: '+stale.map(l=>l.id).join(', '))
  const missing=lines.filter(({id})=>{
   const path=resolve('public/voices',id+'.mp3')
   return !existsSync(path)||statSync(path).size<1000
  })
  if(missing.length)throw new Error('Missing or empty clips: '+missing.map(l=>l.id).join(', '))
  const {recordedLines}=await server.ssrLoadModule('/src/content/recordings.ts')
  const ids=new Set(lines.map(l=>l.id))
  for(const id of recordedLines){
   const path=resolve('public/performances',id+'.mp3')
   if(!ids.has(id)||!existsSync(path)||statSync(path).size<1000)throw new Error('Invalid recorded take: '+id)
  }
  console.log('All dialogue clips and recorded takes are present')
 }
 console.log(lines.length+' lines prepared')
} finally {await server.close()}
