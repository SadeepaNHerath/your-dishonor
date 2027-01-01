import {validateCases} from '../domain/content'
import {monday} from './monday'
import reactions from './reactions.json'
const drafts=validateCases([...monday,...[
 {
  "id": "A12",
  "title": "Stole a revolving door",
  "filer": "Porters",
  "accused": "Sal Slide",
  "charge": "Stole a revolving door",
  "claim": "I want the court to look into this. Stole a revolving door.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Security footage shows she walked out once. The building kept turning.",
  "exhibitAlt": "The evidence file reads: Security footage shows she walked out once. The building kept turning.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Give the town hall a seat belt.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Sal Slide must carry out the special order. Give the town hall a seat belt.",
   "Acquit": "The court must arrange the special order. Give the town hall a seat belt.",
   "Blame": "Porters must carry out the special order. Give the town hall a seat belt."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A13",
  "title": "Stole 40 left shoes",
  "filer": "Cobbler",
  "accused": "Lou Lace",
  "charge": "Stole 40 left shoes",
  "claim": "I want the court to look into this. Stole 40 left shoes.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "His shop sells only rights. An invoice calls these free samples.",
  "exhibitAlt": "The evidence file reads: His shop sells only rights. An invoice calls these free samples.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Repair",
  "gold": "Open a lost and left department.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Lou Lace must carry out the special order. Open a lost and left department.",
   "Acquit": "The court must arrange the special order. Open a lost and left department.",
   "Blame": "Cobbler must carry out the special order. Open a lost and left department."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A14",
  "title": "Stole the zebra crossing",
  "filer": "Council",
  "accused": "Dot Peel",
  "charge": "Stole the zebra crossing",
  "claim": "I want the court to look into this. Stole the zebra crossing.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Wet stripes lead to a retirement home with a busy road outside.",
  "exhibitAlt": "The evidence file reads: Wet stripes lead to a retirement home with a busy road outside.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Order the road to look both ways.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Dot Peel must carry out the special order. Order the road to look both ways.",
   "Acquit": "The court must arrange the special order. Order the road to look both ways.",
   "Blame": "Council must carry out the special order. Order the road to look both ways."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B12",
  "title": "Tap dancing all night",
  "filer": "Pat",
  "accused": "upstairs tenant",
  "charge": "Tap dancing all night",
  "claim": "I want the court to look into this. Tap dancing all night.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "A loose tap has been auditioning for a plumber.",
  "exhibitAlt": "The evidence file reads: A loose tap has been auditioning for a plumber.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Mayor",
  "gold": "Book the sink for a matinee.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "upstairs tenant must carry out the special order. Book the sink for a matinee.",
   "Acquit": "The court must arrange the special order. Book the sink for a matinee.",
   "Blame": "Pat must carry out the special order. Book the sink for a matinee."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B13",
  "title": "Bouquet caught the wrong person",
  "filer": "Bride",
  "accused": "florist",
  "charge": "Bouquet caught the wrong person",
  "claim": "I want the court to look into this. Bouquet caught the wrong person.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Tiny magnets match the best man's new dental work.",
  "exhibitAlt": "The evidence file reads: Tiny magnets match the best man's new dental work.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Repair",
  "gold": "Marry the flowers to the fridge.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "florist must carry out the special order. Marry the flowers to the fridge.",
   "Acquit": "The court must arrange the special order. Marry the flowers to the fridge.",
   "Blame": "Bride must carry out the special order. Marry the flowers to the fridge."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B14",
  "title": "Never in the same spot",
  "filer": "Driver",
  "accused": "bus stop",
  "charge": "Never in the same spot",
  "claim": "I want the court to look into this. Never in the same spot.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Little wheels. The bus stop is trying to catch the bus.",
  "exhibitAlt": "The evidence file reads: Little wheels. The bus stop is trying to catch the bus.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Monday",
  "gold": "Issue it a season ticket.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "bus stop must carry out the special order. Issue it a season ticket.",
   "Acquit": "The court must arrange the special order. Issue it a season ticket.",
   "Blame": "Driver must carry out the special order. Issue it a season ticket."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A21",
  "title": "Stole a pier",
  "filer": "Harbour",
  "accused": "Peg Legge",
  "charge": "Stole a pier",
  "claim": "She stole the pier. It was here yesterday.",
  "defence": "I only moved the sign marked LAND.",
  "exhibit": "A tide chart shows the pier kept its position. Peg moved the sign marked LAND.",
  "exhibitAlt": "The evidence file reads: A tide chart shows the pier kept its position. Peg moved the sign marked LAND.",
  "press": "The tide chart says the pier hasn’t moved.",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The pier refuses to move. The LAND sign requests a change of address."
  ],
  "fit": "Repair",
  "gold": "Require land to hold still for roll call.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Peg Legge must carry out the special order. Require land to hold still for roll call.",
   "Acquit": "The court must arrange the special order. Require land to hold still for roll call.",
   "Blame": "Harbour must carry out the special order. Require land to hold still for roll call."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A22",
  "title": "Stole the front of the queue",
  "filer": "Captain",
  "accused": "Stan Ding",
  "charge": "Stole the front of the queue",
  "claim": "I want the court to look into this. Stole the front of the queue.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The ticket dispenser gives 1 to everyone. He stole a velvet rope.",
  "exhibitAlt": "The evidence file reads: The ticket dispenser gives 1 to everyone. He stole a velvet rope.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea ties the rope in a knot. It joins the queue and cuts in front.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Tie both ends together. Let Stan go first.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Stan Ding must carry out the special order. Tie both ends together. Let Stan go first.",
   "Acquit": "The court must arrange the special order. Tie both ends together. Let Stan go first.",
   "Blame": "Captain must carry out the special order. Tie both ends together. Let Stan go first."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A23",
  "title": "Stole the foghorn",
  "filer": "Choir",
  "accused": "Ed Echo",
  "charge": "Stole the foghorn",
  "claim": "I want the court to look into this. Stole the foghorn.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The horn has a signed contract as a bass.",
  "exhibitAlt": "The evidence file reads: The horn has a signed contract as a bass.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Mayor",
  "gold": "Grant the harbour one solo per fog.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Ed Echo must carry out the special order. Grant the harbour one solo per fog.",
   "Acquit": "The court must arrange the special order. Grant the harbour one solo per fog.",
   "Blame": "Choir must carry out the special order. Grant the harbour one solo per fog."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A24",
  "title": "Pocketed the catch",
  "filer": "Fishmonger",
  "accused": "Gill Finn",
  "charge": "Pocketed the catch",
  "claim": "I want the court to look into this. Pocketed the catch.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "A tank in his coat has tiny ferry seats. The fish bought passage.",
  "exhibitAlt": "The evidence file reads: A tank in his coat has tiny ferry seats. The fish bought passage.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Collect fares in scales.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Gill Finn must carry out the special order. Collect fares in scales.",
   "Acquit": "The court must arrange the special order. Collect fares in scales.",
   "Blame": "Fishmonger must carry out the special order. Collect fares in scales."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B21",
  "title": "Boat always late",
  "filer": "Commuters",
  "accused": "Captain Ro",
  "charge": "Boat always late",
  "claim": "The boat is always late.",
  "defence": "We arrived tomorrow. That’s early for tomorrow.",
  "exhibit": "A punched ticket says departure yesterday, arrival tomorrow.",
  "exhibitAlt": "The evidence file reads: A punched ticket says departure yesterday, arrival tomorrow.",
  "press": "The ticket says departure yesterday, arrival tomorrow.",
  "bestPrank": "Call an object",
  "prankReplies": [
   "Bea rocks the boat. Everyone files a complaint.",
   "The ticket charges for three days.",
   "The cyclist’s bell rings twice. “Two stops late,” Min translates."
  ],
  "fit": "Monday",
  "gold": "Make the timetable swim ahead.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Captain Ro must carry out the special order. Make the timetable swim ahead.",
   "Acquit": "The court must arrange the special order. Make the timetable swim ahead.",
   "Blame": "Commuters must carry out the special order. Make the timetable swim ahead."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B22",
  "title": "Sandwich intimidation",
  "filer": "Sailor",
  "accused": "gull",
  "charge": "Sandwich intimidation",
  "claim": "I want the court to look into this. Sandwich intimidation.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "A photo shows the sailor dressed as a chip to bait the gull.",
  "exhibitAlt": "The evidence file reads: A photo shows the sailor dressed as a chip to bait the gull.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Warning",
  "gold": "Require both to attend a picnic in plain clothes.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "gull must carry out the special order. Require both to attend a picnic in plain clothes.",
   "Acquit": "The court must arrange the special order. Require both to attend a picnic in plain clothes.",
   "Blame": "Sailor must carry out the special order. Require both to attend a picnic in plain clothes."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B23",
  "title": "Sarcastic honking",
  "filer": "Mayor",
  "accused": "tugboat",
  "charge": "Sarcastic honking",
  "claim": "I want the court to look into this. Sarcastic honking.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Its signal book translates the noise to NICE YACHT.",
  "exhibitAlt": "The evidence file reads: Its signal book translates the noise to NICE YACHT.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Apologies",
  "gold": "Require written sarcasm in triplicate.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "tugboat must carry out the special order. Require written sarcasm in triplicate.",
   "Acquit": "The court must arrange the special order. Require written sarcasm in triplicate.",
   "Blame": "Mayor must carry out the special order. Require written sarcasm in triplicate."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B24",
  "title": "Bicycle paid double",
  "filer": "Cyclist",
  "accused": "ferryman",
  "charge": "Bicycle paid double",
  "claim": "I want the court to look into this. Bicycle paid double.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The ticket says two tired passengers.",
  "exhibitAlt": "The evidence file reads: The ticket says two tired passengers.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Give each wheel a window seat.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "ferryman must carry out the special order. Give each wheel a window seat.",
   "Acquit": "The court must arrange the special order. Give each wheel a window seat.",
   "Blame": "Cyclist must carry out the special order. Give each wheel a window seat."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "C2",
  "title": "The Ferry v. Its Passengers",
  "filer": "Ferry",
  "accused": "passengers",
  "charge": "Unpaid ghost crossing",
  "claim": "A conductor bills commuters for a crossing they cannot remember.",
  "defence": "Show me the original, Your Dishonor.",
  "exhibit": "A punched ticket fits receipt 01. Kit steps off the boat with a glued-on moustache. The wage stub reads ONE VOLUNTEER HOUR = ONE CREW SHIFT.",
  "exhibitAlt": "A punched ticket fits receipt 01. Kit steps off the boat with a glued-on moustache. The wage stub reads ONE VOLUNTEER HOUR = ONE CREW SHIFT.",
  "press": "Min points to the underside of the original.",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea demonstrates. A second copy falls out.",
   "The small print names the person holding the stamp.",
   "The evidence requests its own lawyer."
  ],
  "fit": "Mayor",
  "gold": "Make the boat commute to the passengers.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "passengers must arrange the special order. Make the boat commute to the passengers.",
   "Acquit": "The court must arrange the special order. Make the boat commute to the passengers.",
   "Blame": "Ferry must arrange the special order. Make the boat commute to the passengers."
  },
  "reactions": {
   "Guilty": "The gallery studies the result.",
   "Acquit": "Min files the receipt under COURT EXPENSES.",
   "Blame": "The city asks for a copy of the invoice."
  },
  "clue": "The crew was paid in hours. One surrendered hour buys one crew shift."
 },
 {
  "id": "A31",
  "title": "Stole 12 umbrellas",
  "filer": "Hotel",
  "accused": "Val Ette",
  "charge": "Stole 12 umbrellas",
  "claim": "I want the court to look into this. Stole 12 umbrellas.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "All carry identical initials. The hotel owns one umbrella and 12 mirrors.",
  "exhibitAlt": "The evidence file reads: All carry identical initials. The hotel owns one umbrella and 12 mirrors.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Moon",
  "gold": "Charge every reflection for a room.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Val Ette must carry out the special order. Charge every reflection for a room.",
   "Acquit": "The court must arrange the special order. Charge every reflection for a room.",
   "Blame": "Hotel must carry out the special order. Charge every reflection for a room."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A32",
  "title": "Stole private rain",
  "filer": "Broker",
  "accused": "Dew Drop",
  "charge": "Stole private rain",
  "claim": "I want the court to look into this. Stole private rain.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Bottle label says bottled at source. The source is a leak in his own yacht.",
  "exhibitAlt": "The evidence file reads: Bottle label says bottled at source. The source is a leak in his own yacht.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Put a meter on the hole.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Dew Drop must carry out the special order. Put a meter on the hole.",
   "Acquit": "The court must arrange the special order. Put a meter on the hole.",
   "Blame": "Broker must carry out the special order. Put a meter on the hole."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A33",
  "title": "Pinched the eighteenth hole",
  "filer": "Golfers",
  "accused": "Moe Lawn",
  "charge": "Pinched the eighteenth hole",
  "claim": "I want the court to look into this. Pinched the eighteenth hole.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The groundskeeper's boot contains a receipt for 17 holes.",
  "exhibitAlt": "The evidence file reads: The groundskeeper's boot contains a receipt for 17 holes.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Warning",
  "gold": "Award a trophy for best unfinished business.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Moe Lawn must carry out the special order. Award a trophy for best unfinished business.",
   "Acquit": "The court must arrange the special order. Award a trophy for best unfinished business.",
   "Blame": "Golfers must carry out the special order. Award a trophy for best unfinished business."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A34",
  "title": "Stole the decimal point",
  "filer": "Banker",
  "accused": "Penny Nib",
  "charge": "Stole the decimal point",
  "claim": "I want the court to look into this. Stole the decimal point.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "A tipped waiter now owns the bank. He still hasn't got the tip.",
  "exhibitAlt": "The evidence file reads: A tipped waiter now owns the bank. He still hasn't got the tip.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Repair",
  "gold": "Move the point back one place per apology.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Penny Nib must carry out the special order. Move the point back one place per apology.",
   "Acquit": "The court must arrange the special order. Move the point back one place per apology.",
   "Blame": "Banker must carry out the special order. Move the point back one place per apology."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B31",
  "title": "Suit worn by a double",
  "filer": "Tailor",
  "accused": "millionaire",
  "charge": "Suit worn by a double",
  "claim": "I want the court to look into this. Suit worn by a double.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The double is a coat hanger filling in for a cancelled appearance.",
  "exhibitAlt": "The evidence file reads: The double is a coat hanger filling in for a cancelled appearance.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Mayor",
  "gold": "Let the hanger give the speech.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "millionaire must carry out the special order. Let the hanger give the speech.",
   "Acquit": "The court must arrange the special order. Let the hanger give the speech.",
   "Blame": "Tailor must carry out the special order. Let the hanger give the speech."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B32",
  "title": "Silence package includes thoughts",
  "filer": "Guest",
  "accused": "spa",
  "charge": "Silence package includes thoughts",
  "claim": "I want the court to look into this. Silence package includes thoughts.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Fine print lists the thoughts as complimentary.",
  "exhibitAlt": "The evidence file reads: Fine print lists the thoughts as complimentary.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Provide a louder cucumber.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "spa must carry out the special order. Provide a louder cucumber.",
   "Acquit": "The court must arrange the special order. Provide a louder cucumber.",
   "Blame": "Guest must carry out the special order. Provide a louder cucumber."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B33",
  "title": "Sunset blocked by hedge",
  "filer": "Neighbour",
  "accused": "mansion",
  "charge": "Sunset blocked by hedge",
  "claim": "I want the court to look into this. Sunset blocked by hedge.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The gardener trimmed it into a picture of the sunset.",
  "exhibitAlt": "The evidence file reads: The gardener trimmed it into a picture of the sunset.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Monday",
  "gold": "Sentence the hedge to autumn.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "mansion must carry out the special order. Sentence the hedge to autumn.",
   "Acquit": "The court must arrange the special order. Sentence the hedge to autumn.",
   "Blame": "Neighbour must carry out the special order. Sentence the hedge to autumn."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B34",
  "title": "Paid in exposure",
  "filer": "Pianist",
  "accused": "yacht club",
  "charge": "Paid in exposure",
  "claim": "I want the court to look into this. Paid in exposure.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "A photograph proves the stage was outside in a thunderstorm.",
  "exhibitAlt": "The evidence file reads: A photograph proves the stage was outside in a thunderstorm.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Repair",
  "gold": "Pay the pianist in dry notes with interest.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "yacht club must carry out the special order. Pay the pianist in dry notes with interest.",
   "Acquit": "The court must arrange the special order. Pay the pianist in dry notes with interest.",
   "Blame": "Pianist must carry out the special order. Pay the pianist in dry notes with interest."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "C3",
  "title": "The Man With Two Afternoons",
  "filer": "Broker",
  "accused": "City",
  "charge": "Public rain in private noon",
  "claim": "My private noon contained eleven minutes of public rain.",
  "defence": "Show me the original, Your Dishonor.",
  "exhibit": "Water from the broker’s cuff reveals a watermark on the ticket. QUILL · FRACTIONAL HOURS.",
  "exhibitAlt": "Water from the broker’s cuff reveals a watermark on the ticket. QUILL · FRACTIONAL HOURS.",
  "press": "Min points to the underside of the original.",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea demonstrates. A second copy falls out.",
   "The small print names the person holding the stamp.",
   "The evidence requests its own lawyer."
  ],
  "fit": "Gold",
  "gold": "Give every puddle a share of the yacht.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "City must arrange the special order. Give every puddle a share of the yacht.",
   "Acquit": "The court must arrange the special order. Give every puddle a share of the yacht.",
   "Blame": "Broker must arrange the special order. Give every puddle a share of the yacht."
  },
  "reactions": {
   "Guilty": "The gallery studies the result.",
   "Acquit": "Min files the receipt under COURT EXPENSES.",
   "Blame": "The city asks for a copy of the invoice."
  },
  "clue": "Quill sold slices of the missing hour to private buyers."
 },
 {
  "id": "A41",
  "title": "Stole every ending",
  "filer": "Library",
  "accused": "Paige Turn",
  "charge": "Stole every ending",
  "claim": "I want the court to look into this. Stole every ending.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The pages are in the returns slot. She can't part with the middle.",
  "exhibitAlt": "The evidence file reads: The pages are in the returns slot. She can't part with the middle.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Hold",
  "gold": "Place her on the last page of the waiting list.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Paige Turn must carry out the special order. Place her on the last page of the waiting list.",
   "Acquit": "The court must arrange the special order. Place her on the last page of the waiting list.",
   "Blame": "Library must carry out the special order. Place her on the last page of the waiting list."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A42",
  "title": "Stole the good silver",
  "filer": "Aunt",
  "accused": "Finn Fork",
  "charge": "Stole the good silver",
  "claim": "I want the court to look into this. Stole the good silver.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "An inventory shows twelve spoons labelled FOR GUESTS. Finn is visiting.",
  "exhibitAlt": "The evidence file reads: An inventory shows twelve spoons labelled FOR GUESTS. Finn is visiting.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Declare him a guest until he washes up.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Finn Fork must carry out the special order. Declare him a guest until he washes up.",
   "Acquit": "The court must arrange the special order. Declare him a guest until he washes up.",
   "Blame": "Aunt must carry out the special order. Declare him a guest until he washes up."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A43",
  "title": "Stole a family recipe",
  "filer": "Bakery",
  "accused": "Dora Crumb",
  "charge": "Stole a family recipe",
  "claim": "I want the court to look into this. Stole a family recipe.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "A flour bag carries the same recipe and a better family photo.",
  "exhibitAlt": "The evidence file reads: A flour bag carries the same recipe and a better family photo.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Mayor",
  "gold": "Grant the bag visiting rights.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Dora Crumb must carry out the special order. Grant the bag visiting rights.",
   "Acquit": "The court must arrange the special order. Grant the bag visiting rights.",
   "Blame": "Bakery must carry out the special order. Grant the bag visiting rights."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A44",
  "title": "Stole the spotlight",
  "filer": "Theatre",
  "accused": "Alf Light",
  "charge": "Stole the spotlight",
  "claim": "I want the court to look into this. Stole the spotlight.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "He aimed it at his mother in row six. She wrote the show.",
  "exhibitAlt": "The evidence file reads: He aimed it at his mother in row six. She wrote the show.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Give row six a curtain call.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Alf Light must carry out the special order. Give row six a curtain call.",
   "Acquit": "The court must arrange the special order. Give row six a curtain call.",
   "Blame": "Theatre must carry out the special order. Give row six a curtain call."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B41",
  "title": "Identical birthday cards",
  "filer": "Dad",
  "accused": "twins",
  "charge": "Identical birthday cards",
  "claim": "I want the court to look into this. Identical birthday cards.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Two receipts. Dad has been telling the same joke since 1986.",
  "exhibitAlt": "The evidence file reads: Two receipts. Dad has been telling the same joke since 1986.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Apologies",
  "gold": "Order a new punchline by Father's Day.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "twins must carry out the special order. Order a new punchline by Father's Day.",
   "Acquit": "The court must arrange the special order. Order a new punchline by Father's Day.",
   "Blame": "Dad must carry out the special order. Order a new punchline by Father's Day."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B42",
  "title": "Plays favourites",
  "filer": "Sisters",
  "accused": "heirloom clock",
  "charge": "Plays favourites",
  "claim": "I want the court to look into this. Plays favourites.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "It chimes only when someone opens the biscuit drawer.",
  "exhibitAlt": "The evidence file reads: It chimes only when someone opens the biscuit drawer.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Split the biscuits by time zone.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "heirloom clock must carry out the special order. Split the biscuits by time zone.",
   "Acquit": "The court must arrange the special order. Split the biscuits by time zone.",
   "Blame": "Sisters must carry out the special order. Split the biscuits by time zone."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B43",
  "title": "Family portrait missing dad",
  "filer": "Couple",
  "accused": "photographer",
  "charge": "Family portrait missing dad",
  "claim": "I want the court to look into this. Family portrait missing dad.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Dad took the picture to save money. He also invoiced himself.",
  "exhibitAlt": "The evidence file reads: Dad took the picture to save money. He also invoiced himself.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Repair",
  "gold": "Hang a mirror beside the frame.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "photographer must carry out the special order. Hang a mirror beside the frame.",
   "Acquit": "The court must arrange the special order. Hang a mirror beside the frame.",
   "Blame": "Couple must carry out the special order. Hang a mirror beside the frame."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B44",
  "title": "Group chat too quiet",
  "filer": "Nana",
  "accused": "cousins",
  "charge": "Group chat too quiet",
  "claim": "I want the court to look into this. Group chat too quiet.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "She muted them on the day they taught her how.",
  "exhibitAlt": "The evidence file reads: She muted them on the day they taught her how.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Hold",
  "gold": "Read all 846 messages into a pillow.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "cousins must carry out the special order. Read all 846 messages into a pillow.",
   "Acquit": "The court must arrange the special order. Read all 846 messages into a pillow.",
   "Blame": "Nana must carry out the special order. Read all 846 messages into a pillow."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "C4",
  "title": "The City v. Nell Potts",
  "filer": "City",
  "accused": "Nell Potts",
  "charge": "Breaking a promise",
  "claim": "She offered her lunch for as long as it takes.",
  "defence": "Show me the original, Your Dishonor.",
  "exhibit": "Turn over the flood recording. “To get these six people across, Lyle. And give me back my spoon.” The original is dated years ago.",
  "exhibitAlt": "Turn over the flood recording. “To get these six people across, Lyle. And give me back my spoon.” The original is dated years ago.",
  "press": "Min points to the underside of the original.",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea demonstrates. A second copy falls out.",
   "The small print names the person holding the stamp.",
   "The evidence requests its own lawyer."
  ],
  "fit": "Gold",
  "gold": "Sentence the city to listen to the end of a sentence.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Nell Potts must arrange the special order. Sentence the city to listen to the end of a sentence.",
   "Acquit": "The court must arrange the special order. Sentence the city to listen to the end of a sentence.",
   "Blame": "City must arrange the special order. Sentence the city to listen to the end of a sentence."
  },
  "reactions": {
   "Guilty": "The gallery studies the result.",
   "Acquit": "Min files the receipt under COURT EXPENSES.",
   "Blame": "The city asks for a copy of the invoice."
  },
  "clue": "Nell offered one hour during the flood. She never agreed to surrender everyone’s lunch."
 },
 {
  "id": "A51",
  "title": "Stole the original",
  "filer": "Printer",
  "accused": "Cal Copy",
  "charge": "Stole the original",
  "claim": "I want the court to look into this. Stole the original.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The original says SAMPLE across its face. Cal's copy lacks the warning.",
  "exhibitAlt": "The evidence file reads: The original says SAMPLE across its face. Cal's copy lacks the warning.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Order the two sheets to swap alibis.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Cal Copy must carry out the special order. Order the two sheets to swap alibis.",
   "Acquit": "The court must arrange the special order. Order the two sheets to swap alibis.",
   "Blame": "Printer must carry out the special order. Order the two sheets to swap alibis."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A52",
  "title": "Stole his signature",
  "filer": "Lawyer",
  "accused": "Mark Ditto",
  "charge": "Stole his signature",
  "claim": "I want the court to look into this. Stole his signature.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Mark turns out to be the pen. His owner is in the jury.",
  "exhibitAlt": "The evidence file reads: Mark turns out to be the pen. His owner is in the jury.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Jury",
  "gold": "Summon the hand as an accomplice.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Mark Ditto must carry out the special order. Summon the hand as an accomplice.",
   "Acquit": "The court must arrange the special order. Summon the hand as an accomplice.",
   "Blame": "Lawyer must carry out the special order. Summon the hand as an accomplice."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A53",
  "title": "Stole a fake",
  "filer": "Museum",
  "accused": "Art Faux",
  "charge": "Stole a fake",
  "claim": "I want the court to look into this. Stole a fake.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The insurance appraisal values the forgery above the original.",
  "exhibitAlt": "The evidence file reads: The insurance appraisal values the forgery above the original.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Repair",
  "gold": "Make the original study harder.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Art Faux must carry out the special order. Make the original study harder.",
   "Acquit": "The court must arrange the special order. Make the original study harder.",
   "Blame": "Museum must carry out the special order. Make the original study harder."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A54",
  "title": "Stole a haircut",
  "filer": "Barber",
  "accused": "Bea Hive",
  "charge": "Stole a haircut",
  "claim": "I want the court to look into this. Stole a haircut.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "A customer escaped wearing half a haircut. The barber kept half her hat.",
  "exhibitAlt": "The evidence file reads: A customer escaped wearing half a haircut. The barber kept half her hat.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Hold a reunion down the middle.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Bea Hive must carry out the special order. Hold a reunion down the middle.",
   "Acquit": "The court must arrange the special order. Hold a reunion down the middle.",
   "Blame": "Barber must carry out the special order. Hold a reunion down the middle."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B51",
  "title": "Birthday priority",
  "filer": "Clone",
  "accused": "original",
  "charge": "Birthday priority",
  "claim": "I want the court to look into this. Birthday priority.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Birth records show both were printed on the same sheet.",
  "exhibitAlt": "The evidence file reads: Birth records show both were printed on the same sheet.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Monday",
  "gold": "Assign alternate candles.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "original must carry out the special order. Assign alternate candles.",
   "Acquit": "The court must arrange the special order. Assign alternate candles.",
   "Blame": "Clone must carry out the special order. Assign alternate candles."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B52",
  "title": "Unauthorised encore",
  "filer": "Singer",
  "accused": "parrot",
  "charge": "Unauthorised encore",
  "claim": "I want the court to look into this. Unauthorised encore.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Backstage tape shows the parrot taught the singer.",
  "exhibitAlt": "The evidence file reads: Backstage tape shows the parrot taught the singer.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Mayor",
  "gold": "Give the bird top billing and one cracker rider.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "parrot must carry out the special order. Give the bird top billing and one cracker rider.",
   "Acquit": "The court must arrange the special order. Give the bird top billing and one cracker rider.",
   "Blame": "Singer must carry out the special order. Give the bird top billing and one cracker rider."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B53",
  "title": "Gossip at work",
  "filer": "Clerk",
  "accused": "copier",
  "charge": "Gossip at work",
  "claim": "I want the court to look into this. Gossip at work.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "It prints everyone's secrets. The clerk forgot to empty the tray.",
  "exhibitAlt": "The evidence file reads: It prints everyone's secrets. The clerk forgot to empty the tray.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Apologies",
  "gold": "Transfer it to the weather department.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "copier must carry out the special order. Transfer it to the weather department.",
   "Acquit": "The court must arrange the special order. Transfer it to the weather department.",
   "Blame": "Clerk must carry out the special order. Transfer it to the weather department."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B54",
  "title": "Stole applause",
  "filer": "Actor",
  "accused": "understudy",
  "charge": "Stole applause",
  "claim": "I want the court to look into this. Stole applause.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The applause track has an understudy too.",
  "exhibitAlt": "The evidence file reads: The applause track has an understudy too.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Make the audience audition.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "understudy must carry out the special order. Make the audience audition.",
   "Acquit": "The court must arrange the special order. Make the audience audition.",
   "Blame": "Actor must carry out the special order. Make the audience audition."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "C5",
  "title": "Seven Counts of the Same Signature",
  "filer": "Min",
  "accused": "Quill",
  "charge": "Serial signatures",
  "claim": "Your stamp appears on tomorrow’s order.",
  "defence": "Show me the original, Your Dishonor.",
  "exhibit": "Kit lifts seven carbon sheets from Quill’s glove. Five are used. Two are ready for the weekend. Under ONE VOLUNTEER, a carbon reads ALL RESIDENTS.",
  "exhibitAlt": "Kit lifts seven carbon sheets from Quill’s glove. Five are used. Two are ready for the weekend. Under ONE VOLUNTEER, a carbon reads ALL RESIDENTS.",
  "press": "Min points to the underside of the original.",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea demonstrates. A second copy falls out.",
   "The small print names the person holding the stamp.",
   "The evidence requests its own lawyer."
  ],
  "fit": "Hold",
  "gold": "Make Quill sign for every copy of himself.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Quill must arrange the special order. Make Quill sign for every copy of himself.",
   "Acquit": "The court must arrange the special order. Make Quill sign for every copy of himself.",
   "Blame": "Min must arrange the special order. Make Quill sign for every copy of himself."
  },
  "reactions": {
   "Guilty": "The gallery studies the result.",
   "Acquit": "Min files the receipt under COURT EXPENSES.",
   "Blame": "The city asks for a copy of the invoice."
  },
  "clue": "Quill copied Nell’s signature and used the court’s stamp to certify each withdrawal."
 },
 {
  "id": "A61",
  "title": "Stole the last word",
  "filer": "Auctioneer",
  "accused": "Lotta Bid",
  "charge": "Stole the last word",
  "claim": "I want the court to look into this. Stole the last word.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "A recording ends with SOLD. Lotta took the D and sold the SOL to a choir.",
  "exhibitAlt": "The evidence file reads: A recording ends with SOLD. Lotta took the D and sold the SOL to a choir.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Award the choir custody of the high note.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Lotta Bid must carry out the special order. Award the choir custody of the high note.",
   "Acquit": "The court must arrange the special order. Award the choir custody of the high note.",
   "Blame": "Auctioneer must carry out the special order. Award the choir custody of the high note."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A62",
  "title": "Stole invisible art",
  "filer": "Valuer",
  "accused": "Cam O. Flage",
  "charge": "Stole invisible art",
  "claim": "I want the court to look into this. Stole invisible art.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "A bare hook has a fresh dust outline of an even smaller hook.",
  "exhibitAlt": "The evidence file reads: A bare hook has a fresh dust outline of an even smaller hook.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Warning",
  "gold": "Order a public viewing of the evidence bag.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Cam O. Flage must carry out the special order. Order a public viewing of the evidence bag.",
   "Acquit": "The court must arrange the special order. Order a public viewing of the evidence bag.",
   "Blame": "Valuer must carry out the special order. Order a public viewing of the evidence bag."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A63",
  "title": "Stole wake-up calls",
  "filer": "Hotel",
  "accused": "Rob Bell",
  "charge": "Stole wake-up calls",
  "claim": "I want the court to look into this. Stole wake-up calls.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "A sack of phones rings at noon. Nobody wanted the calls until noon vanished.",
  "exhibitAlt": "The evidence file reads: A sack of phones rings at noon. Nobody wanted the calls until noon vanished.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Mayor",
  "gold": "Appoint Rob official rooster on weekends.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Rob Bell must carry out the special order. Appoint Rob official rooster on weekends.",
   "Acquit": "The court must arrange the special order. Appoint Rob official rooster on weekends.",
   "Blame": "Hotel must carry out the special order. Appoint Rob official rooster on weekends."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A64",
  "title": "Stole naming rights",
  "filer": "Yacht club",
  "accused": "Nick Knot",
  "charge": "Stole naming rights",
  "claim": "I want the court to look into this. Stole naming rights.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The registration now says FOR SALE and five people have offered to buy it.",
  "exhibitAlt": "The evidence file reads: The registration now says FOR SALE and five people have offered to buy it.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Rename the yacht ALREADY SOLD.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Nick Knot must carry out the special order. Rename the yacht ALREADY SOLD.",
   "Acquit": "The court must arrange the special order. Rename the yacht ALREADY SOLD.",
   "Blame": "Yacht club must carry out the special order. Rename the yacht ALREADY SOLD."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B61",
  "title": "Hand went up on its own",
  "filer": "Bidder",
  "accused": "paddle",
  "charge": "Hand went up on its own",
  "claim": "I want the court to look into this. Hand went up on its own.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The paddle still has a string attached to the auctioneer.",
  "exhibitAlt": "The evidence file reads: The paddle still has a string attached to the auctioneer.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Jury",
  "gold": "Put the auctioneer on strings for community theatre.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "paddle must carry out the special order. Put the auctioneer on strings for community theatre.",
   "Acquit": "The court must arrange the special order. Put the auctioneer on strings for community theatre.",
   "Blame": "Bidder must carry out the special order. Put the auctioneer on strings for community theatre."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B62",
  "title": "Forecast second-hand",
  "filer": "Investor",
  "accused": "fortune teller",
  "charge": "Forecast second-hand",
  "claim": "I want the court to look into this. Forecast second-hand.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "It is yesterday's newspaper with tomorrow pencilled on it.",
  "exhibitAlt": "The evidence file reads: It is yesterday's newspaper with tomorrow pencilled on it.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Monday",
  "gold": "Give a refund last week.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "fortune teller must carry out the special order. Give a refund last week.",
   "Acquit": "The court must arrange the special order. Give a refund last week.",
   "Blame": "Investor must carry out the special order. Give a refund last week."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B63",
  "title": "Box marked priceless",
  "filer": "Collector",
  "accused": "auctioneer",
  "charge": "Box marked priceless",
  "claim": "I want the court to look into this. Box marked priceless.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The box contains the missing price tags.",
  "exhibitAlt": "The evidence file reads: The box contains the missing price tags.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Repair",
  "gold": "Sell them separately, starting at zero.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "auctioneer must carry out the special order. Sell them separately, starting at zero.",
   "Acquit": "The court must arrange the special order. Sell them separately, starting at zero.",
   "Blame": "Collector must carry out the special order. Sell them separately, starting at zero."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B64",
  "title": "Won't admit him",
  "filer": "Janitor",
  "accused": "VIP rope",
  "charge": "Won't admit him",
  "claim": "I want the court to look into this. Won't admit him.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The rope is attached to his own belt loop.",
  "exhibitAlt": "The evidence file reads: The rope is attached to his own belt loop.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Mayor",
  "gold": "Appoint the janitor head of admissions.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "VIP rope must carry out the special order. Appoint the janitor head of admissions.",
   "Acquit": "The court must arrange the special order. Appoint the janitor head of admissions.",
   "Blame": "Janitor must carry out the special order. Appoint the janitor head of admissions."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "C6",
  "title": "The Auction v. The Highest Bidder",
  "filer": "Auction",
  "accused": "highest bidder",
  "charge": "Refused to pay",
  "claim": "Lot 12 is every future noon. The judge’s stamp is bidding on a stick.",
  "defence": "Show me the original, Your Dishonor.",
  "exhibit": "Min cuts the string. Under the auctioneer’s cloth, the yacht fund ledger shows a year of ferry wages. Kit steals your chair with you on it.",
  "exhibitAlt": "Min cuts the string. Under the auctioneer’s cloth, the yacht fund ledger shows a year of ferry wages. Kit steals your chair with you on it.",
  "press": "Min points to the underside of the original.",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea demonstrates. A second copy falls out.",
   "The small print names the person holding the stamp.",
   "The evidence requests its own lawyer."
  ],
  "fit": "Moon",
  "gold": "Impound the yacht in a public bathtub.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "highest bidder must arrange the special order. Impound the yacht in a public bathtub.",
   "Acquit": "The court must arrange the special order. Impound the yacht in a public bathtub.",
   "Blame": "Auction must arrange the special order. Impound the yacht in a public bathtub."
  },
  "reactions": {
   "Guilty": "The gallery studies the result.",
   "Acquit": "Min files the receipt under COURT EXPENSES.",
   "Blame": "The city asks for a copy of the invoice."
  },
  "clue": "The yacht fund could pay a year of ferry wages. The auction would make the lease permanent."
 },
 {
  "id": "A71",
  "title": "Stole the jury box",
  "filer": "Court",
  "accused": "Sid Seat",
  "charge": "Stole the jury box",
  "claim": "I want the court to look into this. Stole the jury box.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "A shipping label says RETURN TO SENDER. Twelve jurors are still in it.",
  "exhibitAlt": "The evidence file reads: A shipping label says RETURN TO SENDER. Twelve jurors are still in it.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Jury",
  "gold": "Deliver the jury by registered post.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Sid Seat must carry out the special order. Deliver the jury by registered post.",
   "Acquit": "The court must arrange the special order. Deliver the jury by registered post.",
   "Blame": "Court must carry out the special order. Deliver the jury by registered post."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A72",
  "title": "Stole the judge's robe",
  "filer": "Bea",
  "accused": "May Hem",
  "charge": "Stole the judge's robe",
  "claim": "I want the court to look into this. Stole the judge's robe.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The lining holds 14 stolen spoons and a note from the previous judge.",
  "exhibitAlt": "The evidence file reads: The lining holds 14 stolen spoons and a note from the previous judge.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Call the pockets as separate witnesses.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "May Hem must carry out the special order. Call the pockets as separate witnesses.",
   "Acquit": "The court must arrange the special order. Call the pockets as separate witnesses.",
   "Blame": "Bea must carry out the special order. Call the pockets as separate witnesses."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A73",
  "title": "Stole the key to the city",
  "filer": "Min",
  "accused": "Don Key",
  "charge": "Stole the key to the city",
  "claim": "I want the court to look into this. Stole the key to the city.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "It opens only the executive biscuit tin. Quill has changed the locks.",
  "exhibitAlt": "The evidence file reads: It opens only the executive biscuit tin. Quill has changed the locks.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Give the biscuits the right to remain crunchy.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Don Key must carry out the special order. Give the biscuits the right to remain crunchy.",
   "Acquit": "The court must arrange the special order. Give the biscuits the right to remain crunchy.",
   "Blame": "Min must carry out the special order. Give the biscuits the right to remain crunchy."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "A74",
  "title": "Stole tomorrow's headline",
  "filer": "Press",
  "accused": "Tess Type",
  "charge": "Stole tomorrow's headline",
  "claim": "I want the court to look into this. Stole tomorrow's headline.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The headline already reads JUDGE ACQUITTED. The reverse says JUDGE CONVICTED.",
  "exhibitAlt": "The evidence file reads: The headline already reads JUDGE ACQUITTED. The reverse says JUDGE CONVICTED.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Repair",
  "gold": "Make the paper print both on a Möbius strip.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "Tess Type must carry out the special order. Make the paper print both on a Möbius strip.",
   "Acquit": "The court must arrange the special order. Make the paper print both on a Möbius strip.",
   "Blame": "Press must carry out the special order. Make the paper print both on a Möbius strip."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B71",
  "title": "Chair squeaks guilty",
  "filer": "Juror",
  "accused": "court",
  "charge": "Chair squeaks guilty",
  "claim": "I want the court to look into this. Chair squeaks guilty.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Oil it and it squeaks INNOCENT. The chairs share a vent with Quill.",
  "exhibitAlt": "The evidence file reads: Oil it and it squeaks INNOCENT. The chairs share a vent with Quill.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Gold",
  "gold": "Let the chair cross-examine its cushion.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "court must carry out the special order. Let the chair cross-examine its cushion.",
   "Acquit": "The court must arrange the special order. Let the chair cross-examine its cushion.",
   "Blame": "Juror must carry out the special order. Let the chair cross-examine its cushion."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B72",
  "title": "Everyone objects",
  "filer": "Clerk",
  "accused": "public",
  "charge": "Everyone objects",
  "claim": "I want the court to look into this. Everyone objects.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The gallery thought OBJECTION was the Wi-Fi password.",
  "exhibitAlt": "The evidence file reads: The gallery thought OBJECTION was the Wi-Fi password.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Vowel",
  "gold": "Change it to I REST MY CASE.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "public must carry out the special order. Change it to I REST MY CASE.",
   "Acquit": "The court must arrange the special order. Change it to I REST MY CASE.",
   "Blame": "Clerk must carry out the special order. Change it to I REST MY CASE."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B73",
  "title": "Unlicensed percussion",
  "filer": "Bea",
  "accused": "gavel",
  "charge": "Unlicensed percussion",
  "claim": "I want the court to look into this. Unlicensed percussion.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "Her sheet music has exactly as many beats as your riot count.",
  "exhibitAlt": "The evidence file reads: Her sheet music has exactly as many beats as your riot count.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Mayor",
  "gold": "Give the gavel a tiny drum kit.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "gavel must carry out the special order. Give the gavel a tiny drum kit.",
   "Acquit": "The court must arrange the special order. Give the gavel a tiny drum kit.",
   "Blame": "Bea must carry out the special order. Give the gavel a tiny drum kit."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "B74",
  "title": "Conflict of interest",
  "filer": "Quill",
  "accused": "judge",
  "charge": "Conflict of interest",
  "claim": "I want the court to look into this. Conflict of interest.",
  "defence": "Before you stamp anything, please examine the exhibit.",
  "exhibit": "The interest is listed on his own bank statement.",
  "exhibitAlt": "The evidence file reads: The interest is listed on his own bank statement.",
  "press": "Min taps the exhibit. “Read the last line again.”",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea tries a demonstration. The gallery asks for an encore.",
   "Min reads the small print. “The court accepts all consequences in pencil.”",
   "The exhibit declines to comment."
  ],
  "fit": "Moon",
  "gold": "Pay it to the queue outside.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "judge must carry out the special order. Pay it to the queue outside.",
   "Acquit": "The court must arrange the special order. Pay it to the queue outside.",
   "Blame": "Quill must carry out the special order. Pay it to the queue outside."
  },
  "reactions": {
   "Guilty": "The gallery takes a photograph for the complaint book.",
   "Acquit": "Min stamps the court’s own stationery. “We have an invoice.”",
   "Blame": "The filer reaches for a fresh complaint form."
  }
 },
 {
  "id": "C7",
  "title": "Botherby v. You",
  "filer": "Botherby",
  "accused": "You",
  "charge": "Reckless use of office",
  "claim": "Every signature here was authorised by this court.",
  "defence": "Show me the original, Your Dishonor.",
  "exhibit": "Min lays the first receipt on the contract. Nell unfolds the note on the egg. Kit seats the Pottses together. The clock holds at 11:59.",
  "exhibitAlt": "Min lays the first receipt on the contract. Nell unfolds the note on the egg. Kit seats the Pottses together. The clock holds at 11:59.",
  "press": "Min points to the underside of the original.",
  "bestPrank": "Fine print",
  "prankReplies": [
   "Bea demonstrates. A second copy falls out.",
   "The small print names the person holding the stamp.",
   "The evidence requests its own lawyer."
  ],
  "fit": "Gold",
  "gold": "Sentence yourself to enforce every metaphor you have ever used.",
  "prop": "person",
  "goldPreviews": {
   "Guilty": "You must arrange the special order. Sentence yourself to enforce every metaphor you have ever used.",
   "Acquit": "The court must arrange the special order. Sentence yourself to enforce every metaphor you have ever used.",
   "Blame": "Botherby must arrange the special order. Sentence yourself to enforce every metaphor you have ever used."
  },
  "reactions": {
   "Guilty": "The gallery studies the result.",
   "Acquit": "Min files the receipt under COURT EXPENSES.",
   "Blame": "The city asks for a copy of the invoice."
  },
  "clue": "The clock obeys one final public order. Decide who pays for the ferry from Monday onward."
 }
]])

const scripts=import.meta.glob<Record<string,Partial<import('../domain/content').CourtCase>>>('./days/*.json',{eager:true,import:'default'})
const dialogue=Object.assign({},...Object.values(scripts))
export const week=validateCases(drafts.map(c=>({...c,...dialogue[c.id],...reactions[c.id as keyof typeof reactions]})))
