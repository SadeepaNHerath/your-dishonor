<script lang="ts">
 import {onDestroy} from 'svelte'
 import type {Verdict} from '../domain/verdict'
 import {shareText} from '../domain/share'
 import {canExportClip,makeVerdictClip} from '../platform/clip'
 let {verdicts}:{verdicts:readonly Verdict[]}=$props()
 let index=$state(0)
 let spoilers=$state(false)
 let message=$state('')
 let recording=$state(false)
 let clipUrl=$state('')
 let clipExtension=$state('webm')
 onDestroy(()=>{if(clipUrl)URL.revokeObjectURL(clipUrl)})
 let clipAvailable=$state(false)
 $effect(()=>{clipAvailable=canExportClip()})
 let content=$derived(shareText(verdicts[index],spoilers))
 function download(){
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=630
  const ctx=canvas.getContext('2d')
  if(!ctx){message='Image export is unavailable in this browser.';return}
  ctx.fillStyle='#29203e';ctx.fillRect(0,0,1200,630)
  ctx.fillStyle='#fff2d4';ctx.fillRect(24,24,1152,582)
  ctx.strokeStyle='#a66c46';ctx.lineWidth=5;ctx.strokeRect(43,43,1114,544)
  ctx.fillStyle='#29203e';ctx.font='bold 60px Georgia';ctx.fillText('Your Dishonor!',80,125)
  ctx.font='bold 24px Arial';ctx.fillText('BOTHERBY MUNICIPAL COURT',82,170)
  ctx.font='32px Georgia'
  let y=245
  for(const line of content.split('\n')){
   let row=''
   for(const word of line.split(' ')){
    const next=row?row+' '+word:word
    if(ctx.measureText(next).width>1020&&row){ctx.fillText(row,82,y);y+=42;row=word}else row=next
   }
   if(row){ctx.fillText(row,82,y);y+=42}
   if(y>550)break
  }
  canvas.toBlob(blob=>{
   if(!blob){message='Image export failed. Use the text download.';return}
   const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='your-dishonor-card.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);message='Card prepared.'
  },'image/png')
 }
 async function clipDownload(){
  if(recording)return
  recording=true;message='Recording a short silent clip…'
  try{
   const {blob,extension}=await makeVerdictClip(verdicts[index],spoilers)
   if(clipUrl)URL.revokeObjectURL(clipUrl)
   clipUrl=URL.createObjectURL(blob);clipExtension=extension;message='Clip prepared. Use the download link to save it.'
  }catch{message='Clip export failed. You can still save a card or text.'}
  finally{recording=false}
 }
 function textDownload(){
  const url=URL.createObjectURL(new Blob([content],{type:'text/plain'}))
  const a=document.createElement('a');a.href=url;a.download='your-dishonor-card.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
 }
</script>
<details class="share">
 <summary>Make a local share card</summary>
 <label>Hearing <select bind:value={index}>{#each verdicts as v,i}<option value={i}>Receipt {i+1}</option>{/each}</select></label>
 <label><input type="checkbox" bind:checked={spoilers}/> Include case spoilers</label>
 <pre>{content}</pre>
 <button class="secondary" onclick={download}>Save PNG</button>
 <button class="quiet" onclick={textDownload}>Save text</button>
 {#if clipAvailable}<button class="secondary" disabled={recording} onclick={clipDownload}>{recording?'Recording…':'Save silent clip'}</button>{/if}
 {#if clipUrl}<a class="clip-link" href={clipUrl} download={'your-dishonor-verdict.'+clipExtension}>Download prepared clip</a>{/if}
 <p role="status">{message}</p>
</details>
<style>
 .share{width:100%;padding:12px 16px;border:2px solid #ad8b60;background:#fff5dd;margin:18px 0}
 summary{cursor:pointer;min-height:44px;font-weight:800}label{display:block;margin:10px 0}select{font:inherit;min-height:44px}
 .clip-link{display:inline-block;padding:10px;color:#513b80;font-weight:700}
 pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#fffaf0;padding:12px;font:16px/1.5 Georgia}
 .secondary{background:#e4dcfa;border:2px solid #29203e;border-radius:6px;padding:10px 16px;min-height:44px;font-weight:700}
</style>
