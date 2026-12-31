<script lang="ts">
 import {onMount} from 'svelte'
 import WeeklyCup from './WeeklyCup.svelte'
 import PlaytestForm from './PlaytestForm.svelte'
 import {findings,type Finding} from '../domain/content'
 import {communityCaseSchema,communityPack,curatedCases,communityWeek,issueDraft,publicIssue,communityHistorySchema,type CommunityCase,type CommunityResult} from '../domain/community'
 let {onclose}:{onclose:()=>void}=$props()
 let dialog:HTMLDialogElement
 let tab=$state<'weekly'|'house'|'jury'|'cup'|'write'|'feedback'>('weekly')
 let week=communityWeek(new Date())
 let selected=$state<CommunityCase>(week.case)
 let finding=$state<Finding|undefined>()
 let votes=$state<Finding[]>([])
 let history=$state<CommunityResult[]>([])
 let message=$state('')
 let publicVotes=$state<number|undefined>()
 let voteStatus=$state('')
 let draft=$state({title:'',filer:'',accused:'',claim:'',defence:'',evidence:'',answer:'Acquit' as Finding,explanation:''})
 let preview=$state<CommunityCase|undefined>()
 let submission=$derived(preview?issueDraft(preview):undefined)
 let issue=$derived(publicIssue(selected))
 let weeklyDone=$derived(history.some(r=>r.week===week.key))
 let counts=$derived(findings.map(f=>({finding:f,count:votes.filter(v=>v===f).length})))
 onMount(()=>{
  try{const saved=localStorage.getItem('your-dishonor-community');if(saved)history=communityHistorySchema.parse(JSON.parse(saved))}catch{}
  dialog.showModal()
  return ()=>dialog.close()
 })
 function reset(c:CommunityCase){selected=c;finding=undefined;votes=[];message='';publicVotes=undefined;voteStatus=''}
 function changeTab(next:typeof tab){tab=next;reset(week.case)}
 function persist(){
  try{localStorage.setItem('your-dishonor-community',JSON.stringify(history))}
  catch{message='This browser could not save the weekly result.'}
 }
 function rule(f:Finding){
  if(finding)return
  finding=f
  if(tab==='weekly'&&!weeklyDone){
   history=[...history,{week:week.key,caseId:selected.id,finding:f,correct:f===selected.answer}].slice(-500)
   persist()
  }
 }
 function vote(f:Finding){votes=[...votes,f];message='Ballot sealed. Pass the device to the next spectator.'}
 function build(){
  const id=draft.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)
  const result=communityCaseSchema.safeParse({id,...draft})
  if(!result.success){message='Complete every field with at least three characters. Use a title with letters or numbers.';return}
  preview=result.data;reset(result.data);message='Draft ready. Play it here before submitting it for review.'
 }
 async function importPack(e:Event){
  const input=e.currentTarget as HTMLInputElement
  const file=input.files?.[0];if(!file)return
  try{
   if(file.size>12000)throw new Error()
   const pack=communityPack.parse(JSON.parse(await file.text()))
   preview=pack.case;reset(pack.case);message='Imported for local preview.'
  }catch{message='This file is not a valid community case pack.'}
  input.value=''
 }
 async function loadPublicVotes(){
  const number=selected.issue
  if(!number)return
  voteStatus='Loading public votes…'
  try{
   const response=await fetch('https://api.github.com/repos/SadeepaNHerath/your-dishonor/issues/'+number,{signal:AbortSignal.timeout(8000)})
   if(!response.ok)throw new Error()
   const data=await response.json()
   if(selected.issue!==number)return
   if(typeof data.reactions?.['+1']!=='number')throw new Error()
   publicVotes=data.reactions['+1'];voteStatus='Public votes loaded.'
  }catch{voteStatus='Public votes are unavailable. Try GitHub directly.'}
 }
 function download(){
  if(!preview)return
  const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,case:preview},null,2)],{type:'application/json'}))
  const a=document.createElement('a');a.href=url;a.download=preview.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
 }
