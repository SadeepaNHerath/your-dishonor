<script lang="ts">
 import { tick } from 'svelte'
 import {orders} from './domain/content'
 import {laws,newLawBook,enact,eligible} from './domain/laws'
 let Trial=$state<typeof import('./views/Trial.svelte').default>()
 let Disposition=$state<typeof import('./views/Disposition.svelte').default>()
 let trialLoading=$state(false)
 let trialLoadError=$state(false)
 function loadTrialDesk(){
  if((Trial&&Disposition)||trialLoading)return
  trialLoading=true;trialLoadError=false
  void Promise.all([import('./views/Trial.svelte'),import('./views/Disposition.svelte')])
   .then(([trial,disposition])=>{Trial=trial.default;Disposition=disposition.default})
   .catch(()=>trialLoadError=true)
   .finally(()=>trialLoading=false)
 }
 type GameModules={week:typeof import('./content/week').week;campaign:typeof import('./domain/campaign');sequel:typeof import('./domain/sequel')}
 let gameData=$state<GameModules>()
 let gameLoadError=$state(false)
 let gameLoading=$state(false)
 let gamePromise:Promise<GameModules>|undefined
 function loadGameData():Promise<GameModules>{
  if(gameData)return Promise.resolve(gameData)
  if(gamePromise)return gamePromise
  gameLoading=true;gameLoadError=false
  gamePromise=Promise.all([import('./content/week'),import('./domain/campaign'),import('./domain/sequel')])
   .then(([content,campaign,sequel])=>{gameData={week:content.week,campaign,sequel};return gameData})
   .catch(error=>{gameLoadError=true;gamePromise=undefined;throw error})
   .finally(()=>gameLoading=false)
  return gamePromise
 }
 let EndingDesk=$state<typeof import('./views/EndingDesk.svelte').default>()
 let endingLoading=$state(false)
 let endingLoadError=$state(false)
 function loadEndingDesk(){
  if(EndingDesk||endingLoading)return
  endingLoading=true;endingLoadError=false
  void import('./views/EndingDesk.svelte').then(module=>EndingDesk=module.default).catch(()=>endingLoadError=true).finally(()=>endingLoading=false)
 }
 let RiotPanel=$state<typeof import('./views/RiotPanel.svelte').default>()
 let riotLoading=$state(false)
 let riotLoadError=$state(false)
 function loadRiotPanel(){
  if(RiotPanel||riotLoading)return
  riotLoading=true;riotLoadError=false
  void import('./views/RiotPanel.svelte').then(module=>RiotPanel=module.default).catch(()=>riotLoadError=true).finally(()=>riotLoading=false)
 }
 let HearingPanel=$state<typeof import('./views/HearingPanel.svelte').default>()
 let StageControls=$state<typeof import('./views/StageControls.svelte').default>()
 let hearingLoading=$state(false)
 let hearingLoadError=$state(false)
 function loadHearingDesk(){
  if((HearingPanel&&StageControls)||hearingLoading)return
  hearingLoading=true;hearingLoadError=false
  void Promise.all([import('./views/HearingPanel.svelte'),import('./views/StageControls.svelte')])
   .then(([hearing,controls])=>{HearingPanel=hearing.default;StageControls=controls.default;void loadGameData().catch(()=>{})})
   .catch(()=>hearingLoadError=true)
   .finally(()=>hearingLoading=false)
 }
 function preloadHearing(){loadHearingDesk()}
 let CommunityCourt=$state<typeof import('./views/CommunityCourt.svelte').default>()
 let communityOpen=$state(false)
 let communityLoading=$state(false)
 let communityLoadError=$state(false)
 async function openCommunity(){
  communityOpen=true
  communityLoading=true
  communityLoadError=false
  try{CommunityCourt??=(await import('./views/CommunityCourt.svelte')).default}
  catch{communityLoadError=true}
  finally{communityLoading=false}
 }
 import {dailyChallenge,recordChallenges} from './domain/challenges'
 import JudgeCabinet from './views/JudgeCabinet.svelte'
 import {equipped} from './domain/progression'
 import {emptyArchive,fileEnding,type EndingId,type Archive} from './domain/endings'
 import Locker from './views/Locker.svelte'
 import Newspaper from './views/Newspaper.svelte'
 import GalleryReel from './views/GalleryReel.svelte'
 import {dailyEdition} from './domain/newspaper'
 import {newRiot,type Riot} from './domain/riot'
 import CourtStage from './views/CourtStage.svelte'
 import ReturningWitness from './views/ReturningWitness.svelte'
 import TownRecord from './views/TownRecord.svelte'
 import CivicCouncil from './views/CivicCouncil.svelte'
 import {startCivic} from './domain/civic'
 import {monday} from './content/monday'
 import type {Campaign} from './domain/campaign'
 let record=$state<CourtRecord>(newRecord())
 let campaign=$state<Campaign>({run:1,day:1,slot:0,seen:{},seed:37,offers:['A11']})
 let offers=$derived(campaign.offers.flatMap(id=>{const c=(gameData?.week??monday).find(c=>c.id===id);return c?[c]:[]}))
 let current=$derived.by(()=>{
  const base=(gameData?.week??monday).find(c=>c.id===hearing.caseId)??monday[0]
  return gameData?gameData.sequel.caseForWeek(base,record.civic):base
 })
 let receiptId=$derived([campaign.run,campaign.day,campaign.slot].join('/'))
 let archive=$state<Archive>(emptyArchive())
 let daily=$derived(dailyChallenge(archive,Date.now()))
 let ending=$state<EndingId|undefined>()
 function finish(id:EndingId){ending=id;archive=fileEnding(archive,id,{...campaign.seen,[hearing.caseId]:(campaign.seen[hearing.caseId]??0)+1},record.score.tp,record.receipts.filter(r=>r.riot).length);screen='ending'}
 async function replay(){const data=await loadGameData(),civic=ending===undefined?undefined:startCivic(record,ending,answer);campaign=data.campaign.newCampaign(campaign.run+1,archive.seen,campaign.seed);record={...newRecord(),civic};fast=true;wig=undefined;lawBook=newLawBook();answer=undefined;ending=undefined;hearing=newHearing(data.week.find(c=>c.id===campaign.offers[0])!);screen=campaign.offers.length>1?'folders':'hearing'}
 let answer=$state<'honour'|'tear'|undefined>()
 let lawBook=$state(newLawBook())
 let riot=$state<Riot|undefined>()
 let arenaMode=$state(false)
 let quickRun=$state(false)
 let wig=$state<'clean'|'jelly'|undefined>()
 let finished=$state(false)
 let docketError=$state(false)
 async function choose(id:string){const data=await loadGameData(),c=data.week.find(c=>c.id===id);if(!c)return;hearing=newHearing(c);screen='hearing'}
 function nextCase(){
  const receipt=record.receipts.find(r=>r.id===receiptId)
  if(receipt?.riot&&!riot){riot=newRiot(campaign.seed+campaign.day*3+campaign.slot);screen='riot';return}
  if(quickRun&&record.receipts.length>=5){screen='title';quickRun=false;fast=false;status='Quick Justice complete · '+record.score.tp+' trolling points';return}
  if(hearing.caseId==='C7'){screen='trial';return}
  if(hearing.caseId.startsWith('C')&&campaign.day<7){screen='statute';return}
  advanceCase()
 }
 function startArena(){enableAudio();arenaMode=true;riot=newRiot(Date.now());screen='riot'}
 async function startQuickRun(){const data=await loadGameData();enableAudio();campaign=data.campaign.newCampaign(campaign.run+1,archive.seen,Date.now());record=newRecord();quickRun=true;fast=true;lawBook=newLawBook();hearing=newHearing(data.week.find(c=>c.id===campaign.offers[0])!);screen='hearing'}
 function finishRiot(){wig=(riot?.hits??0)>=7?'clean':'jelly';riot=undefined;if(arenaMode){arenaMode=false;screen='title';return}record={...record,score:{...record.score,heat:25}};if(quickRun&&record.receipts.length>=5){quickRun=false;fast=false;screen='title';status='Quick Justice complete · '+record.score.tp+' trolling points';return}if(hearing.caseId==='C7')screen='trial';else if(hearing.caseId.startsWith('C')&&campaign.day<7)screen='statute';else advanceCase()}
 function chooseLaw(option:number){lawBook=enact(lawBook,campaign.day,option);advanceCase()}
 function invokeLaw(v:boolean){lawBook={...lawBook,invoked:v}}
 async function advanceCase(){
  playSound('paper')
  let data:GameModules
  try{data=await loadGameData();docketError=false}
  catch{docketError=true;return}
  const next=data.campaign.advance(campaign,hearing.caseId)
  if(!next){finished=true;screen='ending';return}
  campaign=next
  hearing=newHearing(data.week.find(c=>c.id===next.offers[0])!)
  screen=quickRun?'hearing':next.offers.length>1?'folders':'hearing'
 }
 import {onMount} from 'svelte'
 import {setSound,setVolume,playSound} from './platform/audio'
 import {setMusic,setMusicLevel,setVoice,setVoiceLevel,playTrack,stopVoice,speakLine} from './platform/score'
 import {newHearing,type Hearing} from './domain/hearing'
 import {newRecord,type CourtRecord} from './domain/record'
 import {loadSave,writeSave,exportSave,importSave,type Save} from './platform/save'
 let hearing=$state<Hearing>(newHearing(monday[0]))
 let stageTake=$state(0)
 $effect(()=>{hearing.caseId;hearing.phase;stageTake=0})
 let lawIndex=$derived(eligible(lawBook,campaign.day,hearing.caseId))
 let yesterday=$derived(dailyEdition(record,campaign.day-1))
 let revision:number|null=null
 let ready=$state(false)
 let status=$state('')
 let queue=Promise.resolve()
 let pending=0
 let importInput=$state<HTMLInputElement>()
 function restore(s:Save){
  const data=gameData
  if(!data)throw new Error('The court docket is still loading.')
  const c=data.week.find(c=>c.id===s.progress.caseId)
  if(!c)throw new Error('This hearing is unavailable.')
  campaign=s.campaign??data.campaign.newCampaign();wig=s.wig;riot=s.riot;arenaMode=s.arenaMode??false;quickRun=s.quickRun??false;lawBook=s.lawBook??newLawBook();answer=s.answer;archive=s.archive??emptyArchive();ending=s.ending
  hearing={caseId:c.id,phase:s.progress.phase==='filed'?'verdict':s.progress.phase,pressed:s.progress.pressed,cross:s.progress.cross,format:s.progress.format,inspected:s.progress.inspected,prank:s.progress.prank,reply:s.progress.reply}
  record={score:s.progress.score,receipts:s.progress.receipts,petitions:s.progress.petitions,reviews:s.progress.reviews,civic:s.progress.civic}
  reduced=s.settings.reduced;large=s.settings.large;untimed=s.settings.untimed;sound=s.settings.sound;musicOn=s.settings.music??false;voiceOn=s.settings.voice??false;musicPreference=musicOn;voicePreference=voiceOn;musicLevel=s.settings.musicLevel??.32;voiceLevel=s.settings.voiceLevel??.85;setVoiceLevel(voiceLevel);setMusic(musicOn);setVoice(voiceOn);setMusicLevel(musicLevel);volume=s.settings.volume??.45;fast=s.settings.fast??false;guide=s.settings.guide??true;setVolume(volume);setSound(sound)
  screen=s.screen??(riot?'riot':c.id.startsWith('C')&&s.progress.phase==='filed'&&campaign.day<7&&lawBook.chosen.length===campaign.day-1?'statute':campaign.offers.length>1 && s.progress.phase==='claim' && !s.progress.pressed ? 'folders':'hearing');revision=s.revision
 }
 onMount(()=>{
  loadSave().then(async s=>{if(s){await loadGameData();restore(s)}}).catch(()=>{status='Saved record could not be opened. Export or continue in temporary mode.'}).finally(()=>ready=true)
 })
 function snapshot():Save{
  return {version:1,answer,archive,ending,wig,arenaMode,quickRun,screen:screen==='title'||screen==='opening'||screen==='court'?'hearing':screen,campaign,riot,lawBook,revision:(revision??-1)+1,settings:{guide,reduced,large,untimed,sound,volume,fast,music:musicOn,voice:voiceOn,musicLevel,voiceLevel},progress:{caseId:hearing.caseId,phase:record.receipts.some(r=>r.id===receiptId)?'filed':hearing.phase,pressed:hearing.pressed,cross:hearing.cross,format:hearing.format,inspected:hearing.inspected,prank:hearing.prank,reply:hearing.reply,score:record.score,receipts:record.receipts,petitions:record.petitions,reviews:record.reviews,civic:record.civic}}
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
  try{const s=importSave(await file.text());await queue;const storedRevision=revision;await loadGameData();restore(s);revision=storedRevision;persist();await closeSettings()}
  catch{status='That file is not a valid save.'}
 }
 let screen=$state<'title'|'opening'|'court'|'hearing'|'folders'|'ending'|'riot'|'statute'|'trial'|'disposition'>('title')
 let line=$state(0)
 let settings=$state(false)
 let reduced=$state(typeof matchMedia==='function' && matchMedia('(prefers-reduced-motion: reduce)').matches)
 let large=$state(false)
 let untimed=$state(false)
 let sound=$state(false)
 let musicOn=$state(false)
 let voiceOn=$state(false)
 let musicPreference=true
 let voicePreference=true
 let voiceLevel=$state(.85)
 let musicLevel=$state(.32)
 function enableAudio(){
  musicOn=musicPreference;voiceOn=voicePreference;setMusic(musicOn);setVoice(voiceOn);if(musicOn)playTrack('court')
 }
 $effect(()=>{if(screen!=='hearing')stopVoice()})
 $effect(()=>{if(musicOn)playTrack(screen==='riot'?'riot':screen==='hearing'&&record.receipts.some(r=>r.id===receiptId)?'verdict':'court')})
 let fast=$state(false)
 let guide=$state(true)
 let volume=$state(.45)
 let heading=$state<HTMLElement>()
 let dialog=$state<HTMLDialogElement>()
 let settingsButton:HTMLButtonElement
 import {opening} from './content/opening'
 $effect(()=>{if(screen==='opening')speakLine('opening'+line,opening[line][1]);return stopVoice})
 async function change(next:typeof screen){screen=next;await tick();heading?.focus()}
 async function next(){if(line<opening.length-1){line++;await tick();heading?.focus()}else await change('court')}
 $effect(()=>{
  if(!ready)return
  const next=recordChallenges(archive,record,Date.now())
  if(next!==archive)archive=next
 })
 $effect(()=>{if(screen==='ending'&&ending!==undefined&&!EndingDesk&&!endingLoading&&!endingLoadError)loadEndingDesk()})
 $effect(()=>{if(campaign.day>=6&&!EndingDesk&&!endingLoading&&!endingLoadError)loadEndingDesk()})
 $effect(()=>{if(screen==='riot'&&riot&&!RiotPanel&&!riotLoading&&!riotLoadError)loadRiotPanel()})
 $effect(()=>{if(screen==='hearing'&&!(HearingPanel&&StageControls)&&!hearingLoading&&!hearingLoadError)loadHearingDesk()})
 $effect(()=>{if((screen==='trial'||screen==='disposition')&&!(Trial&&Disposition)&&!trialLoading&&!trialLoadError)loadTrialDesk()})
 $effect(()=>{if(ready && (screen==='hearing'||screen==='folders'||screen==='ending'||screen==='riot'||screen==='statute'||screen==='trial'||screen==='disposition')){JSON.stringify([campaign,riot,lawBook,answer,archive,ending,wig,hearing,record,guide,reduced,large,untimed,sound,volume,fast,musicOn,voiceOn,musicLevel,voiceLevel]);persist()}})
 async function closeSettings(){dialog?.close();settings=false;await tick();settingsButton.focus()}
 async function showSettings(){settings=true;await tick();dialog?.showModal()}
