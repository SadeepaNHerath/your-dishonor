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
     {#if riot.boss!==undefined && riot.beat>=6}
      {#if riot.boss===0}
       <path d="M-32-8q16 1 22-20l16 5q-6 20 23 26l3 12q-42 12-68-8Z" fill="#c77d83"/>
       <path d="m-6-12 13 4m-18 4 15 5" fill="none"/>
      {:else if riot.boss===1 || riot.boss===4}
       <path d="M-32-17h25l7 7h33v29h-65Z" fill={riot.boss===1?'#e4bd67':'#a485bd'}/>
       <path d="m-20-3 40 0m-40 9h27" stroke-width="2"/>
      {:else if riot.boss===2}
       <path d="m-27-23 48-4 7 39-48 7Z" fill="#d3a971"/>
       <path d="M-21-29h44v40h-44Z" fill="#fff2cf"/><path d="M-13-19h27m-27 8h22m-22 8h27" stroke-width="2"/>
      {:else}
       <path d="m-34 4 34-33 33 31-34 17Z" fill="#d4934c"/>
       <path d="m-33-1 33-31 33 29-34 15Z" fill="#f5d17f"/>
       <path d="m-27 3 26 9 28-12" fill="none" stroke="#6f9954"/>
      {/if}
     {:else}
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
     {/if}
    </g>
   </g>
  {/if}
  {#if (riot.curtain??0)>0}
   <g class="curtain" stroke="#513951" stroke-width="3">
    <path d="M0 0h360v13q-25 13-50 0-25 13-50 0-25 13-50 0-25 13-50 0-25 13-50 0-25 13-50 0-25 13-60 0Z" fill="#925573"/>
    <path d="M0 0h22v84L0 94Zm360 0h-22v84l22 10Z" fill="#925573"/>
    <path d="m4 67 15-8m322 0 15 8" stroke="#e5bb62"/>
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
