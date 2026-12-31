import type {OrderId} from './content'
const scenes:Record<OrderId,readonly {prop:string;line:string}[]>={
 Warning:[
  {prop:'bell',line:'The bell rings once. Even the echo gets a warning.'},
  {prop:'paper',line:'The warning arrives in writing. The handwriting is also warned.'},
  {prop:'ticket',line:'Tomorrow’s postcard arrives early. It looks disappointed.'},
  {prop:'hand',line:'The mime raises a hand. The court hears absolutely nothing.'},
  {prop:'clock',line:'Tomorrow calls. It would like this warning back.'}],
 Repair:[
  {prop:'box',line:'The crew repairs the problem and leaves a very small invoice.'},
  {prop:'clock',line:'The clock starts ticking. It asks to be paid by the hour.'},
  {prop:'umbrella',line:'Every umbrella opens indoors to inspect its new handle.'},
  {prop:'ledger',line:'The minutes are smooth again. The council immediately wrinkles them.'},
  {prop:'portrait',line:'The mayor’s eyebrows return, each with its own photographer.'}],
 Gold:[
  {prop:'stamp',line:'The special stamp requests a second opinion from its gold twin.'},
  {prop:'sandwich',line:'The sandwich takes the stand. Its crust requests anonymity.'},
  {prop:'ticket',line:'The soup’s subtitles lag behind the spoon by three slurps.'},
  {prop:'bell',line:'The public bell insists on a private dressing room.'},
  {prop:'ledger',line:'The ceremonial keeper files the receipt for the ceremony.'}],
 Apologies:[
  {prop:'printer',line:'The printer unrolls a million apologies. It has one left for itself.'},
  {prop:'parrot',line:'The pigeon accepts the apology and repeats it to every pigeon.'},
  {prop:'music',line:'Alphabetical apologies begin with an extremely nervous A.'},
  {prop:'paper',line:'The sorry newspaper prints a correction to its correction.'},
  {prop:'printer',line:'The printer accepts the apology in its original paper tray.'}],
 Jury:[
  {prop:'chair',line:'The jury wig grows a smaller, equally tired wig.'},
  {prop:'shoes',line:'The lost socks elect a foreperson with excellent heel marks.'},
  {prop:'bottle',line:'The puddles deliberate. The deepest puddle abstains.'},
  {prop:'sandwich',line:'The sandwich jury reaches a crust-to-crust decision.'},
  {prop:'moon',line:'The moon asks to be excused on account of the tides.'}],
 Hold:[
  {prop:'phone',line:'The hold music changes. It is still the same four notes.'},
  {prop:'sandwich',line:'The sandwich desk transfers you to the bread department.'},
  {prop:'bell',line:'The callback bell rings while you are still on hold.'},
  {prop:'phone',line:'The human supervisor is on lunch. The phone is very sorry.'},
  {prop:'paper',line:'The menu has twelve options. All twelve are the menu.'}],
 Monday:[
  {prop:'ticket',line:'Monday opens its doors. Tuesday has already taken the keys.'},
  {prop:'clock',line:'Last Tuesday stamps your passport with yesterday’s ink.'},
  {prop:'paper',line:'Sunday stretches across the week and demands overtime.'},
  {prop:'egg',line:'Leap day hops over the calendar and lands on the receipt.'},
  {prop:'clock',line:'The lunch hour is missing. The waiting room serves crumbs.'}],
 Moon:[
  {prop:'moon',line:'One moon is fined. The other side of the moon denies everything.'},
  {prop:'egg',line:'Tiny moons arrive in instalments, each with its own envelope.'},
  {prop:'box',line:'The lunar cheese deposit causes a very local eclipse.'},
  {prop:'bottle',line:'Twelve tides arrive in a bucket. The bucket requests a receipt.'},
  {prop:'sandwich',line:'The solar sandwich toasts itself and declines a refund.'}],
 Mayor:[
  {prop:'chat',line:'The problem becomes mayor and immediately files a complaint.'},
  {prop:'paper',line:'The complaints desk opens. Its first complaint is about the desk.'},
  {prop:'umbrella',line:'The umbrellas elect a mayor under a rain of ballots.'},
  {prop:'sandwich',line:'Lunch appoints a deputy. The pickle takes the oath.'},
  {prop:'rope',line:'The queue elects its front as mayor. The back wants a recount.'}],
 Vowel:[
  {prop:'music',line:'The favourite vowel leaves the alphabet and changes its address.'},
  {prop:'paper',line:'E is suspended. The indictment becomes significantly shorter.'},
  {prop:'chat',line:'The court speaks without A. The clerk requests a longer recess.'},
  {prop:'ticket',line:'The borrowed O rolls back to its owner in a padded envelope.'},
  {prop:'book',line:'The alphabet is on probation. Z has already missed its check-in.'}]
}
export function editionPayoff(order:OrderId,index=0){return scenes[order][index]??scenes[order][0]}

// The variant adds a comic condition to the case's own order.
const specialInstructions=[
 '',
 'The sandwich must testify under oath.',
 'The soup must have subtitles for every slurp.',
 'The public bell must keep an hourly duty roster.',
 'A ceremonial keeper must file every receipt.'
]
export function specialInstruction(index:number){
 return specialInstructions[index]||undefined
}
