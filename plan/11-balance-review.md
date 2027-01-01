# Campaign balance review

Run `SAMPLES=500 npm run simulate` from `game/` to reproduce the report. Each policy plays two complete weeks for 500 deterministic seeds, including statutes, petitions, riots and the second week's council. The simulator calls the same scoring and campaign functions as the game.

| Policy | Mean TP | 10th–90th percentile | Mean riots | Distinct order families | Mean final heat |
| --- | ---: | ---: | ---: | ---: | ---: |
| Novice | 330.3 | 265–395 | 0 | 2.0 | 0.3 |
| Lenient | 2004.6 | 1820–2180 | 0 | 2.0 | 0.0 |
| Evidence fit | 4888.0 | 4657–5115 | 6.6 | 9.3 | 63.1 |
| Special-order troll | 3423.6 | 3210–3625 | 14.6 | 1.0 | 80.4 |
| Varied | 3685.5 | 3445–3910 | 7.7 | 10.0 | 62.5 |
| Random | 2362.9 | 2103–2634 | 10.4 | 9.9 | 67.9 |
| Points seeking | 4922.4 | 4710–5132 | 5.4 | 8.2 | 82.9 |

The simulation exposed a scoring problem. A fitting order previously lost its fit bonus after the family was used twice, even when the next case independently called for it. The fit bonus is now awarded once per case. Repeating an order still reduces its base points. A repeated filing of the same case cannot earn the bonus twice.

The values above come from `SAMPLES=500 npm run simulate` on 2027-01-01. The policies are simplified models. Skilled policies receive an 85% chance of landing a prank and a 75% chance of solving cross examination; the points policy also evaluates all available findings and orders. The points-seeking model earns only 34.4 more points per two-week run than evidence-fit play, while triggering 1.2 fewer riots and using 1.1 fewer order families on average. The troll model gets more riots, but uses one order family and scores substantially less. These figures measure incentives under those assumptions. They do not measure enjoyment, discoverability or real player behavior. Lenient play deliberately prioritizes low heat and earns fewer trolling points. Further balance decisions should follow observed play.
