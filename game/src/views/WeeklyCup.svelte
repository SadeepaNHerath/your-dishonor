<script lang="ts">
 import {onMount} from 'svelte'
 import {findings,type Finding} from '../domain/content'
 import {cupCases,cupSchema,newCup,finishCup,scoreCup,type Cup} from '../domain/jury-cup'
 const date=new Date()
 const cases=cupCases(date)
 let cup=$state<Cup>(newCup(date))
 let playing=$state(false)
 let lastScore=$state<number|undefined>()
 let notice=$state('')
 let current=$derived(cases[cup.answers.length])
 onMount(()=>{
  try{
   const raw=localStorage.getItem('your-dishonor-jury-cup')
   if(raw){const saved=cupSchema.parse(JSON.parse(raw));if(saved.week===cup.week){cup=saved;playing=cup.answers.length>0&&cup.answers.length<cases.length}}
  }catch{}
 })
 function save(){
  try{localStorage.setItem('your-dishonor-jury-cup',JSON.stringify(cup))}
  catch{notice='The scoreboard could not be saved on this browser.'}
 }
 function choose(f:Finding){
  if(!playing||!current)return
  cup={...cup,answers:[...cup.answers,f]}
  if(cup.answers.length===cases.length){
   lastScore=scoreCup(cup.answers,date)
   cup=finishCup(cup,date);playing=false
  }
  save()
 }
 function start(){if(cup.scores.length>=50)return;lastScore=undefined;playing=true;cup={...cup,answers:[]};save()}
 let ranked=$derived(cup.scores.map((score,i)=>({score,player:i+1})).sort((a,b)=>b.score-a.score||a.player-b.player))
</script>
<section class="cup">
 <h3>Weekly jury cup</h3>
 <p>Five cases, one point per matching finding. Pass the device between judges. The same cases appear for everyone this week.</p>
 {#if playing && current}
  <p><b>Judge {cup.scores.length+1} · Case {cup.answers.length+1} of {cases.length}</b></p>
  <h4>{current.title}</h4><p>{current.filer} · {current.claim}</p><p>{current.accused} · {current.defence}</p><p><b>Evidence</b> · {current.evidence}</p>
  <div class="choices">{#each findings as f}<button onclick={()=>choose(f)}>{f}</button>{/each}</div>
 {:else}
  {#if lastScore!==undefined}<p role="status">Judge filed {lastScore} of {cases.length} points. Pass the device.</p>{/if}
  <button onclick={start} disabled={cup.scores.length>=50}>Start judge {cup.scores.length+1}</button>
 {/if}
 {#if ranked.length}
  <h4>Local standings</h4>
  <ol>{#each ranked as row}<li>Judge {row.player} · {row.score}/{cases.length}</li>{/each}</ol>
 {/if}
 <p role="status">{notice}</p>
 <p>Standings stay on this device for the current UTC week. Scores are informal and unverified.</p>
</section>
<style>
 .cup{border:2px solid #b28a64;background:#fffaf0;padding:16px;margin:16px 0}
 .choices{display:flex;gap:8px;flex-wrap:wrap}
 button{min-height:44px;border:2px solid #7967aa;background:#e5dcf4;border-radius:8px;padding:8px 12px;font-weight:700}
</style>
