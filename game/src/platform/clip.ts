import type {Verdict} from '../domain/verdict'
import {shareText} from '../domain/share'

function clipMime(){
 if(typeof MediaRecorder==='undefined'||typeof HTMLCanvasElement==='undefined'||!HTMLCanvasElement.prototype.captureStream)return undefined
 return ['video/webm;codecs=vp8','video/webm','video/mp4'].find(type=>MediaRecorder.isTypeSupported(type))
}
export function canExportClip(){return Boolean(clipMime())}

export async function makeVerdictClip(verdict:Verdict,spoilers:boolean):Promise<{blob:Blob;extension:string}>{
 const mime=clipMime()
 if(!mime)throw new Error('Video export is unavailable in this browser.')
 const canvas=document.createElement('canvas')
 canvas.width=960;canvas.height=540
 const ctx=canvas.getContext('2d')
 if(!ctx)throw new Error('Canvas export is unavailable.')
 const stream=canvas.captureStream(24)
 let frame=0
 let timer:ReturnType<typeof setTimeout>|undefined
 const draw=(progress:number)=>{
  ctx.fillStyle='#29203e';ctx.fillRect(0,0,960,540)
  ctx.fillStyle='#fff2d4';ctx.fillRect(18,18,924,504)
  ctx.strokeStyle='#a66c46';ctx.lineWidth=4;ctx.strokeRect(34,34,892,472)
  ctx.fillStyle='#29203e';ctx.font='bold 48px Georgia';ctx.fillText('Your Dishonor!',66,106)
  ctx.font='bold 20px Arial';ctx.fillText('BOTHERBY MUNICIPAL COURT',68,140)
  ctx.font='25px Georgia'
  let y=204
  for(const line of shareText(verdict,spoilers).split('\n').slice(1)){
   let row=''
   for(const word of line.split(' ')){
    const next=row?row+' '+word:word
    if(row&&ctx.measureText(next).width>795){ctx.fillText(row,68,y);y+=34;row=word}else row=next
   }
   if(row){ctx.fillText(row,68,y);y+=34}
   if(y>410)break
  }
  ctx.save()
  ctx.translate(730,420)
  ctx.rotate(-.12)
  const scale=progress<.3?1.5-(progress/.3)*.5:1
  ctx.scale(scale,scale)
  ctx.strokeStyle='#a4312c';ctx.lineWidth=5;ctx.strokeRect(-120,-31,240,62)
  ctx.fillStyle='#a4312c';ctx.font='bold 32px Arial';ctx.textAlign='center';ctx.fillText('FILED!',0,11)
  ctx.restore()
 }
 try{
  return await new Promise((resolve,reject)=>{
   const recorder=new MediaRecorder(stream,{mimeType:mime})
   const chunks:BlobPart[]=[]
   recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   recorder.onerror=()=>reject(new Error('Video recording failed.'))
   recorder.onstop=()=>chunks.length?resolve({blob:new Blob(chunks,{type:mime}),extension:mime.includes('mp4')?'mp4':'webm'}):reject(new Error('The video was empty.'))
   draw(0);recorder.start()
   const start=performance.now()
   const animate=()=>{draw(Math.min(1,(performance.now()-start)/2000));frame=requestAnimationFrame(animate)}
   frame=requestAnimationFrame(animate)
   timer=setTimeout(()=>{if(recorder.state==='recording')recorder.stop()},2200)
  })
 }finally{
  cancelAnimationFrame(frame);clearTimeout(timer);stream.getTracks().forEach(track=>track.stop())
 }
}
