<script lang="ts">
 import {bossAbilities,canUseBossAbility,useBossAbility} from '../domain/boss-abilities'
 import {bosses} from '../domain/bosses'
 import {onMount} from 'svelte'
 import {resolveBeat,timedStrike,callBea,chargedSlam,drawCurtain,emergencyRecess,resumeRiot,type Riot} from '../domain/riot'
 import {playSound} from '../platform/audio'
 import RiotTheatre from './RiotTheatre.svelte'
 import GavelImpact from './GavelImpact.svelte'
 let {riot=$bindable(),untimed=false,reduced=false,lastOrder='the last order',onfinish}:{riot:Riot;untimed?:boolean;reduced?:boolean;lastOrder?:string;onfinish:()=>void}=$props()
 let boss=$derived(riot.boss===undefined?undefined:bosses[riot.boss])
 let bossAbility=$derived(riot.boss===undefined?undefined:bossAbilities[riot.boss])
 let arcade:HTMLDialogElement
 let impact=$state<{hit:boolean;combo:number;id:number}|undefined>()
 let impactTimer:ReturnType<typeof setTimeout>|undefined
 let ready=$state(false)
 let slamFlash=$state(false)
 let combatMessage=$state('Land three hits to charge a slam. Bea can cover one missed strike.')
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
  const hit=next.hits>riot.hits
  clear();riot=next;playSound('boing')
  clearTimeout(impactTimer);impact={hit,combo:next.combo,id:next.beat}
  impactTimer=setTimeout(()=>impact=undefined,550)
  after()
 }
 function slam(){
  const next=chargedSlam(riot)
  if(next===riot)return
  clear();riot=next;playSound('stamp');slamFlash=true
  clearTimeout(impactTimer);impact={hit:true,combo:riot.combo,id:riot.beat}
  impactTimer=setTimeout(()=>{impact=undefined;slamFlash=false},550)
  combatMessage='The gavel clears every lane. The gallery checks that it still has knees.'
  after()
 }
 function assist(){
  const next=callBea(riot)
  if(next===riot)return
  riot=next;combatMessage='Bea raises her tray. Your next missed strike is covered.'
 }
 function scenery(){
  const next=drawCurtain(riot)
  if(next===riot)return
  riot=next;combatMessage=boss?.coverLine??'The courtroom curtain catches two attacks. It may require repairs.'
 }
 function bossMove(){
  const next=useBossAbility(riot)
  if(next===riot)return
  const advanced=next.beat!==riot.beat
  riot=next;combatMessage=bossAbility?.description??'The gallery accepts your request.'
  playSound('paper')
  if(advanced)after()
 }
 function pause(){clear();riot={...riot,paused:true};ready=false}
 function recess(){
  const next=emergencyRecess(riot)
  if(next===riot)return
  clear();riot=next;ready=false
 }
 function resume(){riot=resumeRiot(riot);cue()}
 function key(e:KeyboardEvent){if(e.repeat||(document.querySelector('dialog[open]')!==arcade))return;if(e.key.toLowerCase()==='g'){e.preventDefault();bossMove();return}if(e.key.toLowerCase()==='r'){e.preventDefault();recess();return}if(e.key.toLowerCase()==='c'){e.preventDefault();scenery();return}if(e.key.toLowerCase()==='s'){e.preventDefault();slam();return}if(e.key.toLowerCase()==='b'){e.preventDefault();assist();return}const n=Number(e.key);if(n>=1&&n<=3){e.preventDefault();swing(n-1)}}
 onMount(()=>{mode=untimed;arcade.showModal();playSound('sticks');cue();return ()=>{clear();clearTimeout(impactTimer);arcade.close()}})
