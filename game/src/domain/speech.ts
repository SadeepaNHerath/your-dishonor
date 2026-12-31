const small=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen']
const tens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety']

export function numberWords(n:number):string{
 if(!Number.isSafeInteger(n)||n<0)throw new Error('Expected a nonnegative integer')
 if(n<20)return small[n]
 if(n<100)return tens[Math.floor(n/10)]+(n%10?' '+small[n%10]:'')
 if(n<1000)return small[Math.floor(n/100)]+' hundred'+(n%100?' '+numberWords(n%100):'')
 if(n<1000000)return numberWords(Math.floor(n/1000))+' thousand'+(n%1000?' '+numberWords(n%1000):'')
 return String(n).split('').map(d=>small[Number(d)]).join(' ')
}
function yearWords(n:number){
 const tail=n%100
 if(n>=2000&&n<2010)return 'two thousand'+(tail?' '+numberWords(tail):'')
 return numberWords(Math.floor(n/100))+(tail===0?' hundred':tail<10?' oh '+numberWords(tail):' '+numberWords(tail))
}
function clockWords(hour:number,minute:number){
 if(hour===0||hour===24)return minute===0?'midnight':'twelve'+(minute<10?' oh ':' ')+numberWords(minute)+' in the morning'
 const h=hour>12?hour-12:hour
 return numberWords(h)+(minute===0?'':minute<10?' oh '+numberWords(minute):' '+numberWords(minute))
}
const ordinal:Record<string,string>={one:'first',two:'second',three:'third',five:'fifth',eight:'eighth',nine:'ninth',twelve:'twelfth',twenty:'twentieth',thirty:'thirtieth',forty:'fortieth',fifty:'fiftieth',sixty:'sixtieth',seventy:'seventieth',eighty:'eightieth',ninety:'ninetieth'}
function ordinalWords(n:number){
 const words=numberWords(n).split(' ')
 const last=words.pop()!
 return [...words,ordinal[last]??last+'th'].join(' ')
}

/** Prepare spoken dialogue while keeping the displayed script unchanged. */
export function prepareSpeech(text:string):string{
 let result=text.replace(/\$(\d+)\.(\d{2})\b/g,(_,d:string,c:string)=>numberWords(Number(d))+(Number(d)===1?' dollar':' dollars')+(Number(c)?' and '+numberWords(Number(c))+(Number(c)===1?' cent':' cents'):''))
 result=result.replace(/\b(\d{1,2})([:.])(\d{2})\b(?:\s*([ap])\.?m\.?(?!\w))?/gi,(whole,h:string,sep:string,m:string,period:string|undefined,offset:number,source:string)=>{
  const hour=Number(h),minute=Number(m)
  if(hour>24||minute>59||(hour===24&&minute!==0))return whole
  const before=source.slice(Math.max(0,offset-32),offset)
  if(sep==='.'&&(/[$£€]$/.test(before)||(m!=='00'&&!/\b(time|clock|at|until|by|to|around)\b[^.!?]*$/i.test(before))))return whole
  const suffix=period?(period.toLowerCase()==='a'?' in the morning':' in the afternoon'):hour>12&&hour<24?' in the afternoon':''
  return clockWords(hour,minute)+suffix+(period&&whole.endsWith('.')?'.':'')
 })
 result=result.replace(/\b(\d{1,2})(?:\s*)([ap])\.?m\.?\b/gi,(_,h:string,period:string)=>numberWords(Number(h))+(period.toLowerCase()==='a'?' in the morning':' in the afternoon'))
 result=result.replace(/\b(\d+)(st|nd|rd|th)\b/gi,(_,n:string)=>ordinalWords(Number(n)))
 result=result.replace(/\b(\d+)\.(\d+)\b/g,(_,whole:string,fraction:string)=>numberWords(Number(whole))+' point '+fraction.split('').map(d=>small[Number(d)]).join(' '))
 result=result.replace(/\b(?:\d{1,3}(?:,\d{3})+|\d+)\b/g,(n:string,offset:number,source:string)=>{
  const value=Number(n.replaceAll(',',''))
  const before=source.slice(Math.max(0,offset-18),offset)
  if(value>=1900&&value<=2099&&/\b(since|in|year|of|from)\s*$/i.test(before))return yearWords(value)
  return numberWords(value)
 })
 return /^\d/.test(text)?result.charAt(0).toUpperCase()+result.slice(1):result
}
