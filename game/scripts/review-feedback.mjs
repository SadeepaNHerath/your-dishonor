import {readFile} from 'node:fs/promises'
import {createServer} from 'vite'
const files=process.argv.slice(2)
if(!files.length){console.error('Usage: npm run review:feedback -- report1.json [report2.json ...]');process.exit(1)}
const server=await createServer({server:{middlewareMode:true},appType:'custom'})
try{
 const {playtestSchema,summarizePlaytests}=await server.ssrLoadModule('/src/domain/playtest.ts')
 const reports=[]
 for(const file of files){
  const raw=await readFile(file,'utf8')
  reports.push(playtestSchema.parse(JSON.parse(raw)))
 }
 console.log(JSON.stringify({method:'Voluntary reports supplied by the reviewer. No deduplication or representativeness is established.',...summarizePlaytests(reports)},null,2))
}finally{await server.close()}