</script>
<dialog bind:this={dialog} oncancel={(e)=>{e.preventDefault();onclose()}} aria-labelledby="community-title">
 <div class="community">
  <div class="top"><h2 id="community-title">Community court</h2><button class="quiet" onclick={onclose}>Close</button></div>
  <p>Try the weekly docket, collect spectator ballots or write a case for review.</p>
  <nav aria-label="Community sections">
   {#each [['weekly','Weekly docket'],['house','House docket'],['jury','Spectator jury'],['cup','Weekly cup'],['write','Write a case'],['feedback','Playtest feedback']] as [key,label]}
    <button aria-pressed={tab===key} class={{active:tab===key}} onclick={()=>changeTab(key as typeof tab)}>{label}</button>
   {/each}
  </nav>
  {#if tab==='feedback'}
   <PlaytestForm/>
  {:else if tab==='cup'}
   <WeeklyCup/>
  {:else if tab==='jury'||tab==='house'}
   <label>House case <select value={selected.id} onchange={(e)=>{const c=curatedCases.find(c=>c.id===e.currentTarget.value);if(c)reset(c)}}>
    {#each curatedCases as c}<option value={c.id}>{c.title}</option>{/each}
   </select></label>
   {#if tab==='jury'}<p>Each spectator chooses privately. Pass the device before revealing the tally.</p>{/if}
  {:else if tab==='weekly'}
   <p><b>Weekly challenge</b> · One scored ruling per UTC week. Resets Monday.</p>
   {#if weeklyDone}<p role="status">Your weekly ruling is filed. {history.find(r=>r.week===week.key)?.correct?'It matched the case finding.':'The case finding differed.'}</p>{/if}
  {:else if tab==='write'}
   <form onsubmit={(e)=>{e.preventDefault();build()}}>
    <p>Write an original, fictional case. A maintainer reviews submissions before adding them to the public docket.</p>
    {#each [['title','Case title'],['filer','Filer'],['accused','Accused'],['claim','Claim'],['defence','Defence'],['evidence','Evidence'],['explanation','Why this finding?']] as [key,label]}
     <label>{label}<input required minlength="3" maxlength="180" bind:value={draft[key as keyof typeof draft]}/></label>
    {/each}
    <label>Suggested finding <select bind:value={draft.answer}>{#each findings as f}<option value={f}>{f}</option>{/each}</select></label>
    <button class="secondary" type="submit">Preview case</button>
   </form>
   <label>Import a case pack <input type="file" accept=".json,application/json" onchange={importPack}/></label>
  {/if}
  {#if tab!=='cup' && tab!=='feedback' && (tab!=='write'||preview)}
   <section class="case">
    <h3>{selected.title}</h3><p><b>{selected.filer}</b> · {selected.claim}</p>
    <p><b>{selected.accused}</b> · {selected.defence}</p><p><b>Evidence</b> · {selected.evidence}</p>
    {#if tab==='jury'}
     <div class="choices">{#each findings as f}<button onclick={()=>vote(f)}>{f}</button>{/each}</div>
     <details><summary>Reveal the spectator tally</summary>{#each counts as count}<p>{count.finding} · {count.count}</p>{/each}
      <button class="quiet" onclick={()=>votes=[]}>Clear ballots</button>
     </details>
    {:else if finding || (tab==='weekly'&&weeklyDone)}
     <p role="status">Case finding · {selected.answer}. {selected.explanation}</p>
    {:else}
     <p>Choose your finding.</p><div class="choices">{#each findings as f}<button onclick={()=>rule(f)}>{f}</button>{/each}</div>
    {/if}
   </section>
  {/if}
  {#if tab==='write'&&preview&&submission}
   <button class="quiet" onclick={download}>Save case pack</button>
   <a href={submission} target="_blank" rel="noreferrer">Open GitHub submission form ↗</a>
   <p>Review the prefilled issue on GitHub before submitting. Nothing is published from this screen.</p>
  {/if}
  {#if issue && tab==='weekly'}
   <a href={issue} target="_blank" rel="noreferrer">Discuss and vote on GitHub ↗</a>
   <button onclick={loadPublicVotes}>Load public votes</button>
   {#if publicVotes!==undefined}<p>GitHub thumbs-up votes · {publicVotes}</p>{/if}
   <p role="status">{voteStatus}</p>
  {/if}
  <p role="status">{message}</p>
 </div>
</dialog>
<style>
 dialog{width:min(680px,94vw);max-height:90dvh;overflow:auto;background:#fff2d4;color:#29203e;border:3px solid #29203e;border-radius:12px;padding:20px}
 dialog::backdrop{background:#29203eaa}.top,nav,.choices{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.top{justify-content:space-between}
 button{min-height:44px;border:2px solid #7967aa;background:#e5dcf4;border-radius:8px;padding:8px 12px;font-weight:700}
 button.active{background:#ffd65d}.case{border:2px solid #b28a64;padding:16px;background:#fffaf0;margin:16px 0}
 label{display:block;margin:10px 0;font-weight:700}input,select{display:block;width:100%;min-height:44px;font:inherit;padding:8px;border:2px solid #7967aa;border-radius:6px}
 p{font:16px/1.4 Georgia}summary{cursor:pointer;padding:12px}a{display:inline-block;padding:12px;color:#513b80}
</style>
