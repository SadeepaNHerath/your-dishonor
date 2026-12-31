export const counterclaims:Record<string,string>={
 B22:'The gull says the sailor threatened to put the sandwich in a sealed lunch tin. The gull calls that intimidation.',
 B32:'The spa says the guest demanded silence while announcing every thought through the reception microphone.',
 B42:'The clock says the sisters keep setting it forward whenever they are late. It requests compensation in minutes.',
 B52:'The parrot says the singer kept performing over its encore. It wants the singer fined for excessive chorus.',
 B62:'The fortune teller says the investor sold tomorrow’s forecast yesterday. The teller wants the advance returned.',
 B72:'The public says the clerk filed every objection under agreement. The public requests a correction.'
}
export function counterclaim(id:string){return counterclaims[id]}
export type CounterFinding='Guilty'|'Acquit'
