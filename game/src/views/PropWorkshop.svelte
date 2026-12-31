<script lang="ts">
 import OrderArt from './OrderArt.svelte'
 import type {OrderId} from '../domain/content'
 import {playSound} from '../platform/audio'
 let {order,reduced=false}:{order:OrderId;reduced?:boolean}=$props()
 let angle=$state(-48)
 let propY=$state(0)
 let propX=$state(0)
 let tilt=$state(0)
 let hits=$state(0)
 let dragging=false
 let swinging=false
 let struck=false
 let velocity=0
 let vx=0
 let vy=0
 let spin=0
 let frame=0
 let last=0
 let svg:SVGSVGElement
 let workshop:HTMLDetailsElement
 const cheers:Record<OrderId,string[]>={
  Warning:['Door takes a bow','Door requests a key','Door opens onto itself'],
  Repair:['Wrench checks the invoice','Invoice grows legs','Crew clocks out'],
  Gold:['Stamp lands','Gold flakes fly','Receipt requests a frame'],
  Apologies:['Printer coughs','Sorry spills out','Printer apologises'],
  Jury:['Wig bounces','Small wig appears','Both wigs request leave'],
  Hold:['Phone rings','Hold music starts','Phone puts you on hold'],
  Monday:['Calendar flips','Tuesday retreats','Monday sends a postcard'],
  Moon:['Moon wobbles','Tide rises','Moon asks for change'],
  Mayor:['Sash spins','Inbox lands','Inbox wins the election'],
  Vowel:['Vowel hops','Alphabet scatters','Letter requests counsel']
 }
 function animate(time:number){
  const dt=Math.min(.032,last?(time-last)/1000:0);last=time
  if(!dragging){
   const goal=swinging?48:-48
   velocity+=(goal-angle)*115*dt
   velocity*=Math.exp(-8*dt)
   angle+=velocity*dt
   if(swinging&&!struck&&angle>20){
    struck=true;hits++;vy=-235;vx=hits%2?90:-75;spin=hits%2?220:-210
    playSound('boing')
   }
   if(swinging&&struck&&angle>40){swinging=false}
  }
  vy+=600*dt;propY+=vy*dt;propX+=vx*dt;tilt+=spin*dt
  if(propY>0){propY=0;vy=-Math.abs(vy)*.48;vx*=-.55;spin*=-.5}
  propX*=Math.exp(-1.4*dt);tilt*=Math.exp(-1.2*dt);spin*=Math.exp(-.7*dt)
  frame=requestAnimationFrame(animate)
 }
 function toggle(){
  cancelAnimationFrame(frame);last=0
  if(workshop.open)frame=requestAnimationFrame(animate)
 }
 function swing(){
  if(swinging)return
  if(reduced||matchMedia('(prefers-reduced-motion: reduce)').matches){hits++;playSound('boing');return}
  dragging=false;swinging=true;struck=false
 }
 function down(e:PointerEvent){
  if(e.button!==0)return
  dragging=true;swinging=false;svg.setPointerCapture(e.pointerId)
 }
 function move(e:PointerEvent){
  if(!dragging)return
  const r=svg.getBoundingClientRect()
  angle=Math.max(-65,Math.min(48,(e.clientY-r.top)/r.height*150-85))
  velocity=0
 }
 function up(){
  if(!dragging)return
  dragging=false;swinging=true;struck=false
 }
 $effect(()=>()=>cancelAnimationFrame(frame))
</script>
<details class="workshop" bind:this={workshop} ontoggle={toggle}>
 <summary>Try the court contraption</summary>
 <p>Drag the gavel or press Swing. Three hits reveal the final joke.</p>
 <svg bind:this={svg} viewBox="0 0 400 180" role="img" aria-label="A spring gavel and bouncing court prop" onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up}>
  <path d="M0 0h400v180H0Z" fill="#cbb5d6"/>
  <path d="M0 137h400v43H0Z" fill="#a56e53" stroke="#29203e" stroke-width="3"/>
  <path d="M15 151h370m-340 14h310" stroke="#80563e" stroke-width="2"/>
  <g transform={'translate('+(180+propX)+' '+(112+propY)+') rotate('+tilt+')'} stroke="#29203e" stroke-width="4" stroke-linejoin="round">
   <svg x="-34" y="-30" width="68" height="57" viewBox="0 0 100 85" aria-hidden="true"><OrderArt {order}/></svg>
  </g>
  <g transform={'translate(100 137) rotate('+angle+')'} stroke="#29203e" stroke-width="4" stroke-linejoin="round">
   <path d="M-7 0v-100H7V0Z" fill="#b5794f"/>
   <path d="M-31-111h62v27h-62Z" fill="#a76b4c"/>
   <path d="M-38-115h12v35h-12Zm64 0h12v35H26Z" fill="#e6a86a"/>
  </g>
  <circle cx="100" cy="137" r="10" fill="#f6c85d" stroke="#29203e" stroke-width="3"/>
 </svg>
 <div class="tools"><button class="primary" onclick={swing}>Swing</button><button class="quiet" onclick={()=>{hits=0;propY=0;propX=0;tilt=0}}>Reset</button></div>
 <p role="status">{hits ? cheers[order][Math.min(hits,3)-1] : 'The gavel is ready.'} · {hits} hits</p>
</details>
<style>
 .workshop{background:#e7dafa;border:2px solid #7967aa;border-radius:10px;padding:12px;margin:16px 0}
 summary{font-weight:800;cursor:pointer;min-height:44px;display:list-item;align-content:center}
 svg{display:block;width:100%;max-height:240px;border:3px solid #29203e;border-radius:8px;touch-action:none;cursor:grab}
 svg:active{cursor:grabbing}.tools{display:flex;gap:12px;align-items:center;margin-top:12px}
 p{font:16px/1.4 Georgia}
</style>
