<script lang="ts">
 import {onMount} from 'svelte'
 import {counterclaim} from '../domain/double'
 import {editions} from '../domain/catalog'
 import {durations,costumes,conditions,plainSentence,type Sentence} from '../domain/sentence'
 import {orders,findings,type CourtCase,type Finding,type OrderId} from '../domain/content'
 import GalleryForecast from './GalleryForecast.svelte'
 import {laws} from '../domain/laws'
 import {initialScore,preview,type ScoreState} from '../domain/verdict'
 import type {Hearing} from '../domain/hearing'
 let {courtCase,prank,cross=false,format=false,score=initialScore(),law,invoke=false,oninvoke,onstamp}:{courtCase:CourtCase;prank:Hearing['prank'];cross?:boolean;format?:boolean;score?:ScoreState;law?:string;invoke?:boolean;oninvoke?:()=>void;onstamp?:(f:Finding,o:OrderId,sentence?:Sentence)=>void}=$props()
 let heading=$state<HTMLElement>()
 onMount(()=>heading?.focus())
 let finding=$state<Finding>('Guilty')
 let order=$state<OrderId>('Gold')
 let all=$state(false)
 let sentence=$state(plainSentence())
 const labels={Guilty:'Convict',Acquit:'Acquit',Blame:'Blame the filer'}
 let projection=$derived(preview(score,courtCase,finding,order,prank,invoke,sentence,cross,format))
 let available=$derived(all?orders:orders.filter(o=>['Warning','Gold','Hold'].includes(o.id)))
