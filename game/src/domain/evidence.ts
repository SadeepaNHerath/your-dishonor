export const evidence=[
 {name:'Bell receipt',back:'Counterfoil 01 · One hour collected. The ferry photo shows Kit returning the sandwich at 12:07.'},
 {name:'Wage stub',back:'One volunteer hour buys one crew shift. The ticket punch matches the bell receipt.'},
 {name:'Rain ticket',back:'QUILL · FRACTIONAL HOURS. Public rain was sold inside a private noon.'},
 {name:'Tape reverse',back:'“…to get these six people across, Lyle.” The original is dated the flood.'},
 {name:'Carbon copies',back:'ONE VOLUNTEER became ALL RESIDENTS. Your first verdict sits beneath the pad.'},
 {name:'Sale ledger',back:'Lot 12 · Every future noon. The yacht fund could pay a year of ferry wages.'},
 {name:'Egg note',back:'Sunday lunch with Min. The first receipt and the final form share a carbon sheet.'}
] as const
export function evidenceIndex(id:string){return /^C[1-7]$/.test(id)?Number(id[1])-1:-1}
