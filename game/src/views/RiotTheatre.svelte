<script lang="ts">
 import type {Riot} from '../domain/riot'
 let {riot,ready,reduced=false,lastOrder='the last order'}:{riot:Riot;ready:boolean;reduced?:boolean;lastOrder?:string}=$props()
 let lane=$derived(riot.lanes[Math.min(9,riot.beat)])
 let kind=$derived(riot.beat===9?'hand':riot.beat<3?'tin':riot.beat<6?'bench':riot.beat===7?'bench':'tin')
</script>
<div class={['theatre',{ready,still:reduced}]} aria-hidden="true">
 <svg viewBox="0 0 360 132">
  <path d="M0 0h360v132H0Z" fill="#d9c5e5"/>
  <path d="M0 94h360v38H0Z" fill="#ad785a"/>
  {#each [0,1,2] as n}
   <path d={'M'+(n*120+4)+' 91h112l-12 35H'+(n*120+16)+'Z'} fill={lane===n?'#f3cb70':'#bf9bbd'} stroke="#29203e" stroke-width="2"/>
   <text x={n*120+60} y="117" text-anchor="middle" font-size="12" font-weight="bold" fill="#29203e">{['LEFT','CENTRE','RIGHT'][n]}</text>
  {/each}
  {#if !riot.done&&!riot.paused}
   <g transform={'translate('+(lane*120+60)+' 45)'}>
    <g class="incoming" stroke="#29203e" stroke-width="3" stroke-linejoin="round">
     {#if kind==='tin'}
      <rect x="-28" y="-17" width="56" height="37" rx="8" fill="#81a2ae"/>
      <path d="M-23-7h46m-31-10v-6H8v6" fill="none"/>
     {:else if kind==='bench'}
      <path d="M-33-19h66v26h-66Z" fill="#bd7650"/><path d="M-38 7h76v9h-76Z" fill="#e3a05a"/>
      <circle cx="-22" cy="21" r="6" fill="#775a83"/><circle cx="22" cy="21" r="6" fill="#775a83"/>
      <path d="M-20-22v-12h40v12" fill="#fff2c9"/>
     {:else}
      <path d="M-22 18q-14-13-9-26l8-18q5-8 9-3l-3 17 12-24q5-6 9 0l-7 24 12-14q8-5 10 1l-10 23q11 0 10 10-8 18-28 22Z" fill="#f3bf8c"/>
      <text x="0" y="6" text-anchor="middle" font-size="10" font-weight="bold" fill="#9b3b42" stroke="none">OBJECTION</text>
     {/if}
    </g>
   </g>
  {/if}
 </svg>
</div>
{#if riot.beat>=6&&!riot.done}<p class="chant">Gallery chant · “{lastOrder}!”</p>{/if}
{#if riot.combo>0&&riot.combo%3===0&&!riot.done}<p class="overruled" role="status">Overruled! The whole row takes its seat.</p>{/if}
<style>
 .theatre{border:3px solid #29203e;border-radius:10px;overflow:hidden;margin:15px 0;background:#d9c5e5;box-shadow:3px 3px #29203e}
 svg{display:block;width:100%;max-height:240px}.ready .incoming{animation:arrive .65s ease-out both}
 @keyframes arrive{from{transform:translateY(-20px) scale(.75)}to{transform:translateY(8px) scale(1)}}
 .still .incoming,:global(.reduced) .incoming{animation:none!important}
 @media(prefers-reduced-motion:reduce){.incoming{animation:none!important}}
 .chant,.overruled{font:italic 17px Georgia;color:#60486c}
</style>
