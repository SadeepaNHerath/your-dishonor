const $=selector=>document.querySelector(selector)
const all=selector=>[...document.querySelectorAll(selector)]
function route(){
 const hash=location.hash.slice(1)
 const active=all('.sheet').find(s=>s.id===hash)||$('#cover')
 all('.sheet').forEach(s=>s.hidden=s!==active)
 all('nav a').forEach(a=>a.hash==='#'+active.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 if(hash) $('main').focus({preventScroll:true})
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',route)
const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
days.forEach((d,i)=>$('#day').add(new Option(d,i+1)))
const orderFor=key=>orders.find(o=>o.key===key)
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const desk={A:'Theft',B:'Complaint',C:'Story'}
for(const c of cards){
 const row=document.createElement('details')
 row.innerHTML='<summary><span>'+c.id+' · '+desk[c.id[0]]+'</span> '+esc(c.title)+'</summary>'+
 '<p><b>'+days[c.id[1]-1]+' exhibit</b> · '+esc(c.proof)+'</p><p><b>Gold order</b> · '+esc(c.gold)+'</p><p><b>Suggested</b> · '+orderFor(c.fit).name+'</p>'
 $('#files').append(row)
}
function filter(){
 let count=0
 const q=$('#search').value.trim().toLowerCase()
 all('details').forEach((row,i)=>{
   const id=cards[i].id
   row.hidden=!row.textContent.toLowerCase().includes(q)||!id.startsWith($('#desk').value)||!id[1].includes($('#day').value)
   if(!row.hidden)count++
 })
 $('#total').textContent=count?count+' of 63 hearings. Open a file to see evidence and the gold order.':'No matches. Try another word or clear a filter.'
}
all('.filters>* > *').forEach(n=>n.addEventListener('input',filter))
const trio=[cards[0],cards[4],cards[8]]
function select(label,values){
 return '<label>'+label+'<select>'+values.map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></label>'
}
for(const card of trio) {
 const div=document.createElement('div')
 div.className='hearing'
 div.innerHTML='<h2>'+card.id+' · '+card.title+'</h2><p>'+card.proof+'</p><div class="controls">'+
 select('Order',orders.map(o=>[o.key,o.name+(o.key===card.fit?' ★ Fit':'')]))+
 select('Finding',[['Guilty','Guilty'],['Blame','Blame filer'],['Acquit','Acquit']])+
 select('Prank',[['Hit','Landed'],['Skip','Skipped'],['Miss','Missed']])+'</div><p class="gag"></p><div class="bill"></div>'
 $('#choices').append(div)
}
function calculate() {
 let state=start()
 all('.hearing').forEach((div,i)=>{
   const [k,f,p]=[...div.querySelectorAll('select')].map(n=>n.value)
   const order=orderFor(k), c=trio[i]
   const [filer,accused]=c.title.split(' · ')[0].split(' v. ')
   const target={Guilty:accused,Blame:filer,Acquit:'Court'}[f]
   const before=state
   state=score(state,c,order,f,p)
   div.querySelector('.gag').textContent=target+' carries out the order. '+(k==='Gold'?c.gold:order.gag)
   const out=div.querySelector('.bill')
   out.classList.toggle('hot',state.stamped===100)
   const terms=Object.entries(state.terms).filter(([,v])=>v).map(([key,val])=>val+' '+key).join(' + ')||'No points'
   out.innerHTML='<b>+'+(state.tp-before.tp)+' TP · Heat '+before.heat+' → '+state.stamped+
    (state.stamped===100?' · Riot! Reset to 25':'')+'</b><span>'+terms+'</span>'
 })
 $('#result').textContent=state.tp+' TP · '+state.heat+' heat · '+state.riots+(state.riots===1?' riot':' riots')
}
function example(riot=false) {
 const v=['Hold','Guilty','Hit','Gold','Blame','Hit',riot?'Hold':'Gold','Guilty','Hit']
 all('.controls select').forEach((n,i)=>n.value=v[i])
 calculate()
}
$('#choices').addEventListener('input',calculate)
$('#reset').onclick=()=>example()
$('#riot').onclick=()=>example(true)
$('#print').onclick=()=>window.print()
let prior
window.addEventListener('beforeprint',()=>{
 prior=all('details').map(n=>[n.hidden,n.open])
 all('details').forEach(n=>{n.hidden=false;n.open=true})
})
window.addEventListener('afterprint',()=>all('details').forEach((n,i)=>[n.hidden,n.open]=prior[i]))
filter()
example()
route()