</script>
<div class="verdict-tray">
 <h1 class="dialogue" tabindex="-1" bind:this={heading}>The court has heard enough.</h1>
 <fieldset><legend>Who pays?</legend><div class="choices">{#each findings as f}<button class={{selected:finding===f}} aria-pressed={finding===f} onclick={()=>finding=f}>{labels[f]}<small>{f==='Acquit'?'Court pays':f==='Blame'?courtCase.filer:courtCase.accused}</small></button>{/each}</div></fieldset>
 <fieldset><legend>Choose the order</legend><div class="order-options">{#each available as o}<button class={{selected:order===o.id}} aria-pressed={order===o.id} onclick={()=>{order=o.id;sentence.edition=0;if(sentence.additional===order)sentence.additional=undefined}}>{o.id==='Gold'?courtCase.gold:o.name}{#if o.id===courtCase.fit}<small>★ Fits the exhibit</small>{/if}</button>{/each}</div></fieldset>
 {#if counterclaim(courtCase.id)}
  <fieldset class="counterclaim">
   <legend>Counterclaim against {courtCase.filer}</legend>
   <p>{counterclaim(courtCase.id)}</p>
   <div class="choices">
    <button class={{selected:sentence.counter==='Guilty'}} aria-pressed={sentence.counter==='Guilty'} onclick={()=>sentence.counter='Guilty'}>Hold responsible <small>Heat +5</small></button>
    <button class={{selected:sentence.counter==='Acquit'}} aria-pressed={sentence.counter==='Acquit'} onclick={()=>sentence.counter='Acquit'}>Clear the filer <small>Heat −5</small></button>
    <button class={{selected:!sentence.counter}} aria-pressed={!sentence.counter} onclick={()=>sentence.counter=undefined}>Dismiss counterclaim</button>
   </div>
   <small>Deciding the counterclaim earns 10 points.</small>
  </fieldset>
 {/if}
 {#if !all}<button class="quiet" onclick={()=>all=true}>All 10 orders</button>{/if}
 <details class="sentence-builder">
  <summary>Add conditions to the sentence</summary>
  <p>Each extra term adds 5 gallery heat. The base order keeps its original duration.</p>
  <label>Order variant<select bind:value={sentence.edition}><option value={0}>Original order</option>{#each editions[order].slice(1) as name,i}<option value={i+1}>{name}</option>{/each}</select></label>
  <label>Second order<select value={sentence.additional??''} onchange={e=>sentence.additional=(e.currentTarget.value||undefined) as OrderId|undefined}><option value="">None</option>{#each orders.filter(o=>o.id!==order) as o}<option value={o.id}>{o.name}</option>{/each}</select></label>
  <label>Additional duty schedule<select bind:value={sentence.duration}>{#each durations as value}<option>{value}</option>{/each}</select></label>
  <label>Courtroom costume<select bind:value={sentence.costume}>{#each costumes as value}<option>{value}</option>{/each}</select></label>
  <label>Extra condition<select bind:value={sentence.condition}>{#each conditions as value}<option>{value}</option>{/each}</select></label>
 </details>
 {#if law}<button aria-pressed={invoke} onclick={oninvoke}>{invoke?'Law invoked':'Invoke law'} · {law}</button>{#if invoke}<p class="law-reply">{laws.find(l=>l[0]===law)?.[2]}</p>{/if}{/if}
 <div class="receipt" aria-live="polite"><span>Proposed ruling • Still editable</span><h2>{projection.instruction}</h2><p>{projection.gag}</p><div class="numbers"><b>+{projection.gain} trolling points</b><b>Heat {score.heat} → {projection.heat}</b></div><GalleryForecast heat={projection.heat} {finding} {order} riot={projection.riot}/>
 <p class="terms">{Object.entries(projection.terms).filter(([,n])=>n>0).map(([k,n])=>k+' +'+n).join(' · ')||'No points'}</p>
 {#if projection.riot}<p class="warning">The gallery will riot at 100 heat.</p>{:else if projection.heat>=70}<p>Bea is counting in. The gallery is getting restless.</p>{/if}
 </div>
 {#if onstamp}<button class="stamp-button" onclick={()=>onstamp?.(finding,order,sentence)}>STAMP VERDICT</button>{/if}
 <p class="hint">Review the responsible party before stamping. Your ruling will become public record.</p>
</div>
<style>
 .counterclaim{background:#e5dcf4;padding:12px;border:2px solid #7967aa;border-radius:8px}.counterclaim p{font:17px/1.4 Georgia}
 .sentence-builder{border:2px solid #7967aa;border-radius:8px;padding:12px;margin:18px 0;background:#e5dcf4}summary{cursor:pointer;min-height:44px;font-weight:700}label{display:block;margin:12px 0}select{display:block;width:100%;min-height:44px;font:inherit;background:#fffaf0;color:#29203e;border:2px solid #7967aa;border-radius:6px;padding:8px}
 .stamp-button{display:block;background:#a4312c;color:#fff4d5;box-shadow:4px 5px #29203e;font-weight:900;letter-spacing:.06em;padding:18px 28px;transform:rotate(-2deg)}
 fieldset{border:0;padding:0;margin:22px 0}legend{font-weight:800;font-size:14px;margin-bottom:10px}.choices,.order-options{display:flex;gap:10px;flex-wrap:wrap}
 button{padding:12px 16px;background:#fffaf0;border:2px solid #29203e;border-radius:8px;min-height:48px;font-weight:700;text-align:left}.selected{background:#ffd65d;box-shadow:2px 3px #29203e}small{display:block;font-size:11px;margin-top:5px;font-weight:500}
 .order-options button{flex:1;min-width:180px}.receipt{background:#fffaf0;border:2px dashed #b28a64;padding:22px;margin:16px 0}.receipt>span{font:italic 13px Georgia;color:#705479}.receipt h2{font:700 23px/1.3 Georgia}
 .receipt p{font:17px/1.5 Georgia}.numbers{display:flex;gap:18px;flex-wrap:wrap}.terms{font-size:13px!important;color:#705479}.warning{color:#a4312c;font-weight:700!important}.hint{font-size:13px;color:#705479}
 @media(max-width:600px){.choices{flex-direction:column}.choices button{width:100%}.receipt{padding:16px}.stamp-button{position:sticky;bottom:8px;z-index:20;width:100%;box-shadow:0 0 0 6px #fff4d5,3px 4px #29203e}}
</style>
