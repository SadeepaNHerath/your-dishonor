<script lang="ts">
 import type {OrderId} from '../domain/content'
 let {order,still=false}:{order:OrderId;still?:boolean}=$props()
</script>
<svg class={['effects',order,{still}]} viewBox="0 0 400 220" preserveAspectRatio="none" aria-hidden="true">
 <g stroke="#49334e" stroke-width="2.5" stroke-linejoin="round">
  {#if order==='Warning'}
   <g class="door"><path d="M18 36h66v135H18Z" fill="#b57c57"/><path d="M25 43h49v128H25Z" fill="#f1c874"/><circle cx="64" cy="109" r="4" fill="#a16c51"/></g>
   <path class="speed" d="M92 68h34m-26 14h25m-37 15h25" fill="none"/>
  {:else if order==='Repair'}
   <g class="ruler"><path d="M20 151h360v22H20Z" fill="#eec465"/>{#each Array.from({length:24}) as _,i}<path d={'M'+(30+i*14)+' 151v'+(i%4===0?15:7)}/>{/each}</g>
  {:else if order==='Gold'}
   <g class="stars">{#each [[48,45],[100,80],[305,30],[350,90],[58,132],[321,130]] as p}<path transform={'translate('+p[0]+' '+p[1]+')'} d="M0-12 4-4 13 0 4 4 0 12-4 4-13 0-4-4Z" fill="#ffd664"/>{/each}</g>
  {:else if order==='Apologies'}
   <g class="roll"><path d="M12 150q40-25 80 0t80 0 80 0 80 0 65 0v25H12Z" fill="#fff2cc"/><path d="M25 160h340" stroke-dasharray="7 8"/></g>
  {:else if order==='Jury'}
   <g class="wigs">{#each [0,1,2] as i}<g transform={'translate('+(24+i*28)+' '+(66+i*17)+') scale('+(1-i*.18)+')'}><path d="M0 18q-5-14 9-15 5-10 16-2 10-7 18 2 16-1 15 15l-8 6H8Z" fill="#fff2d5"/></g>{/each}</g>
  {:else if order==='Hold'}
   <g class="rings" fill="none" stroke="#f7d267" stroke-width="5"><path d="M290 46q23 14 27 36m-18-52q36 19 41 53m-33-66q47 23 52 67"/></g>
  {:else if order==='Monday'}
   <g class="portal"><ellipse cx="66" cy="112" rx="39" ry="61" fill="#745d9d"/><ellipse cx="66" cy="112" rx="27" ry="46" fill="#e6b9d1"/><path d="m50 112 20-19-6 19 17 10-25 6Z" fill="#f4d36c"/></g>
  {:else if order==='Moon'}
   <g class="moon"><path d="M62 18a33 33 0 1 0 30 47A30 30 0 0 1 62 18Z" fill="#f7d677"/></g>
   <path class="wave" d="M0 180q25-16 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0v40H0Z" fill="#6bc2cb" opacity=".85"/>
  {:else if order==='Mayor'}
   <g class="mail">{#each [0,1,2,3] as i}<g transform={'translate(300 '+(130-i*19)+') rotate('+(i*5-8)+')'}><path d="M0 0h64v23H0Z" fill="#fff0c9"/><path d="m0 0 32 15L64 0" fill="none"/></g>{/each}</g>
  {:else}
   <g class="alphabet" fill="#fff1cc">{#each ['A','E','I','O','U'] as letter,i}<text x={22+i*17} y={45+(i%2)*26} font-size="23" font-weight="bold">{letter}</text>{/each}</g>
  {/if}
 </g>
</svg>
<style>
 .effects{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
 .door,.ruler,.stars,.roll,.wigs,.rings,.portal,.moon,.wave,.mail,.alphabet{transform-box:fill-box;transform-origin:center;animation-duration:3.2s;animation-fill-mode:both}
 .door{animation-name:slide}.ruler{animation-name:measure}.stars{animation-name:spark}
 .roll{animation-name:unroll}.wigs{animation-name:bounce}.rings{animation-name:ring}
 .portal{animation-name:spin}.moon{animation-name:rise}.wave{animation-name:wave}
 .mail{animation-name:mail}.alphabet{animation-name:scatter}
 .speed{animation:spark 3.2s both}
 @keyframes slide{0%,10%{transform:translateX(-110%)}30%,55%{transform:translateX(75%)}80%,100%{transform:none}}
 @keyframes measure{0%,15%{transform:scaleX(0)}40%,80%{transform:scaleX(1)}}
 @keyframes spark{0%,12%,90%,100%{opacity:0;transform:scale(.6)}30%,55%{opacity:1;transform:scale(1.15)}}
 @keyframes unroll{0%,15%{transform:scaleX(.02)}60%,100%{transform:scaleX(1)}}
 @keyframes bounce{0%,12%{transform:translateY(-100%)}30%,60%{transform:translateY(12%)}45%{transform:translateY(-20%)}100%{transform:none}}
 @keyframes ring{0%,15%,85%,100%{opacity:0;transform:scale(.7)}30%,50%,70%{opacity:1;transform:scale(1.1)}40%,60%{transform:scale(.9)}}
 @keyframes spin{0%,15%{transform:rotate(-180deg) scale(.4);opacity:0}40%,100%{transform:rotate(0);opacity:1}}
 @keyframes rise{0%,15%{transform:translateY(140%)}40%,100%{transform:none}}
 @keyframes wave{0%,25%{transform:translateY(120%)}45%,70%{transform:translateY(-8%)}100%{transform:none}}
 @keyframes mail{0%,15%{transform:translateY(-90%);opacity:0}40%,70%{transform:translateY(5%);opacity:1}100%{transform:none}}
 @keyframes scatter{0%,15%{transform:translateX(0)}45%{transform:translateX(65%) rotate(12deg)}75%,100%{transform:translateX(0)}}
 .still *,:global(.reduced) .effects *{animation:none!important}
 @media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
