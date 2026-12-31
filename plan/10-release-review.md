# Updated release review

## Editorial score

**9.4 / 10**, provisional editorial rating. This reflects the authored three-week campaign, 50 order variants, responsive first hearing, and the latest production play check. It is not an independent player rating. A 9.9 score has no independent evidence yet.

## Four review lenses

| Lens | Strength | Remaining improvement |
| --- | --- | --- |
| Comedy writer | Case evidence, returning witnesses and fifty order payoffs connect jokes to decisions. | Test which jokes still land on a second and third week. Replace weak lines using observed feedback. |
| Narrative director | Petitions, trial testimony and reopened sentences carry decisions forward. | Give the citizen panel more varied arguments and follow its decisions into a later week. |
| Systems designer | Five boss responses, alternate hearings, a weekly cup and optional orders create different choices. | Measure whether players discover the optional systems and whether the scoring encourages varied rulings. |
| UX and engineering | Keyboard focus, reduced motion, saved decisions and local exports are covered by automated tests. | Run real-device and assistive-technology sessions. Review the community queue and establish an actual public competition if demand warrants it. |

## Production play

Played the deployed site at 390 × 844 using Playwright. Completed the five-case jury cup, filed a special-order variant and checked the resulting text. The page remained within the viewport and reported no uncaught errors. This is a simulated player session.

Three cold Chromium runs with 150 ms latency and 200 KB/s download measured LCP at 1564, 1312 and 1300 ms. Resource transfer was approximately 155 KB per run. These lab figures depend on the test environment and do not represent field measurements.

## Next evidence to collect

- Observe new players on phones and keyboards without explaining the controls. Record time to first verdict, confusion and voluntary replay.
- Test screen-reader navigation and audio delivery with people who use those features.
- Track community submissions and moderation workload before introducing shared rankings.
- Compare repeat-week engagement and joke fatigue with consent-based research.

## Follow-up review

The civic council, campaign simulator, feedback form and audit week address several items above. A full second-week browser playthrough now reaches a distinct audit ending. Testing also found and fixed a story scene resetting when the hearing changed.

The current provisional editorial estimate is **9.4 / 10**. The first hearing now reaches its first question faster on the same emulated mobile profile (2.4 s median, down from 3.4 s), and axe checks cover the title, settings, guided hearing, extreme verdict preview, filed performance and an active riot with boss cover. The target of 9.9 still needs independent play feedback and assistive-technology sessions.

| Area | Remaining work |
| --- | --- |
| Comedy | Observe which lines earn a laugh across three weeks, then rewrite the least effective lines. |
| Story | Test whether players understand how the council and audit follow their settlement. |
| Balance | Compare real players’ order choices with the simulated policies in the balance review. |
| Accessibility | Observe keyboard and screen-reader users on real devices, including saved-game recovery. |

The opt-in feedback form and playtest protocol support collecting this evidence. Automated browser sessions cover interactions and layout, but cannot measure enjoyment or voluntary replay.
