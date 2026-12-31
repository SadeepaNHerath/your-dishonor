<script lang="ts">
 import { tick } from 'svelte'
 import CourtStage from './views/CourtStage.svelte'
 import HearingPanel from './views/HearingPanel.svelte'
 import {monday} from './content/monday'
 import {onMount} from 'svelte'
 import {setSound,playSound} from './platform/audio'
 import {newHearing,type Hearing} from './domain/hearing'
 import {newRecord,type CourtRecord} from './domain/record'
 import {loadSave,writeSave,exportSave,importSave,type Save} from './platform/save'
 let hearing=$state<Hearing>(newHearing(monday[0]))
 let record=$state<CourtRecord>(newRecord())
 let revision:number|null=null
 let ready=$state(false)
 let status=$state('')
 let queue=Promise.resolve()
 let pending=0
 let importInput=$state<HTMLInputElement>()
 function restore(s:Save){
  const c=monday.find(c=>c.id===s.progress.caseId)
  if(!c)throw new Error('This hearing is unavailable.')
  hearing={caseId:c.id,phase:s.progress.phase==='filed'?'verdict':s.progress.phase,pressed:s.progress.pressed,prank:s.progress.prank,reply:s.progress.reply}
  record={score:s.progress.score,receipts:s.progress.receipts}
  reduced=s.settings.reduced;large=s.settings.large;untimed=s.settings.untimed;sound=s.settings.sound;setSound(sound)
  screen='hearing';revision=s.revision
 }
 onMount(()=>{
  loadSave().then(s=>{if(s)restore(s)}).catch(()=>{status='Saved record could not be opened. Export or continue in temporary mode.'}).finally(()=>ready=true)
 })
 function snapshot():Save{
  return {version:1,revision:(revision??-1)+1,settings:{reduced,large,untimed,sound},progress:{caseId:hearing.caseId,phase:record.receipts.length?'filed':hearing.phase,pressed:hearing.pressed,prank:hearing.prank,reply:hearing.reply,score:record.score,receipts:record.receipts}}
 }
 function persist(){
  const s=snapshot()
  const ticket=++pending
  status='Saving…'
  queue=queue.then(async()=>{
   s.revision=(revision??-1)+1
   try{await writeSave(s,revision);revision=s.revision;if(ticket===pending)status='Saved'}
   catch{status='Temporary mode. Export your record to keep it.'}
  })
 }
 function download(){
  const url=URL.createObjectURL(new Blob([exportSave(snapshot())],{type:'application/json'}))
  const a=document.createElement('a');a.href=url;a.download='your-dishonor-save.json';a.click();URL.revokeObjectURL(url)
 }
 async function importFile(e:Event){
  const file=(e.currentTarget as HTMLInputElement).files?.[0]
  if(!file)return
  try{const s=importSave(await file.text());restore(s);persist();await closeSettings()}
  catch{status='That file is not a valid save.'}
 }
 let screen=$state<'title'|'opening'|'court'|'hearing'>('title')
 let line=$state(0)
 let settings=$state(false)
 let reduced=$state(typeof matchMedia==='function' && matchMedia('(prefers-reduced-motion: reduce)').matches)
 let large=$state(false)
 let untimed=$state(false)
 let sound=$state(false)
 let heading=$state<HTMLElement>()
 let dialog=$state<HTMLDialogElement>()
 let settingsButton:HTMLButtonElement
 const opening=[
  ['Nell Potts','Sunday lunch with Min. Last shift before retirement.'],
  ['The clock','11:59. The lunch bell inhales. The clock jumps straight to 1:00. The egg has a parking ticket.'],
  ['You','I ordered the soup.'],
  ['Min Potts','We’re out. Can you cover until Sunday?'],
  ['You','Do what?'],
  ['Min Potts','All rise.']
 ]
 async function change(next:typeof screen){screen=next;await tick();heading?.focus()}
 async function next(){if(line<opening.length-1){line++;await tick();heading?.focus()}else await change('court')}
 $effect(()=>{if(ready && screen==='hearing'){JSON.stringify([hearing,record,reduced,large,untimed,sound]);persist()}})
 async function closeSettings(){dialog?.close();settings=false;await tick();settingsButton.focus()}
 async function showSettings(){settings=true;await tick();dialog?.showModal()}
