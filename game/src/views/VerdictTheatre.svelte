<script lang="ts">
 import Puppet from './Puppet.svelte'
 import EvidenceObject from './EvidenceObject.svelte'
 import {editionPayoff} from '../domain/edition-payoffs'
 import {editionName} from '../domain/catalog'
 import OrderArt from './OrderArt.svelte'
 import {characterFor} from '../domain/cast'
 import {week} from '../content/week'
 import ExhibitArt from './ExhibitArt.svelte'
 import StageEffects from './StageEffects.svelte'
 import type {Verdict} from '../domain/verdict'
 import type {OrderId} from '../domain/content'
 let {receipt,reduced=false}:{receipt:Verdict;reduced?:boolean}=$props()
 let take=$state(0)
 let expression=$state<'nervous'|'happy'|'shocked'>('nervous')
 $effect(()=>{
  take;receipt;reduced
  if(reduced||matchMedia('(prefers-reduced-motion: reduce)').matches){
   expression=receipt.finding==='Acquit'?'happy':'shocked'
   return
  }
  expression='nervous'
  const reaction=setTimeout(()=>expression='shocked',650)
  const payoff=setTimeout(()=>expression=receipt.finding==='Acquit'?'happy':'shocked',2100)
  return ()=>{clearTimeout(reaction);clearTimeout(payoff)}
 })
 const captions:Record<OrderId,string[]>={
  Warning:['The door approaches','The door misses by an entire court','Consequences requests a forwarding address'],
  Repair:['The crew measures the problem','The tiny invoice grows','The crew measures the invoice'],
  Gold:['The gold stamp unfolds','The special order takes effect','The court requests a receipt'],
  Apologies:['The apology printer starts','Sorry rolls across the floor','The printer needs an apology'],
  Jury:['The jury wig descends','A smaller wig appears','The wig requests a recess'],
  Hold:['The handset rings','Estimated wait: 999 years','Your call is important to the phone'],
  Monday:['The calendar flips','Monday spits out a ticket','Sunday sends it back'],
  Moon:['The moon lands in the till','A miniature tide rises','The moon demands a receipt'],
  Mayor:['The mayoral sash drops','The inbox arrives','The inbox elects itself'],
  Vowel:['The vowel leaves the sentence','The sentence limps back','The alphabet files an objection']
 }
 let lines=$derived(captions[receipt.orderId])
 let exhibit=$derived(week.find(c=>c.id===receipt.caseId)?.prop??'person')
 let kind=$derived(characterFor(receipt.target))
