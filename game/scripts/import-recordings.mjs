import {readdirSync,readFileSync,mkdirSync,writeFileSync,renameSync,existsSync} from 'node:fs'
import {resolve,extname,basename} from 'node:path'
import {spawnSync} from 'node:child_process'

const source=process.argv[2]
if(!source)throw new Error('Pass a folder of authorised takes named after their take IDs.')
const linesPath=process.env.VOICE_LINES_PATH??resolve('.cache/voice-lines.json')
if(!existsSync(linesPath))throw new Error('Run node scripts/export-voices.mjs first.')
const valid=new Set(JSON.parse(readFileSync(linesPath,'utf8')).map(line=>line.id))
const manifest=resolve('src/content/recordings.ts')
const existing=readFileSync(manifest,'utf8')
const match=existing.match(/new Set\((\[[\s\S]*?\])\)/)
if(!match)throw new Error('The recording manifest has an unexpected format.')
const recorded=new Set(JSON.parse(match[1]))
const files=readdirSync(source,{withFileTypes:true}).filter(e=>e.isFile()&&/\.(wav|mp3|m4a)$/i.test(e.name))
if(!files.length)throw new Error('No audio takes found.')
const ids=files.map(f=>basename(f.name,extname(f.name)))
if(new Set(ids).size!==ids.length||ids.some(id=>!valid.has(id)))throw new Error('Take IDs must be unique and present in the dialogue export.')
const out=resolve('public/performances')
mkdirSync(out,{recursive:true})
for(let i=0;i<files.length;i++){
 const id=ids[i]
 const temp=resolve(out,id+'.pending.mp3')
 const result=spawnSync('ffmpeg',['-loglevel','error','-y','-i',resolve(source,files[i].name),'-af','loudnorm=I=-19:TP=-2:LRA=7','-ac','1','-codec:a','libmp3lame','-b:a','64k',temp],{stdio:'inherit'})
 if(result.status!==0)throw new Error('Could not convert '+id)
 renameSync(temp,resolve(out,id+'.mp3'))
 recorded.add(id)
}
writeFileSync(manifest,'// Updated by scripts/import-recordings.mjs when supplied takes are imported.\nexport const recordedLines:ReadonlySet<string>=new Set('+JSON.stringify([...recorded].sort(),null,2)+')\n')
console.log(ids.length+' takes imported')
