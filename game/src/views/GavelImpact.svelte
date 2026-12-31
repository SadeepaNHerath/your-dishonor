<script lang="ts">
 let {hit,combo,reduced=false}:{hit:boolean;combo:number;reduced?:boolean}=$props()
</script>
<div class={['impact',{miss:!hit,still:reduced}]} aria-hidden="true">
 <svg viewBox="0 0 160 110">
  <path d="m80 12 8 25 25-17-9 28 39 2-31 14 23 23-34-9-9 24-15-25-34 15 15-28-30-10 38-8Z" fill="#ffdb61" stroke="#29203e" stroke-width="4"/>
  <g class="gavel" stroke="#29203e" stroke-width="5" stroke-linejoin="round">
   <path d="m81 47 47 50 10-10-49-48Z" fill="#bd7950"/>
   <path d="m52 22 39 35 17-19-39-34Z" fill="#ad684a"/>
   <path d="m47 19 21-22 12 11-22 23Zm40 39 20-23 12 11-22 23Z" fill="#e5a86a"/>
  </g>
 </svg>
 <b>{!hit?'MISS':combo>=3?'OVERRULED!':'THUNK!'}</b>
</div>
<style>
 .impact{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;pointer-events:none;z-index:3;animation:fade .55s both}
 svg{width:clamp(90px,22vw,180px);overflow:visible}.gavel{transform-origin:120px 90px;animation:swing .4s ease-out both}
 b{font:900 clamp(19px,4vw,32px) Arial;color:#29203e;background:#ffdb61;border:3px solid #29203e;padding:3px 10px;transform:rotate(-5deg)}
 .miss b{background:#e0c4e8}
 @keyframes swing{0%{transform:rotate(-50deg) translateY(-15px)}55%{transform:rotate(10deg)}75%{transform:rotate(-8deg)}100%{transform:none}}
 @keyframes fade{0%{opacity:0}15%,75%{opacity:1}100%{opacity:0}}
 .still,.still .gavel{animation:none}.still{opacity:1}
 @media(prefers-reduced-motion:reduce){.impact,.gavel{animation:none}}
</style>