</script>
<div class={['theatre',receipt.orderId,{still:reduced}]} aria-label={'Cartoon performance for '+receipt.target+(receipt.sentence?.costume && receipt.sentence.costume!=='Court clothes'?' wearing a '+receipt.sentence.costume.toLowerCase(): '')}>
 {#key take}
  <div class="set">
   <div class="spotlight"></div>
   <div class="backdrop"></div>
   <StageEffects order={receipt.orderId} still={reduced}/>
   <div class="actor"><div class="body"><Puppet {kind} {expression} costume={receipt.sentence?.costume}/></div></div>
   <div class="prop"><OrderArt order={receipt.orderId}/></div>
   {#if receipt.sentence?.additional && receipt.sentence.additional!==receipt.orderId}
    <div class="second-prop" aria-hidden="true"><OrderArt order={receipt.sentence.additional}/></div>
   {/if}
   {#if receipt.sentence?.edition}
    <div class={['edition-stage','edition-'+receipt.sentence.edition]} aria-hidden="true">
     <EvidenceObject object={editionPayoff(receipt.orderId,receipt.sentence.edition).prop} label={editionName(receipt.orderId,receipt.sentence.edition)}/>
    </div>
   {/if}
   <div class="impact" aria-hidden="true">✦</div>
   {#if receipt.orderId==='Jury'}
    <div class="costume jury-wig" aria-hidden="true"><svg viewBox="0 0 100 40"><path d="M7 32Q0 16 15 13Q15 0 32 6Q45-5 56 5Q72-3 81 9Q99 9 95 32L82 37 75 23 23 23 18 37Z" fill="#fff4d7" stroke="#29203e" stroke-width="3"/><path d="M16 17q10-5 12 4m8-10q10-4 12 5m11-7q12-3 15 9m7-3q10 2 9 10" fill="none" stroke="#a78d79" stroke-width="3"/></svg></div>
   {:else if receipt.orderId==='Mayor'}
    <div class="costume sash" aria-hidden="true">MAYOR</div>
   {:else if receipt.orderId==='Hold'}
    <svg class="cord" viewBox="0 0 180 110" aria-hidden="true"><path d="M4 4q15 10 4 18t6 18q15 8 4 15t8 13q22 14 57 9t83 17" fill="none" stroke="#29203e" stroke-width="4" stroke-linecap="round"/></svg>
   {:else if receipt.orderId==='Vowel'}
    <div class="costume vowel" aria-hidden="true">E</div>
   {:else if receipt.orderId==='Repair'}
    <div class="costume measure" aria-hidden="true">↔</div>
   {:else if receipt.orderId==='Gold'}
    <div class="costume gold-seal" aria-hidden="true">★</div>
    {#if !receipt.sentence?.edition}<div class="costume special" aria-hidden="true"><ExhibitArt prop={exhibit} caseId={receipt.caseId}/></div>{/if}
   {/if}
   {#if receipt.orderId==='Hold'}
    <div class="readout" aria-hidden="true"><span>999 YEARS</span><span>998 YEARS</span><span>PLEASE HOLD</span></div>
   {:else if receipt.orderId==='Monday'}
    <div class="calendar-page" aria-hidden="true">TUE<br/><small>return to MON</small></div>
   {:else if receipt.orderId==='Vowel'}
    <div class="letters" aria-hidden="true">A E I O U</div>
   {/if}
   {#if receipt.orderId==='Apologies'||receipt.orderId==='Repair'||receipt.orderId==='Gold'||receipt.orderId==='Mayor'}
    <div class="papers" aria-hidden="true">{#each [0,1,2,3,4] as i}<i style={'--i:'+i}></i>{/each}</div>
   {:else if receipt.orderId==='Jury'}
    <div class="wig" aria-hidden="true"><OrderArt order="Jury"/></div>
   {:else if receipt.orderId==='Moon'}
    <div class="tide" aria-hidden="true"></div>
   {:else if receipt.orderId==='Monday'||receipt.orderId==='Hold'||receipt.orderId==='Vowel'}
    <div class="bubble" aria-hidden="true">{receipt.orderId==='Hold'?'♪ … ♪':receipt.orderId==='Monday'?'MON!':'E…?'}</div>
   {/if}
   <div class="nameplate">{receipt.target}</div>
  </div>
  <div class="captions" aria-hidden="true"><span>{lines[0]}</span><span>{lines[1]}</span><span>{lines[2]}</span></div>
 {/key}
</div>
<button class="replay" onclick={()=>take++}>↻ Replay performance</button>
<p class="sr-only">{lines.join('. ')}.</p>
<style>
 .theatre{border:3px solid #29203e;border-radius:12px;overflow:hidden;background:#f2d7a1;box-shadow:4px 4px #29203e;margin:14px 0 6px}
 .set{height:clamp(250px,34vw,360px);position:relative;overflow:hidden;background:linear-gradient(#957baa,#d9b8c5 75%,#ad795f 75%);isolation:isolate}
 .backdrop{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 48px,#60457522 48px 53px);border-left:18px solid #714c69;border-right:18px solid #714c69}
 .set:after{content:'';position:absolute;inset:76% 0 0;pointer-events:none;background:repeating-linear-gradient(100deg,transparent 0 65px,#69495255 66px 69px);z-index:-1}
 .backdrop:after{content:'';position:absolute;inset:10% 7% 25%;border:2px solid #7b5e88;background:repeating-linear-gradient(90deg,transparent 0 17%,#805e882e 17% 18%);border-radius:40% 40% 0 0}
 .readout,.calendar-page,.letters{position:absolute;z-index:2;background:#fff3c9;border:2px solid #29203e;padding:4px 8px;font:900 clamp(10px,1.6vw,18px) Arial}
 .readout{left:63%;top:8%;animation:pop 3.2s both}
 .readout span{position:absolute;white-space:nowrap;opacity:0;left:8px;top:4px}
 .readout span:first-child{position:static;opacity:1;animation:read1 3.2s both}
 .readout span:nth-child(2){animation:read2 3.2s both}
 .readout span:last-child{animation:read3 3.2s both}
 @keyframes read1{0%,30%{opacity:1}31%,100%{opacity:0}}
 @keyframes read2{0%,30%{opacity:0}31%,60%{opacity:1}61%,100%{opacity:0}}
 @keyframes read3{0%,60%{opacity:0}61%,100%{opacity:1}}
 .calendar-page{left:51%;top:25%;transform-origin:top;animation:flip 3.2s both}
 .letters{left:49%;top:30%;animation:vowel 3.2s both}
 .cord{position:absolute;left:54%;top:45%;width:27%;height:39%;pointer-events:none}
 .spotlight{position:absolute;inset:-50% -30%;background:radial-gradient(ellipse at 50% 45%,#fff3aeaa,transparent 46%);animation:lights 3.2s ease-in-out both}
 .edition-stage{position:absolute;left:8%;top:18%;width:20%;height:35%;z-index:3;pointer-events:none;animation:edition-enter 3.2s both}
 .edition-2{animation-name:edition-spin}.edition-3{animation-name:edition-bounce}.edition-4{animation-name:edition-slide}
 @keyframes edition-enter{0%,15%{opacity:0;transform:scale(.3)}30%{opacity:1;transform:scale(1.12)}45%,100%{opacity:1;transform:scale(1)}}
 @keyframes edition-spin{0%,15%{opacity:0;transform:rotate(-180deg) scale(.4)}40%,100%{opacity:1;transform:rotate(0) scale(1)}}
 @keyframes edition-bounce{0%,15%{opacity:0;transform:translateY(-80%)}30%{opacity:1;transform:translateY(15%)}45%,100%{opacity:1;transform:translateY(0)}}
 @keyframes edition-slide{0%,15%{opacity:0;transform:translateX(-70%)}35%,100%{opacity:1;transform:translateX(0)}}
 .still .edition-stage{animation:none}
 @media(prefers-reduced-motion:reduce){.edition-stage{animation:none}}
 .second-prop{position:absolute;right:3%;top:5%;width:16%;height:30%;z-index:3;transform:rotate(9deg)}
 .actor{position:absolute;left:34%;bottom:17px;width:34%;height:94%;transform-origin:50% 100%;animation:react 3.2s ease-in-out both}
 .prop{position:absolute;left:67%;top:20%;width:24%;height:48%;transform-origin:center;animation:enter 3.2s ease-in-out both}
 .impact{position:absolute;left:47%;top:6%;font-size:38px;color:#ffe268;text-shadow:2px 2px #29203e;animation:impact 3.2s both;pointer-events:none}
 .costume{position:absolute;z-index:2;pointer-events:none}
 .jury-wig{left:43%;top:10%;width:17%;height:20%;animation:drop-wig 3.2s both}
 .sash{left:43%;top:51%;background:#ffd35f;border:2px solid #29203e;padding:3px;font-weight:900;font-size:12px;animation:sash 3.2s both}
 .handset{left:52%;top:29%;width:15%;height:27%;animation:handset 3.2s both}
 .vowel{left:49%;top:30%;font:900 28px Georgia;color:#fff4d7;text-shadow:2px 2px #29203e;animation:vowel 3.2s both}
 .measure{left:40%;top:57%;width:23%;border:2px solid #29203e;background:repeating-linear-gradient(90deg,#ffce58 0 8px,#d78d3a 8px 10px);text-align:center;animation:measure 3.2s both}
 .special{left:36%;top:48%;width:15%;height:24%;animation:drop-wig 3.2s both}
 .gold-seal{left:49%;top:58%;color:#ffd65d;background:#a4312c;border:2px solid #29203e;border-radius:50%;padding:3px 7px;animation:drop-wig 3.2s both}
 @keyframes impact{0%,10%{opacity:0;transform:scale(.4)}14%{opacity:1;transform:scale(1.5)}25%,100%{opacity:0;transform:scale(2)}}
 @keyframes drop-wig{0%,15%{transform:translateY(-160%);opacity:0}25%{opacity:1;transform:translateY(20%)}38%,60%{transform:translateY(0) rotate(-4deg)}75%,100%{transform:translateY(0)}}
 @keyframes sash{0%,15%{opacity:0;transform:translateY(-160%) rotate(-45deg)}30%,100%{opacity:1;transform:rotate(-35deg)}}
 @keyframes handset{0%,15%{opacity:0;transform:translateX(90%)}30%,75%{opacity:1;transform:rotate(-15deg)}40%,60%{transform:rotate(12deg)}50%{transform:rotate(-12deg)}100%{opacity:1;transform:rotate(0)}}
 @keyframes vowel{0%,20%{opacity:0;transform:none}25%{opacity:1}70%{transform:translate(90%,-40%) rotate(30deg)}100%{opacity:0;transform:translate(130%,20%)}}
 @keyframes measure{0%,15%{transform:scaleX(.1);opacity:0}35%,70%{transform:scaleX(1);opacity:1}100%{opacity:1}}
 .Warning .prop{animation-name:door}.Warning .actor{animation-name:step}
 .Apologies .papers i{width:45px;height:24px;animation-name:paper}
 .Gold .prop{animation-name:stamp}
 .Repair .prop{animation-name:phone}
 .Jury .prop{opacity:.65}
 .Hold .prop{animation-name:ring-phone}
 @keyframes ring-phone{0%,12%{opacity:0;transform:translate(25%,-60%)}22%{opacity:1}38%,58%{transform:translate(-58%,14%) rotate(-12deg)}48%,68%{transform:translate(-58%,14%) rotate(12deg)}85%,100%{transform:translate(-48%,10%)}}
 .Hold .actor{animation-name:phone}
 .Monday .bubble{animation-name:pop}.Moon .prop{animation-name:float}
 .Mayor .prop{animation-name:stamp}.Vowel .bubble{animation-name:pop}
 @keyframes door{0%,15%{opacity:0;transform:translateX(30%)}35%,55%{opacity:1;transform:translateX(-90%)}80%,100%{opacity:1;transform:translateX(0)}}
 @keyframes stamp{0%,15%{opacity:0;transform:translateY(-90%)}25%{opacity:1;transform:translateY(45%) scale(1.2)}40%,100%{transform:none}}
 .body{width:100%;height:100%;transform-origin:50% 100%;animation:squash 3.2s ease-in-out both}
 .Warning .body,.Monday .body{animation-name:hop}
 .Repair .body,.Apologies .body{animation-name:shiver}
 .Gold .body,.Mayor .body{animation-name:bow}
 .Jury .body,.Hold .body{animation-name:squash}
 .Moon .body{animation-name:moon-bob}
 .Vowel .body{animation-name:hop}
 .actor :global(.head){animation:head-recoil 3.2s ease-in-out both}
 @keyframes squash{0%,18%,100%{transform:none}25%{transform:scale(1.12,.83)}37%{transform:scale(.94,1.07)}52%{transform:scale(1.03,.97)}70%{transform:none}}
 @keyframes hop{0%,18%,100%{transform:none}24%{transform:scale(1.08,.87)}38%{transform:translateY(-12%) scale(.95,1.05)}50%{transform:scale(1.1,.85)}62%{transform:translateY(-4%)}75%{transform:none}}
 @keyframes shiver{0%,18%,65%,100%{transform:none}25%,35%,45%,55%{transform:skewX(-6deg)}30%,40%,50%,60%{transform:skewX(6deg)}}
 @keyframes bow{0%,18%,100%{transform:none}30%,55%{transform:skewX(-9deg) scaleY(.94)}40%,65%{transform:skewX(4deg)}}
 @keyframes moon-bob{0%,100%{transform:none}30%,70%{transform:translateY(-8%) rotate(-4deg)}50%{transform:translateY(-12%) rotate(4deg)}}
 @keyframes head-recoil{0%,18%,75%,100%{transform:none}28%{transform:rotate(-12deg)}40%{transform:rotate(8deg)}55%{transform:rotate(-5deg)}}
 .nameplate{position:absolute;bottom:6px;left:20%;width:60%;text-align:center;background:#f9d47d;border:2px solid #29203e;border-radius:4px;font:700 13px Georgia;padding:4px;z-index:3}
 .papers i{position:absolute;left:60%;top:48%;width:28px;height:19px;background:#fff5d8;border:2px solid #29203e;animation:paper 2s ease-out both;animation-delay:calc(.3s + var(--i)*.13s)}
 .wig{position:absolute;left:40%;top:0;width:22%;height:25%;animation:wig 3.2s ease both}
 .tide{position:absolute;bottom:0;left:0;width:100%;height:35%;background:#78c6cc99;border-top:4px wavy #4c93aa;animation:tide 3.2s ease both}
 .bubble{position:absolute;left:63%;top:4%;background:#fff9de;border:2px solid #29203e;border-radius:50%;padding:7px;font-weight:900;animation:pop 3.2s both}
 .captions{position:relative;background:#29203e;color:#fff3ce;padding:8px 12px;min-height:35px;font:italic 14px Georgia}
 .captions span{position:absolute;left:12px;top:8px;opacity:0;animation:caption 3.2s steps(1) both}
 .captions span:nth-child(2){animation-delay:1s}.captions span:nth-child(3){animation-delay:2s}
 .replay{border:0;background:transparent;text-decoration:underline;font-weight:700;min-height:44px}
 @keyframes lights{0%{transform:translateX(20%)}40%{transform:translateX(-8%)}100%{transform:none}}
 @keyframes enter{0%{transform:translate(100%,-70%) rotate(30deg);opacity:0}18%{opacity:1}35%{transform:translate(-40%,25%) rotate(-12deg)}50%{transform:translate(-30%,12%) rotate(8deg)}75%,100%{transform:translate(0,0) rotate(0)}}
 @keyframes react{0%,17%{transform:rotate(0)}28%{transform:translateY(-8%) rotate(-10deg)}42%{transform:rotate(8deg)}57%{transform:rotate(-5deg)}75%,100%{transform:rotate(0)}}
 .Warning .actor{animation-name:step} .Hold .actor{animation-name:phone} .Monday .prop{animation-name:flip}
 .Moon .actor{animation-name:float} .Jury .actor{animation-name:wiggle} .Vowel .actor{animation-name:step}
 .Mayor .actor{animation-name:wiggle} .Apologies .actor,.Repair .actor{animation-name:phone}
 @keyframes step{0%,20%{transform:none}35%{transform:translateX(-12%) rotate(-8deg)}50%{transform:translateX(12%) rotate(8deg)}70%,100%{transform:none}}
 @keyframes phone{0%,20%{transform:none}30%,50%,70%{transform:rotate(-7deg)}40%,60%{transform:rotate(7deg)}85%,100%{transform:none}}
 @keyframes flip{0%{transform:translateY(-70%) rotate(-25deg);opacity:0}20%{opacity:1}35%,65%{transform:rotateY(180deg)}85%,100%{transform:rotateY(360deg)}}
 @keyframes float{0%,100%{transform:none}35%,65%{transform:translateY(-12%) rotate(4deg)}50%{transform:translateY(-7%) rotate(-4deg)}}
 @keyframes wiggle{0%,100%{transform:none}25%,55%{transform:rotate(-9deg)}40%,70%{transform:rotate(9deg)}}
 @keyframes paper{0%{opacity:0;transform:translate(0,0)}15%{opacity:1}100%{opacity:0;transform:translate(calc((var(--i) - 2)*35px),75px) rotate(70deg)}}
 @keyframes wig{0%,15%{transform:translateY(-180%)}35%,75%{transform:translateY(30%)}100%{transform:translateY(15%)}}
 @keyframes tide{0%,100%{transform:translateY(90%)}35%,70%{transform:translateY(0)}}
 @keyframes pop{0%,20%{transform:scale(0)}35%,80%{transform:scale(1)}100%{transform:scale(.85)}}
 @keyframes caption{0%{opacity:1}31%{opacity:0}100%{opacity:0}}
 .captions span:nth-child(2){animation-name:middle;animation-delay:0s}
 .captions span:nth-child(3){animation-name:finale;animation-delay:0s}
 @keyframes middle{0%,30%{opacity:0}31%,62%{opacity:1}63%,100%{opacity:0}}
 @keyframes finale{0%,62%{opacity:0}63%,100%{opacity:1}}
 .still *{animation:none!important}.still .captions span{display:none}.still .captions span:last-child{display:block;opacity:1}
 @media(prefers-reduced-motion:reduce){*{animation:none!important}.captions span{display:none}.captions span:last-child{display:block;opacity:1}}
 .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
 @media(max-width:600px){.set{height:210px}.actor{left:29%;width:42%}.prop{left:68%;width:25%}}
</style>
