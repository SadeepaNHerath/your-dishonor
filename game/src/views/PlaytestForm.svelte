<script lang="ts">
 import {playtestSchema,feedbackText,feedbackIssue,summarizeRun,type Playtest} from '../domain/playtest'
 import type {CourtRecord} from '../domain/record'
 let {record}:{record?:CourtRecord}=$props()
 let hasPlayed=$derived(Boolean(record?.receipts.length))
 let rating=$state<number|undefined>()
 let clarity=$state<number|undefined>()
 let comedy=$state<number|undefined>()
 let replay=$state<Playtest['replay']|undefined>()
 let optionalDiscovery=$state<Playtest['optionalDiscovery']|undefined>()
 let callback=$state<Playtest['callback']|undefined>()
 let jokeCaseId=$state<string|undefined>()
 let jokeReaction=$state<Playtest['jokeReaction']|undefined>()
 let device=$state<Playtest['device']|undefined>()
 let friction=$state('')
 let includeRun=$state(false)
 let report=$state<Playtest|undefined>()
 let message=$state('')
 function prepare(){
  const result=playtestSchema.safeParse({rating,clarity,comedy,replay,playDepth:hasPlayed?'played':'not_played',optionalDiscovery,callback,jokeCaseId,jokeReaction,device,friction})
  if(!result.success){message='Choose both ratings and a device before preparing feedback.';return}
  report=playtestSchema.parse({...result.data,...(record&&includeRun?{run:summarizeRun(record.receipts)}:{})});message='Review the report before sharing it.'
 }
 function download(json=false){
  if(!report)return
  const url=URL.createObjectURL(new Blob([json?JSON.stringify(report,null,2):feedbackText(report)],{type:json?'application/json':'text/plain'}))
  const a=document.createElement('a');a.href=url;a.download='your-dishonor-playtest.'+(json?'json':'txt');a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
 }
</script>
<section class="feedback" aria-label="Voluntary playtest feedback">
 <h3>Playtest feedback</h3>
 <p>Share your experience if you wish. Nothing is sent until you choose to submit on GitHub. Avoid personal information.</p>
 {#if report}
  <pre>{feedbackText(report)}</pre>
  <a href={feedbackIssue(report)} target="_blank" rel="noreferrer">Review on GitHub ↗</a>
  <button onclick={()=>download()}>Save a copy</button>
  <button onclick={()=>download(true)}>Save JSON for review</button>
  <button onclick={()=>{report=undefined;message=''}} >Edit feedback</button>
 {:else}
  <form onsubmit={(e)=>{e.preventDefault();prepare()}}>
   <label>Enjoyment <select required bind:value={rating}><option value={undefined}>Choose a rating</option>{#each Array.from({length:10},(_,i)=>i+1) as n}<option value={n}>{n}/10</option>{/each}</select></label>
   <label>Clarity <select required bind:value={clarity}><option value={undefined}>Choose a rating</option>{#each Array.from({length:10},(_,i)=>i+1) as n}<option value={n}>{n}/10</option>{/each}</select></label>
   <label>How funny was it? <select bind:value={comedy}><option value={undefined}>Skip this question</option>{#each Array.from({length:10},(_,i)=>i+1) as n}<option value={n}>{n}/10</option>{/each}</select></label>
   {#if hasPlayed}<label>Would you play another week? <select required bind:value={replay}><option value={undefined}>Choose an answer</option><option value="yes">Yes</option><option value="maybe">Maybe</option><option value="no">No</option></select></label>{:else}<p class="preplay">This form is marked as a first-time visit. Replay intent will be asked after you play.</p>{/if}
   <label>Did you find the optional evidence systems? <select bind:value={optionalDiscovery}><option value={undefined}>Skip this question</option><option value="both">I tried both evidence matching and cross-examination</option><option value="one">I tried one of them</option><option value="none">I did not find either one</option><option value="unsure">I saw them but didn’t try them</option></select></label>
   <label>Did an earlier choice come back in the campaign? <select bind:value={callback}><option value={undefined}>Skip this question</option><option value="understood">I noticed it and understood the connection</option><option value="noticed_unsure">I noticed it but wasn’t sure why</option><option value="missed">I didn’t notice a callback</option><option value="not_reached">I didn’t reach that part</option></select></label>
   {#if hasPlayed}<label>Which filed case had the clearest joke? <select bind:value={jokeCaseId}><option value={undefined}>Skip this question</option>{#each record?.receipts??[] as receipt}<option value={receipt.caseId}>{receipt.caseId}</option>{/each}</select></label><label>How did that joke land? <select bind:value={jokeReaction}><option value={undefined}>Skip this question</option><option value="landed">It landed</option><option value="flat">It fell flat</option><option value="confusing">It was confusing</option></select></label>{/if}
   <label>Device <select required bind:value={device}><option value={undefined}>Choose a device</option><option value="phone">Phone</option><option value="tablet">Tablet</option><option value="desktop">Desktop</option><option value="other">Other</option></select></label>
   <label>What was confusing, memorable, funny or flat? <textarea maxlength="500" bind:value={friction} rows="3"></textarea></label>
   {#if record}<label class="run-choice"><input type="checkbox" bind:checked={includeRun}/> Include aggregate stats from this week (hearings, order variety and riots)</label>{/if}
   <button type="submit">Prepare feedback</button>
  </form>
 {/if}
 <p role="status">{message}</p>
</section>
<style>
 .feedback{background:#fffaf0;border:2px solid #b28a64;padding:16px;margin:12px 0}
.run-choice{display:flex;align-items:flex-start;gap:10px}.run-choice input{width:20px;height:20px;flex:none;margin:0}
 label{display:block;margin:10px 0;font-weight:700}select,textarea{display:block;width:100%;font:inherit;min-height:44px;padding:8px;border:2px solid #7967aa;border-radius:6px;background:white;color:#29203e}
 button,a{display:inline-block;min-height:44px;padding:10px 14px;border:2px solid #7967aa;background:#e5dcf4;border-radius:6px;font-weight:700;color:#29203e}
 pre{white-space:pre-wrap;overflow-wrap:anywhere;font:16px/1.4 Georgia}p{font:16px/1.4 Georgia}
</style>
