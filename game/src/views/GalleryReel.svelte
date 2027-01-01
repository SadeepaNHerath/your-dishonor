<script lang="ts">
 import {untrack} from 'svelte'
 import {galleryBeat,galleryDay,galleryMontage} from '../domain/gallery'
 import type {CourtRecord} from '../domain/record'
 import {playSound} from '../platform/audio'
 import OrderArt from './OrderArt.svelte'
 import GalleryCrowd from './GalleryCrowd.svelte'
 let {receipts,day,selectable=false,reduced=false}:{receipts:CourtRecord['receipts'];day:number;selectable?:boolean;reduced?:boolean}=$props()
 let selected=$state(untrack(()=>day))
 let index=$state(0)
 let take=$state(0)
 let playing=$state(false)
 let montage=$state(false)
 let panel=$state<HTMLDetailsElement>()
 let frames=$derived(montage?galleryMontage(receipts):galleryDay(receipts,selected).map(galleryBeat))
 let frame=$derived(frames[index])
 $effect(()=>{
  if(!playing||!frames.length)return
  const timer=setTimeout(()=>{
   if(index>=frames.length-1)playing=false
   else index++
  },reduced?4000:3000)
  return ()=>clearTimeout(timer)
 })
 function move(i:number){
  playing=false
  index=Math.max(0,Math.min(frames.length-1,i))
  playSound('paper')
 }
 function play(){
  if(playing){playing=false;return}
  if(index>=frames.length-1)index=0
  playing=true;take++
  playSound('paper')
 }
 function changeDay(e:Event){
  montage=false
  selected=Number((e.currentTarget as HTMLSelectElement).value)
  index=0;playing=false
 }
 function toggleMontage(){
  montage=!montage
  index=0;playing=montage;take++
  playSound('paper')
 }
</script>
{#if frames.length && frame}
 <details class="reel" bind:this={panel} ontoggle={()=>{if(!panel?.open)playing=false}}>
  <summary><span aria-hidden="true">▣</span> Gallery reaction reel <small>{montage?'Full montage':'Day '+selected}</small></summary>
  <div class="inside">
   {#if selectable}
    <label>Choose a day
     <select value={selected} onchange={changeDay}>
      {#each [1,2,3,4,5,6,7] as d}<option value={d}>Day {d}</option>{/each}
     </select>
    </label>
    <button class="quiet montage-toggle" aria-pressed={montage} onclick={toggleMontage}>{montage?'Show one day':'Play full montage'}</button>
   {/if}
   <div class="screen">
    <div class="marquee"><span>Gallery camera</span><div class="order-art"><OrderArt order={frame.order}/></div></div>
    {#key selected+'/'+index+'/'+take}<GalleryCrowd mood={frame.mood} gesture={frame.gesture} beat={index} still={reduced}/>{/key}
    <div class="caption" aria-live={playing?'off':'polite'}>
     <small>{montage?'Day '+frame.day+' · ':''}{frame.caseId} · {frame.order} order</small>
     <p>{frame.first}</p><p>{frame.second}</p>
    </div>
   </div>
   <div class="reel-controls">
    <button class="primary" onclick={play}>{playing?'Pause reel':'Play reel'}</button>
    <button class="quiet" disabled={index===0} onclick={()=>move(index-1)}>Previous</button>
    <button class="quiet" disabled={index===frames.length-1} onclick={()=>move(index+1)}>Next</button>
    <span>Scene {index+1} of {frames.length}</span>
   </div>
  </div>
 </details>
{/if}
<style>
 .reel{width:100%;border:2px solid #7967aa;background:#e7dafa;padding:8px 14px;margin:14px 0;border-radius:10px}
 summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:10px;font:700 17px Georgia}
 summary span{font-size:24px}summary small{margin-left:auto;font:13px Arial}
 .inside{border-top:2px solid #ad98c6;padding:12px 0}
 label{display:flex;align-items:center;gap:12px;margin:8px 0 14px;font-weight:700}
 select{min-height:44px;background:#fff4d8;border:2px solid #7967aa;border-radius:6px;padding:6px 12px;color:#30243e;font:inherit}
 .screen{border:3px solid #30243e;border-radius:8px;overflow:hidden;background:#fff4d8;max-width:760px;margin:0 auto}
 .caption{padding:12px 16px;border-top:3px solid #30243e}
 .marquee{display:flex;align-items:center;justify-content:space-between;padding:3px 12px;background:#443453;color:#fff1c9;font:700 13px Georgia}
 .order-art{width:52px;height:42px}
 .caption small{font-weight:700;color:#60486c}.caption p{font:17px/1.4 Georgia;margin:5px 0}
 .reel-controls{max-width:760px;margin-inline:auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:12px}
 .reel-controls span{font:13px Arial;color:#60486c}.reel-controls button:disabled{opacity:.45;cursor:default}
</style>
