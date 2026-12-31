import type {OrderId} from './content'
export const callbacks:Record<OrderId,[string,string]>={
 Warning:['🚪','The door marked CONSEQUENCES finally catches up. “Sorry. Traffic.”'],
 Repair:['🔧','A foreman puts a spirit level on the bench. “Found the problem. Whole system’s crooked.”'],
 Gold:['📜','A gilded copy of the first order arrives. Min whispers “I told them it was a draft.”'],
 Apologies:['🧻','The printer stops at 999,999. The last slip is blank, addressed to you.'],
 Jury:['🎩','A roomful of wigs asks to be excused on the grounds of knowing you personally.'],
 Hold:['☎','“Thank you for holding. Your appeal is important to us.” Kit hands you the phone. “It’s for you.”'],
 Monday:['📅','The judge from next Monday arrives. “Could you please do the other thing?”'],
 Moon:['🌙','The tide delivers a past-due notice. A wolf gets cut off mid-howl.'],
 Mayor:['🎖','A sash descends. The inbox is now big enough to live in. Kit hands you keys.'],
 Vowel:['💬','Kit tries to read the indictment without an E. “Th p opl v— oh, forg t it.”']
}
