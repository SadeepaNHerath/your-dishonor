<script lang="ts">
 import type {galleryBeat,GalleryGesture} from '../domain/gallery'
 import GalleryToken from './GalleryToken.svelte'
 let {mood,gesture='hat',beat=0,still=false}:{mood:ReturnType<typeof galleryBeat>['mood'];gesture?:GalleryGesture;beat?:number;still?:boolean}=$props()
 const coats=['#846ca2','#b47757','#668e89','#b28c4e']
 const skin=['#efb38b','#9f674c','#f1c19c','#cb8967']
</script>
<svg data-gesture={gesture} class={['crowd',mood,{still}]} viewBox="0 0 480 210" role="img" aria-label={'The gallery looks '+mood}>
 <path d="M0 0h480v210H0Z" fill="#c7afd2"/>
 <path d="M0 28h480v8H0Zm0 43h480v5H0Z" fill="#a98bb6"/>
 <path d="M18 16h444v75H18Z" fill="none" stroke="#9677a5" stroke-width="3"/>
 {#key beat}
  {#each coats as coat,i}
   <g transform={'translate('+(60+i*120)+' '+(i%2?12:0)+')'}>
    <g class="spectator" style={'--delay:'+i*75+'ms;--direction:'+(i%2?1:-1)}>
     <g stroke="#30243e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-39 162v-29q2-30 39-30t39 30v29Z" fill={coat}/>
      <path d="m-13 109 13 23 13-23" fill="#f9e8ba"/>
      <g class="face">
       <ellipse cx="-30" cy="75" rx="7" ry="11" fill={skin[i]}/>
       <ellipse cx="30" cy="75" rx="7" ry="11" fill={skin[i]}/>
       <path d="M-30 53q0-29 30-29t30 29v28q-2 26-30 27t-30-27Z" fill={skin[i]}/>
       {#if i===0}
        <path d="M-31 57q-8-38 30-39 32-6 34 38L17 39l-35 9Z" fill="#49354a"/>
        <path d="M-26 65h23v17h-23Zm29 0h23v17H3Zm-6 7h6" fill="none"/>
       {:else if i===1}
        <path d="M-32 56q-7-35 31-39 33-2 34 37L15 41l-33 7Z" fill="#3b303c"/>
       {:else if i===2}
        <path d="M-30 55q-12-28 14-34 8-14 20-3 27-5 29 35L10 38l-31 12Z" fill="#e5d8ce"/>
       {:else}
        <path d="M-33 53q1-36 34-35 31 1 32 35L16 39l-34 9Z" fill="#644939"/>
        <path d="M-34 37q34-17 68 0l-3 8h-65Z" fill="#e1ad57"/>
       {/if}
       <g fill="#30243e" stroke="none">
        <ellipse cx="-12" cy="72" rx="3.5" ry={mood==='riot'?6:4.5}/>
        <ellipse cx="12" cy="72" rx="3.5" ry={mood==='riot'?6:4.5}/>
       </g>
       {#if mood==='riot'||mood==='rowdy'}
        <ellipse cx="0" cy="94" rx="8" ry="7" fill="#684052"/>
        <path d="m-21 60 13 4m16 0 13-4" fill="none"/>
       {:else if mood==='relief'}
        <path d="M-12 91q12 15 24 0Z" fill="#fff2d0"/>
       {:else}
        <path d="M-11 91q11 12 23-1" fill="none"/>
       {/if}
      </g>
      <g class="hands">
       <path d="M-37 139q-13-7-16-20l-4-12q-3-9 3-9 5 1 7 10l1-15q2-7 6-2l2 19 4 9" fill={skin[i]}/>
       <path d="M37 139q13-7 16-20l4-12q3-9-3-9-5 1-7 10l-1-15q-2-7-6-2l-2 19-4 9" fill={skin[i]}/>
      </g>
      {#if i===0||i===2}
       <g class="token" style={'--delay:'+i*75+'ms'}><GalleryToken {gesture} x={i===0?9:-48} y={113} size={43}/></g>
      {/if}
     </g>
    </g>
   </g>
  {/each}
 {/key}
 <path d="M0 159h480v51H0Z" fill="#a66f52" stroke="#30243e" stroke-width="4"/>
 <path d="M0 174h480m-460 20h440" stroke="#80533f" stroke-width="2"/>
</svg>
<style>
 .crowd{display:block;width:100%;height:auto}
 .spectator{transform-origin:0 160px;animation:nod 1s ease both;animation-delay:var(--delay)}
 .riot .spectator,.rowdy .spectator{animation-name:cheer}
 .relief .spectator{animation-name:relief}
 .face{transform-origin:0 105px;animation:look .8s ease both;animation-delay:var(--delay)}
 .token{transform-origin:0 145px;animation:present .85s ease both;animation-delay:var(--delay)}
 .riot .token,.rowdy .token{animation-name:waveToken}
 @keyframes present{0%{transform:translateY(12px) rotate(-9deg)}45%{transform:translateY(-6px) rotate(5deg)}100%{transform:none}}
 @keyframes waveToken{0%,100%{transform:none}25%,65%{transform:translateY(-8px) rotate(10deg)}45%,85%{transform:rotate(-8deg)}}
 .hands{transform-origin:0 140px;transform:translateY(75px)}
 .riot .hands,.rowdy .hands{transform:none}
 .riot .hands,.rowdy .hands{animation:wave .8s ease both;animation-delay:var(--delay)}
 @keyframes nod{0%{transform:translateY(8px) scaleY(.93)}35%{transform:translateY(-4px) scaleY(1.03)}100%{transform:none}}
 @keyframes cheer{0%{transform:scaleY(.87)}30%{transform:translateY(-10px) rotate(calc(var(--direction)*5deg))}55%{transform:scaleY(.92)}80%{transform:translateY(-5px)}100%{transform:none}}
 @keyframes relief{0%{transform:translateY(-4px)}45%{transform:scaleY(.9)}100%{transform:none}}
 @keyframes look{0%{transform:rotate(calc(var(--direction)*10deg))}60%{transform:rotate(calc(var(--direction)*-5deg))}100%{transform:none}}
 @keyframes wave{0%,100%{transform:none}30%,70%{transform:rotate(9deg)}50%{transform:rotate(-9deg)}}
 .still *,:global(.reduced) .crowd *{animation:none!important}
 @media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