</script>
<svelte:head><title>Your Dishonor! · The People v. Lunch</title><meta name="description" content="A courtroom comedy where your most ridiculous verdict comes back to judge you." /></svelte:head>
<div class={["game",{reduced,large}]} inert={!ready} aria-busy={!ready}>
<header><a href="#court" onclick={(e)=>{e.preventDefault();change('title')}}>Botherby Municipal Court <span>Est. by accident</span></a><span class="daily-chip" aria-label="Daily challenge">Daily · {daily.name}{daily.complete?' ✓':''}</span><button class="utility" onclick={openCommunity}>Community court</button><button class="utility" bind:this={settingsButton} onclick={showSettings}>Settings</button></header>
 <main>
  <div class="court-frame"><CourtStage caseId={screen==='title'||screen==='opening'||screen==='court'?undefined:current.id} decoration={equipped(archive)} title={screen==='title'} prop={screen==='title'||screen==='opening'||screen==='court'?'sandwich':current.prop} heat={record.score.heat} riot={screen==='riot'} witness={screen==='hearing'&&hearing.phase==='claim'?current.filer:current.accused} shot={screen==='hearing'?hearing.phase:'wide'} take={stageTake} active={screen==='hearing' && hearing.phase!=='verdict' && !record.receipts.some(r=>r.id===receiptId)} mood={record.receipts.some(r=>r.id===receiptId)?(record.receipts.find(r=>r.id===receiptId)?.finding==='Acquit'?'happy':'shocked'):'nervous'}/><div class="case-tab">{screen==='title'||screen==='opening'||screen==='court'?'The People v. Lunch':'The People v. '+current.accused}</div></div>
  {#if screen==='folders'}<JudgeCabinet bind:archive/>{/if}
  {#if screen!=='title'}<TownRecord {record}/>{/if}
  <section class="desk">
  {#if screen==='hearing' && campaign.day>1 && record.receipts.length && !record.receipts.some(r=>r.id===receiptId)}<div class="locker-wrap">{#if wig}<p class="wig-tag">{wig==='clean'?'Bea saved the wig.':'Your replacement wig is made of jelly.'}</p>{/if}<Locker first={record.receipts[0]} trial={campaign.day===7}/>{#if yesterday}<Newspaper verdict={yesterday}/>{/if}</div>{/if}
  {#if (screen==='folders'||(screen==='hearing' && !record.receipts.some(r=>r.id===receiptId))) && campaign.slot===0}
   <CivicCouncil bind:record day={campaign.day}/>
  {/if}
  {#if screen==='hearing' && campaign.day>1 && campaign.slot===0 && !record.receipts.some(r=>r.id===receiptId)}<ReturningWitness bind:record day={campaign.day}/>{/if}
  {#if screen==='title'}
   <div class="title-copy"><p class="case-number">Case no. 001 · One missing lunch hour</p><h1 bind:this={heading} tabindex="-1">Your Dishonor!</h1><p>Someone stole noon. You have seven days, a stamp, and absolutely no qualifications.</p></div>
   <details class="quick-rules">
    <summary>How to play · read → prank → stamp</summary>
    <div class="quick-rules-body"><ol><li>Read both accounts and inspect the clue.</li><li>Press the witness, then land one prank.</li><li>Choose who pays and stamp a ridiculous order.</li></ol><p><b>Pranks earn trolling points.</b> Push gallery heat to 100 and survive the riot.</p></div>
   </details>
   <div class="start"><button class="primary" onpointerenter={preloadHearing} onfocus={preloadHearing} onclick={()=>{enableAudio();line=0;change('opening')}}>Take the bench <span>↗</span></button><p>Story intro · about 1 minute</p><button class="quiet" onclick={startQuickRun}>Quick Justice · 5 cases</button><p>Five fast hearings · about 3 minutes</p><button class="quiet" onclick={startArena}>Riot Arena · practice the gavel</button></div>
  {:else if screen==='opening'}
   <div class="testimony" aria-live="polite"><span class="speaker">{opening[line][0]}</span><h1 class="dialogue" bind:this={heading} tabindex="-1">{opening[line][1]}</h1></div>
   <div class="controls"><button class="primary" onclick={next}>{line===opening.length-1?'Take your seat':'Continue'} <span>→</span></button><button class="quiet" onclick={()=>change('court')}>Skip opening</button></div>
  {:else if screen==='hearing'}
   {#if docketError}<div role="alert"><p>The next docket could not load. Your filed ruling is saved.</p><button class="quiet" onclick={()=>{docketError=false;void advanceCase()}}>Retry the next docket</button></div>
   {:else if HearingPanel && StageControls}
    {#if hearing.phase!=='verdict' && !record.receipts.some(r=>r.id===receiptId)}<StageControls prop={current.prop} phase={hearing.phase} take={stageTake} onplay={()=>stageTake++}/>{/if}
    {#key receiptId}<HearingPanel {fast} guide={guide && campaign.run===1 && campaign.day===1 && campaign.slot===0} onguideclose={()=>guide=false} courtCase={current} bind:hearing bind:record {reduced} {receiptId} day={campaign.day} law={lawIndex===undefined?undefined:laws[lawIndex][0]} onlaw={invokeLaw} oncontinue={nextCase}/>{/key}
   {:else if hearingLoadError}<div role="alert"><p>The hearing desk could not open. Your court record is saved.</p><button class="quiet" onclick={loadHearingDesk}>Try again</button></div>
   {:else}<p role="status">Preparing the hearing desk…</p>{/if}
  {:else if screen==='trial'}
   {#if Trial && Disposition}<Trial {record} book={lawBook} onanswer={(a)=>{answer=a;screen='disposition'}}/>
   {:else if trialLoadError}<div role="alert"><p>The trial desk could not open. Your court record is saved.</p><button class="quiet" onclick={loadTrialDesk}>Try again</button></div>
   {:else}<p role="status">Preparing the trial desk…</p>{/if}
  {:else if screen==='disposition'}
   {#if Disposition}<Disposition {record} {answer} onfile={finish}/>
   {:else if trialLoadError}<div role="alert"><p>The final order could not open. Your court record is saved.</p><button class="quiet" onclick={loadTrialDesk}>Try again</button></div>
   {:else}<p role="status">Preparing the final order…</p>{/if}
  {:else if screen==='statute'}
   <div><p class="case-number">New statute · Day {campaign.day}</p><h1 class="dialogue">Your law takes effect.</h1><p>Choose the rule the court will remember.</p>
   <div class="folder-list">{#each laws.slice((campaign.day-1)*2,campaign.day*2) as law,i}<button class="primary" onclick={()=>chooseLaw(i)}>{law[0]}<small>{law[1]}</small></button>{/each}</div></div>
  {:else if screen==='riot' && riot}
   {#if RiotPanel}<RiotPanel bind:riot={riot} {untimed} {reduced} lastOrder={orders.find(o=>o.id===record.receipts.at(-1)?.orderId)?.name} onfinish={finishRiot}/>
   {:else if riotLoadError}<p role="alert">The gallery cannot be reached yet. Your verdict is saved. <button class="quiet" onclick={loadRiotPanel}>Try again</button></p>
   {:else}<p role="status">The gallery is gathering…</p>{/if}
  {:else if screen==='folders'}
   <div><p class="case-number">Day {campaign.day} · Choose a folder</p><h1 class="dialogue">Which complaint comes first?</h1><div class="folder-list">{#each offers as c}<button class="primary" onclick={()=>choose(c.id)}>{c.title}</button>{/each}</div></div>
  {:else if screen==='ending' && ending!==undefined}
   {#if EndingDesk}<EndingDesk bind:record {answer} id={ending} {archive} tp={record.score.tp} riots={record.receipts.filter(r=>r.riot).length} {reduced} onreplay={replay}/>
   {:else if endingLoadError}<p role="alert">The ending desk could not open. Your filed week is saved. <button class="quiet" onclick={loadEndingDesk}>Try again</button></p>
   {:else}<p role="status">Preparing the final record…</p>{/if}
  {:else}
   <div class="testimony"><span class="speaker">Min Potts · Court clerk</span><h1 class="dialogue" bind:this={heading} tabindex="-1">First on the docket. A sandwich with an alibi.</h1><p>Please keep the accused away from the exhibit.</p></div>
   <div class="controls"><button class="primary" onpointerenter={preloadHearing} onfocus={preloadHearing} onclick={()=>change('hearing')}>Call the first case</button><button class="quiet" onclick={()=>{line=0;change('opening')}}>Replay opening</button></div>
  {/if}
  {#if campaign.day>1 && campaign.slot===0 && yesterday && (screen==='folders'||(screen==='hearing' && campaign.offers.length===1 && !record.receipts.some(r=>r.id===receiptId)))}<GalleryReel receipts={record.receipts} day={campaign.day-1} {reduced}/>{/if}
  </section>
 </main>
 <div class="save-tools"><span role="status">{status}</span><button class="quiet" onclick={download}>Export record</button></div>
 <footer><span>A very serious court. A deeply unserious judge.</span><span>Keep your receipt.</span></footer>
 {#if communityOpen}
  {#if CommunityCourt}<CommunityCourt onclose={()=>communityOpen=false}/>
  {:else if communityLoadError}<dialog open aria-labelledby="community-load-error"><h2 id="community-load-error">The community desk is unavailable.</h2><p>Your hearing is still saved. Try opening the desk again.</p><button class="utility" onclick={openCommunity}>Try again</button><button class="utility" onclick={()=>communityOpen=false}>Close</button></dialog>
  {:else if communityLoading}<dialog open aria-live="polite"><p>Opening the community desk…</p></dialog>{/if}
 {/if}
 {#if settings}
  <dialog bind:this={dialog} oncancel={(e)=>{e.preventDefault();closeSettings()}}>
   <h2>Make yourself comfortable</h2><p>The court accommodates everyone. Except the soup.</p>
   <label><input type="checkbox" bind:checked={reduced}/> Reduce motion</label>
   <label><input type="checkbox" bind:checked={large}/> Larger text</label>
   <label><input type="checkbox" bind:checked={untimed}/> Untimed riots</label>
   <label><input type="checkbox" bind:checked={fast}/> Fast hearings</label>
   <label><input type="checkbox" bind:checked={guide}/> Show first hearing guide</label>
   <label><input type="checkbox" checked={sound} onchange={(e)=>{sound=e.currentTarget.checked;setSound(sound);if(sound)playSound('paper')}}/> Sound effects</label>
   <label><input type="checkbox" checked={musicOn} onchange={(e)=>{musicOn=e.currentTarget.checked;musicPreference=musicOn;setMusic(musicOn);if(musicOn)playTrack('court')}}/> Court music</label>
   <label><input type="checkbox" checked={voiceOn} onchange={(e)=>{voiceOn=e.currentTarget.checked;voicePreference=voiceOn;setVoice(voiceOn)}}/> Character voices</label>
   <label>Music volume <input type="range" min="0" max="1" step=".05" bind:value={musicLevel} oninput={(e)=>setMusicLevel(Number(e.currentTarget.value))}/></label>
   <label>Voice volume <input type="range" min="0" max="1" step=".05" bind:value={voiceLevel} oninput={(e)=>setVoiceLevel(Number(e.currentTarget.value))}/></label>
   <label>Effects volume <input type="range" min="0" max="1" step=".05" bind:value={volume} oninput={(e)=>setVolume(Number(e.currentTarget.value))}/></label>
   <button class="quiet" onclick={()=>importInput?.click()}>Import record</button><input type="file" accept="application/json,.json" bind:this={importInput} onchange={importFile} hidden/>
   <p class="setting-note">All dialogue is written. Music and voices start when you take the bench. If a character clip is unavailable, your browser reads that line aloud instead. You can mute either here. Untimed riots keep the same rewards.</p>
   <button class="primary" onclick={closeSettings}>Back to court</button>
  </dialog>
 {/if}
</div>