</script>
<svelte:window onkeydown={key} onblur={pause}/>
<svelte:document onvisibilitychange={()=>{if(document.hidden)pause()}}/>
<dialog class="arcade" bind:this={arcade} aria-label="Gallery riot arcade" oncancel={(e)=>{e.preventDefault();pause()}}>
 <div class={["riot-panel",{still:reduced}]}>
 <p class="case-number">Gallery riot · Beat {Math.min(10,riot.beat+1)} of 10</p>
 <h1 class="dialogue">{riot.done?(riot.hits>=7?'Order restored!':'The jelly wins.'): 'Protect the custard!'}</h1>
 {#if riot.done}
  <p>{riot.slams??0} charged slams · {riot.assists??0} calls for help</p>
  <p>{riot.hits} hits. {riot.hits>=7?'Bea saves your wig.':'Bea issues a replacement jelly wig.'}</p>
  <button class="primary" onclick={onfinish}>File the riot report</button>
 {:else if riot.paused}
  {#if riot.inRecess}<h2>Emergency recess</h2><p>Bea holds the next attack. Resume when ready for a fresh response window.</p>{:else}<p>The gallery is waiting. Resume when ready.</p>{/if}<button class="primary" onclick={resume}>Resume riot</button>
 {:else}
  {#if boss}<p class="boss"><b>{boss.name}</b> · {riot.beat<6?'Gallery entrance':'Final round'}<br/>“{boss.chant}”</p>{/if}
  <div class={["stage-wrap",{slam:slamFlash,shielded:riot.shield}]}>
   <RiotTheatre {riot} {ready} {reduced} {lastOrder}/>
   {#if impact}{#key impact.id}<GavelImpact hit={impact.hit} combo={impact.combo} {reduced}/>{/key}{/if}
  </div>
  <p class="incoming-cue" role="status" aria-live="polite" aria-atomic="true">{boss && riot.beat>=6?boss.prop:threats[riot.beat]} · {lanes[riot.lanes[riot.beat]]} lane</p>
  <div class="lanes">{#each lanes as lane,i}<button class={{active:ready&&riot.lanes[riot.beat]===i}} onclick={()=>swing(i)}>{lane}<small>Key {i+1}</small></button>{/each}</div>
  <p>{riot.hits} hits · Combo {riot.combo}</p>
  {#if bossAbility && riot.beat>=6}
   <button class="secondary boss-move" disabled={!canUseBossAbility(riot)} onclick={bossMove}>
    {bossAbility.name} <small>Key G · {riot.bossMoveUsed?'Used this riot':bossAbility.description}</small>
   </button>
  {/if}
  <div class="abilities">
   <button class="primary" disabled={(riot.charge??0)<3} onclick={slam}>Charged slam · {riot.charge??0}/3 <small>Key S · Clears the current attack in every lane</small></button>
   <button class="secondary" disabled={riot.sceneryUsed} onclick={scenery}>Draw curtain <small>Key C · Covers two misses per riot</small></button>
   <button class="secondary" disabled={riot.recessUsed} onclick={recess}>Emergency recess <small>Key R · Pause the timer once per riot</small></button>
   <button class="secondary" disabled={(riot.assists??0)>=1} onclick={assist}>Summon Bea <small>Key B · Covers one miss per riot</small></button>
  </div>
  <p class="combat-message" role="status">{combatMessage}</p>
  {#if (riot.curtain??0)>0}<p class="shield-note">Curtain protection: {riot.curtain} misses remaining.</p>{/if}
  {#if riot.shield}<p class="shield-note">Bea is guarding your next missed strike.</p>{/if}
  <button class="quiet" onclick={()=>{mode=!mode;cue()}}>{mode?'Use timed play':'Use untimed play'}</button>
  <button class="quiet" onclick={()=>{clear();riot={...riot,done:true};}}>Let Bea handle it</button>
 {/if}
</div>
</dialog>
<style>
 .arcade{position:fixed;inset:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;border:0;border-radius:0;box-shadow:none;background:radial-gradient(ellipse at top,#e0c3e6,#b499c8 70%,#8b709f);padding:clamp(14px,4vw,44px);overflow:auto}
 .arcade[open]{display:flex;align-items:safe center;justify-content:center}
 .riot-panel{width:min(100%,850px);background:#fff2d2;border:4px solid #29203e;border-radius:14px;padding:clamp(14px,3vw,30px);box-shadow:7px 8px #493b62}
 .boss-move{width:100%;padding:12px;border:2px solid #7967aa;border-radius:8px;margin-bottom:12px}.boss-move small{display:block}.boss-move:disabled{opacity:.55}
 .boss{padding:12px;background:#e5dcf4;border-left:5px solid #7967aa;font:17px/1.4 Georgia}
 .stage-wrap{position:relative}
 .abilities{display:flex;gap:10px;flex-wrap:wrap}.abilities button{flex:1;min-width:180px;padding:12px;border:2px solid #29203e;border-radius:8px;min-height:60px}.abilities small{display:block;font-size:12px;font-weight:400;margin-top:5px}
 .abilities button:disabled{opacity:.55;cursor:default}.combat-message{font:16px/1.4 Georgia}.shield-note{padding:10px;background:#d1e5cf;border:2px solid #50705b}
 .shielded{outline:4px solid #50705b;outline-offset:3px}.slam:after{content:'';position:absolute;inset:10%;border:8px solid #ffd65d;border-radius:50%;pointer-events:none;animation:shock .5s ease-out both}
 @keyframes shock{from{scale:.2;opacity:1}to{scale:1.2;opacity:0}}
 .still .slam:after,:global(.reduced) .slam:after{animation:none}
 @media(prefers-reduced-motion:reduce){.slam:after{animation:none}}
 .lanes button:active{transform:translateY(2px)}.lanes{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:20px 0}
 .lanes button{background:#e4dcfa;border:3px solid #29203e;border-radius:8px;padding:18px 4px;font-weight:800;min-height:76px}
 .lanes button.active{background:#ffd65d;box-shadow:3px 4px #29203e}.lanes small{display:block;font-weight:400}
</style>