</script>
<svelte:head><title>Your Dishonor! · The People v. Lunch</title><meta name="description" content="A courtroom comedy where your most ridiculous verdict comes back to judge you." /></svelte:head>
<div class={["game",{reduced,large}]}>
 <header><a href="#court" onclick={(e)=>{e.preventDefault();change('title')}}>Botherby Municipal Court <span>Est. by accident</span></a><button class="utility" bind:this={settingsButton} onclick={showSettings}>Settings</button></header>
 <main>
  <div class="court-frame"><CourtStage title={screen==='title'}/><div class="case-tab">The People v. Lunch</div></div>
  <section class="desk">
  {#if screen==='title'}
   <div class="title-copy"><p class="case-number">Case no. 001 · One missing lunch hour</p><h1 bind:this={heading} tabindex="-1">Your Dishonor!</h1><p>Someone stole noon. You have seven days, a stamp, and absolutely no qualifications.</p></div>
   <div class="start"><button class="primary" onclick={()=>{line=0;change('opening')}}>Take the bench <span>↗</span></button><p>“How hard can justice be?”<br/><small>— the previous judge</small></p></div>
  {:else if screen==='opening'}
   <div class="testimony" aria-live="polite"><span class="speaker">{opening[line][0]}</span><h1 class="dialogue" bind:this={heading} tabindex="-1">{opening[line][1]}</h1></div>
   <div class="controls"><button class="primary" onclick={next}>{line===opening.length-1?'Take your seat':'Continue'} <span>→</span></button><button class="quiet" onclick={()=>change('court')}>Skip opening</button></div>
  {:else if screen==='hearing'}
   <HearingPanel courtCase={monday.find(c=>c.id===hearing.caseId)??monday[0]} bind:hearing bind:record {reduced}/>
  {:else}
   <div class="testimony"><span class="speaker">Min Potts · Court clerk</span><h1 class="dialogue" bind:this={heading} tabindex="-1">First on the docket. A sandwich with an alibi.</h1><p>Please keep the accused away from the exhibit.</p></div>
   <div class="controls"><button class="primary" onclick={()=>change('hearing')}>Call the first case</button><button class="quiet" onclick={()=>{line=0;change('opening')}}>Replay opening</button></div>
  {/if}
  </section>
 </main>
 <div class="save-tools"><span role="status">{status}</span><button class="quiet" onclick={download}>Export record</button></div>
 <footer><span>A very serious court. A deeply unserious judge.</span><span>Keep your receipt.</span></footer>
 {#if settings}
  <dialog bind:this={dialog} oncancel={(e)=>{e.preventDefault();closeSettings()}}>
   <h2>Make yourself comfortable</h2><p>The court accommodates everyone. Except the soup.</p>
   <label><input type="checkbox" bind:checked={reduced}/> Reduce motion</label>
   <label><input type="checkbox" bind:checked={large}/> Larger text</label>
   <label><input type="checkbox" bind:checked={untimed}/> Untimed riots</label>
   <label><input type="checkbox" checked={sound} onchange={(e)=>{sound=e.currentTarget.checked;setSound(sound);if(sound)playSound('paper')}}/> Sound effects</label>
   <button class="quiet" onclick={()=>importInput?.click()}>Import record</button><input type="file" accept="application/json,.json" bind:this={importInput} onchange={importFile} hidden/>
   <p class="setting-note">All dialogue is written. Sound starts muted. Untimed riots keep the same rewards.</p>
   <button class="primary" onclick={closeSettings}>Back to court</button>
  </dialog>
 {/if}
</div>
