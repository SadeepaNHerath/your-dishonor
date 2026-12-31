# Community court

Players can write or import a fictional case pack, preview it locally and open a prefilled GitHub issue for review. The player submits the issue on GitHub. Nothing is sent automatically.

## Moderation

A maintainer checks originality, appropriateness, coherence and the finding. Validate the submitted JSON with `communityPack` in `game/src/domain/community.ts`. Add the approved case to `curatedCases` in a reviewed pull request. Set its optional `issue` to the approved submission's GitHub issue number. The weekly rotation uses the curated list and the deployment publishes approved cases. Keep the issue open for discussion and thumbs-up voting.

The weekly screen links to the issue and can fetch its public thumbs-up count when requested. GitHub handles sign-in and voting. House examples currently have no linked issues, so public votes begin when a maintainer approves a submission.

## Play

The weekly challenge records one ruling per UTC week on this browser. The spectator jury passes a device between players and reveals a local tally. Ballots are unverified and do not change official scores. Weekly history is stored separately in local storage and is not included in the main save export. There is no global ranked leaderboard.

The house docket now contains 17 playable cases. Players can select any case for an unscored hearing, and the weekly rotation draws from the same catalogue.

The weekly jury cup gives local contestants the same five cases and ranks their scores on the device. The current round and standings survive reload for the UTC week. The cup is an informal pass-and-play contest.
