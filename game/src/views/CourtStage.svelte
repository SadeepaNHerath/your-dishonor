<script lang="ts">
 import type {Regalia} from '../domain/progression'
 import Puppet from './Puppet.svelte'
 import ExhibitArt from './ExhibitArt.svelte'
 import CourtBusiness from './CourtBusiness.svelte'
 import GalleryToken from './GalleryToken.svelte'
 import {liveGalleryGesture} from '../domain/gallery'
 import {businessIndex,type HearingPhase} from '../domain/business'
 import {characterFor} from '../domain/cast'
 let {decoration='plain',title=false,caseId,prop='sandwich',heat=15,riot=false,witness='Kit Lift',shot='wide',take=0,active=false,mood='nervous'}:{decoration?:Regalia;title?:boolean;caseId?:string;prop?:'sandwich'|'soup'|'bell'|'person';heat?:number;riot?:boolean;witness?:string;shot?:HearingPhase;take?:number;active?:boolean;mood?:'nervous'|'happy'|'shocked'}=$props()
 let variant=$derived(businessIndex(shot,take))
 let gesture=$derived(liveGalleryGesture(shot,take))
</script>
<div class={["court",{restless:heat>=70,riot,close:shot==='verdict',title}]} aria-label="The Botherby courtroom">
 <div class="motto">Justice served<br/><b>Lunch pending</b></div>
 <div class="clock" aria-label="The clock skips the lunch hour"><span>11</span><i></i><b>1</b></div>
 <div class="window"><span></span></div>
 <div class="curtain left"></div><div class="curtain right"></div>
 <div class="gallery" aria-hidden="true">
  <svg viewBox="0 0 170 90">
   <g stroke="#29203e" stroke-width="3" stroke-linejoin="round">
    {#each [22,53,85,117,148] as x,i}
     <g class="spectator" style={'--i:'+i} transform={'translate('+x+' 0)'}>
      <path d="M-16 86V65q0-17 16-17t16 17v21" fill={['#846a91','#9b765c','#688b85','#aa745f','#7773a2'][i]}/>
      <ellipse cx="0" cy="37" rx="13" ry="17" fill={['#efbd95','#bd886d','#e5a37e','#c99579','#f1c49a'][i]}/>
      <path d="M-13 34q-2-18 13-18 15 0 13 17l-10-8Z" fill="#554353"/>
      <path d="M-5 38h1m8 0h1" fill="none" stroke-width="2"/>
      {#if heat>=70}<ellipse cx="0" cy="46" rx={i%2?4:6} ry={i%2?5:3} fill="#704253" stroke-width="2"/>
       {#if i===1||i===3}<path d="M0 55v-8m-12-12v-12h24v12Z" fill="#ffd65d"/><path d="M-7 29h14" stroke-width="2"/>{/if}
      {:else}<path d={i%2?'M-4 46q4 3 8 0':'M-4 46q5 5 9-2'} fill="none" stroke-width="2"/>{/if}
      {#if active && (i===1||i===3)}
       <GalleryToken {gesture} x={-10} y={57} size={22}/>
      {/if}
     </g>
    {/each}
   </g>
  </svg>
 </div>
 <div class="clerk"><Puppet kind="min"/></div>
 {#key shot+':'+witness+':'+take}
  <div class={["witness",'v'+variant,{title,cut:shot!=='wide',acting:active}]}><Puppet kind={characterFor(witness)} expression={mood}/></div>
 {/key}
 {#if active}{#key shot+':'+take}<CourtBusiness {prop} {variant}/>{/key}{/if}
 <div class="stand"><div class="plate">{title?'Witness • mostly':witness}</div></div>
 <div class="clerk-desk">Min Potts <small>Clerk of the court</small></div>
 {#if decoration!=='plain'}
  <div class={['decoration',decoration]} aria-label="Courtroom decoration">
   {decoration==='silver'?'◆':decoration==='gold'?'★':decoration==='jelly'?'JELLY COURT':'ROYAL LUNCH'}
  </div>
 {/if}
 <div class="floor"></div>
 <div class="exhibit"><span>Exhibit A</span><div class="art"><ExhibitArt {prop} {caseId}/></div><small>Do not eat the evidence.</small></div>
</div>
<style>
 .decoration{position:absolute;z-index:2;top:10px;right:3%;background:#f4d278;border:2px solid #29203e;padding:6px 10px;transform:rotate(4deg);font:700 14px Georgia;color:#29203e}
 .decoration.silver{background:#c6d4df}.decoration.jelly{background:#a6d8b1}.decoration.royal{background:#c998e2}
 .court{position:relative;height:390px;overflow:hidden;background:#c3b2d5;border-bottom:5px solid #29203e;isolation:isolate}
 .court:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 110px,#a18ab42e 110px 116px)}
 .clock{position:absolute;left:48%;top:20px;width:82px;height:82px;border:8px solid #c48d48;border-radius:50%;background:conic-gradient(from 0deg,#b56b63 0deg 30deg,#fff3cc 30deg 360deg);box-shadow:0 0 0 3px #29203e}
 .clock i{position:absolute;left:39px;top:13px;width:4px;height:31px;background:#29203e;transform-origin:bottom;transform:rotate(-4deg)}
 .clock i:after{content:'';position:absolute;top:28px;width:30px;height:4px;background:#29203e;transform:rotate(-30deg);transform-origin:left}
 .clock span{position:absolute;top:9px;left:15px;font-size:14px}.clock b{position:absolute;right:12px;top:9px}
 .motto{position:absolute;top:30px;left:10%;text-align:center;background:#655079;color:#fff0cd;padding:16px 20px;border:3px solid #29203e;transform:rotate(-3deg);font:italic 16px Georgia}
 .motto b{font:700 12px Arial}.window{position:absolute;right:10%;top:20px;width:90px;height:135px;background:#edd6a6;border:9px solid #786185;border-radius:55px 55px 0 0}
 .window:after{content:'';position:absolute;left:40px;top:0;bottom:0;width:6px;background:#786185}
 .window span{position:absolute;top:70px;left:0;right:0;height:6px;background:#786185}
 .curtain{position:absolute;top:0;width:38px;height:270px;background:#82566e;border:4px solid #513951;border-radius:0 0 70% 10%}.left{left:-5px}.right{right:-5px;transform:scaleX(-1)}
 .witness{position:absolute;left:42%;bottom:45px;height:253px;width:196px;z-index:3;transform:rotate(-3deg)}
 .clerk{position:absolute;left:8%;bottom:47px;height:170px;width:140px;z-index:2}
 .witness.cut{animation:cut-in .28s ease-out both}
 .witness.acting{animation:recoil .65s ease-in-out both;transform-origin:50% 95%}
 .witness.acting.v1{animation-name:follow}.witness.acting.v2{animation-name:bow}
 @keyframes recoil{0%,100%{transform:rotate(-3deg)}35%{transform:translateX(-7px) rotate(-9deg)}65%{transform:rotate(1deg)}}
 @keyframes follow{0%,100%{transform:rotate(-3deg)}40%{transform:translateX(6px) rotate(7deg)}70%{transform:rotate(-6deg)}}
 @keyframes bow{0%,100%{transform:rotate(-3deg)}42%{transform:translateY(4px) rotate(9deg) scaleY(.97)}}
 .close .witness{scale:1.06}
 @keyframes cut-in{from{opacity:.5;translate:12px 0;scale:.96}to{opacity:1;translate:0 0;scale:1}}
 :global(.reduced) .witness.cut,:global(.reduced) .witness.acting{animation:none}
 @media(prefers-reduced-motion:reduce){.witness.cut,.witness.acting{animation:none}}
 .stand{position:absolute;z-index:4;left:36%;bottom:28px;width:36%;height:94px;background:repeating-linear-gradient(90deg,#b9714d 0 40px,#a26043 40px 46px);border:4px solid #29203e;box-shadow:0 -10px #e4a05e,0 -14px #29203e}
 .plate{margin:17px auto;text-align:center;width:155px;max-width:90%;padding:8px;background:#f3cf6e;border:2px solid #29203e;font:700 14px Georgia}
 .clerk-desk{position:absolute;bottom:31px;left:5%;width:29%;height:62px;z-index:4;background:#99654c;border:3px solid #29203e;text-align:center;color:#fff0cb;padding-top:14px;font-weight:800}
 .clerk-desk small{display:block;font:12px Georgia}.floor{position:absolute;bottom:0;height:55px;width:100%;background:#775d65}
 .gallery{position:absolute;right:2%;bottom:80px;width:27%;max-width:185px;transform:rotate(-5deg)}
 .gallery svg{display:block;width:100%}.restless .spectator{animation:heckle .65s ease-in-out infinite alternate;animation-delay:calc(var(--i) * -120ms)}
 .riot .gallery{transform:rotate(-10deg)}@keyframes heckle{to{translate:0 -5px;rotate:3deg}}
 .art{height:48px;width:72px;margin:2px auto}
 .exhibit{position:absolute;right:4%;bottom:17px;z-index:5;transform:rotate(6deg);background:#fff6d7;border:2px solid #29203e;padding:8px 10px;text-align:center;width:100px;box-shadow:3px 3px #29203e}
 .exhibit span{font:700 12px Arial}.exhibit small{font:11px Georgia;display:block}
 @media(prefers-reduced-motion:reduce){.spectator{animation:none!important}}
 :global(.reduced) .spectator{animation:none!important}
 @media(max-width:600px){.art{height:32px;width:45px}.gallery{bottom:68px}.court{height:290px}.court.title{height:190px}.court.title .witness{height:145px;width:112px;bottom:28px}.court.title .clerk{height:100px;width:78px;bottom:30px}.court.title .stand{height:45px;bottom:18px}.court.title .clerk-desk{height:36px;bottom:20px;padding-top:9px}.court.title .gallery{bottom:48px}.motto{left:8%;font-size:12px;padding:10px}.clock{transform:scale(.75);top:1px;left:42%}.window{right:7%;width:55px;height:100px}.window:after{left:25px}.witness{height:190px;width:145px;bottom:44px;left:39%}.clerk{left:5%;height:135px;width:105px}.stand{left:34%;width:40%;height:65px}.plate{font-size:11px;padding:5px;margin:12px auto}.exhibit{width:62px;padding:5px}.exhibit small{font-size:9px}.clerk-desk{font-size:12px;height:45px}.clerk-desk small{font-size:10px}}
</style>
