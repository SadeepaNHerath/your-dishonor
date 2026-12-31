<script lang="ts">
 import {onMount} from 'svelte'
 import {resolveBeat,timedStrike,type Riot} from '../domain/riot'
 import {playSound} from '../platform/audio'
 import RiotTheatre from './RiotTheatre.svelte'
 import GavelImpact from './GavelImpact.svelte'
 let {riot=$bindable(),untimed=false,reduced=false,lastOrder='the last order',onfinish}:{riot:Riot;untimed?:boolean;reduced?:boolean;lastOrder?:string;onfinish:()=>void}=$props()
 let arcade:HTMLDialogElement
 let impact=$state<{hit:boolean;combo:number;id:number}|undefined>()
 let impactTimer:ReturnType<typeof setTimeout>|undefined
 let ready=$state(false)
 let start=0
 let timer:ReturnType<typeof setTimeout>|undefined
 let mode=$state(false)
 let lanes=['Left','Centre','Right']
 let threats=['Lunch tin','Lunch tin','Lunch tin','Jury bench','Jury bench','Jury bench','Flying petition','Jury bench','Flying petition','Hand of objection']
 function clear(){clearTimeout(timer)}
 function cue(){
  clear();ready=false;start=performance.now()
  if(riot.done||riot.paused)return
  if(mode){ready=true;return}
  timer=setTimeout(()=>{ready=true;timer=setTimeout(()=>{riot=resolveBeat(riot,null);after()},800)},1400)
 }
 function after(){if(riot.done){clear();return}cue()}
 function swing(lane:number){
  if(riot.paused||riot.done)return
  const next=mode?resolveBeat(riot,lane):timedStrike(riot,lane,performance.now()-start)
  if(next===riot)return
  clear();riot=next;playSound('boing')
  clearTimeout(impactTimer);impact={hit:lane===next.lanes[next.beat-1],combo:next.combo,id:next.beat}
  impactTimer=setTimeout(()=>impact=undefined,550)
  after()
 }
 function pause(){clear();riot={...riot,paused:true};ready=false}
 function resume(){riot={...riot,paused:false};cue()}
 function key(e:KeyboardEvent){if(e.repeat||document.querySelector('dialog[open]'))return;const n=Number(e.key);if(n>=1&&n<=3)swing(n-1)}
 onMount(()=>{mode=untimed;arcade.showModal();playSound('sticks');cue();return ()=>{clear();clearTimeout(impactTimer);arcade.close()}})
</script>
<svelte:window onkeydown={key} onblur={pause}/>
<svelte:document onvisibilitychange={()=>{if(document.hidden)pause()}}/>
<dialog class="arcade" bind:this={arcade} aria-label="Gallery riot arcade" oncancel={(e)=>{e.preventDefault();pause()}}>
 <div class={["riot-panel",{still:reduced}]}>
 <p class="case-number">Gallery riot · Beat {Math.min(10,riot.beat+1)} of 10</p>
 <h1 class="dialogue">{riot.done?(riot.hits>=7?'Order restored!':'The jelly wins.'): 'Protect the custard!'}</h1>
 {#if riot.done}
  <p>{riot.hits} hits. {riot.hits>=7?'Bea saves your wig.':'Bea issues a replacement jelly wig.'}</p>
  <button class="primary" onclick={onfinish}>File the riot report</button>
 {:else if riot.paused}
  <p>The gallery is waiting. Resume when ready.</p><button class="primary" onclick={resume}>Resume riot</button>
 {:else}
  <div class="stage-wrap">
   <RiotTheatre {riot} {ready} {reduced} {lastOrder}/>
   {#if impact}{#key impact.id}<GavelImpact hit={impact.hit} combo={impact.combo} {reduced}/>{/key}{/if}
  </div>
  <p aria-live="polite">{threats[riot.beat]} · {lanes[riot.lanes[riot.beat]]} lane</p>
  <div class="lanes">{#each lanes as lane,i}<button class={{active:ready&&riot.lanes[riot.beat]===i}} onclick={()=>swing(i)}>{lane}<small>Key {i+1}</small></button>{/each}</div>
  <p>{riot.hits} hits · Combo {riot.combo}</p>
  <button class="quiet" onclick={()=>{mode=!mode;cue()}}>{mode?'Use timed play':'Use untimed play'}</button>
  <button class="quiet" onclick={()=>{clear();riot={...riot,done:true};}}>Let Bea handle it</button>
 {/if}
</div>
</dialog>
<style>
 .arcade{position:fixed;inset:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;border:0;border-radius:0;box-shadow:none;background:radial-gradient(ellipse at top,#e0c3e6,#b499c8 70%,#8b709f);padding:clamp(14px,4vw,44px);overflow:auto}
 .arcade[open]{display:flex;align-items:safe center;justify-content:center}
 .riot-panel{width:min(100%,850px);background:#fff2d2;border:4px solid #29203e;border-radius:14px;padding:clamp(14px,3vw,30px);box-shadow:7px 8px #493b62}
 .stage-wrap{position:relative}
 .lanes button:active{transform:translateY(2px)}.lanes{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:20px 0}
 .lanes button{background:#e4dcfa;border:3px solid #29203e;border-radius:8px;padding:18px 4px;font-weight:800;min-height:76px}
 .lanes button.active{background:#ffd65d;box-shadow:3px 4px #29203e}.lanes small{display:block;font-weight:400}
</style>
