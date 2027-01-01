# Campaign balance review

Run `SAMPLES=100 npm run simulate` from `game/` to reproduce the report. Each policy plays two complete weeks for 100 deterministic seeds, including statutes, petitions, riots and the second week's council. The simulator calls the same scoring and campaign functions as the game.

| Policy | Mean TP | 10th–90th percentile | Mean riots | Distinct order families | Mean final heat |
| --- | ---: | ---: | ---: | ---: | ---: |
| Novice | 331.3 | 265–405 | 0 | 2.0 | 0.3 |
| Lenient | 2005.3 | 1810–2200 | 0 | 2.0 | 0.0 |
| Evidence fit | 4870.1 | 4665–5069 | 6.6 | 9.3 | 62.7 |
| Special-order troll | 3412.4 | 3210–3625 | 14.7 | 1.0 | 80.4 |
| Varied | 3689.3 | 3450–3932 | 7.8 | 10.0 | 62.8 |
| Random | 2355.2 | 2094–2637 | 10.3 | 9.9 | 68.2 |
| Points seeking | 4902.1 | 4710–5090 | 5.3 | 8.2 | 82.8 |

The simulation exposed a scoring problem. A fitting order previously lost its fit bonus after the family was used twice, even when the next case independently called for it. The fit bonus is now awarded once per case. Repeating an order still reduces its base points. A repeated filing of the same case cannot earn the bonus twice.

The values above come from `SAMPLES=100 npm run simulate` on 2027-01-01. The policies are simplified models. Skilled policies receive an 85% chance of landing a prank and a 75% chance of solving cross examination; the points policy also evaluates all available findings and orders. These figures measure incentives under those assumptions. They do not measure enjoyment, discoverability or real player behavior. Lenient play deliberately prioritizes low heat and earns fewer trolling points. Further balance decisions should follow observed play.
