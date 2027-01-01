# Voluntary playtest protocol

Use [the shareable invite and session packet](13-playtest-invite.md) to recruit and run short sessions.

Invite independent volunteers to play without a walkthrough. Include phone, keyboard and assistive-technology users where possible. Ask permission before taking notes or recording anything.

Observe time to the first verdict, moments of confusion, whether the player finds optional systems, and whether they choose to replay. The feedback form now separates overall enjoyment from comedy, asks whether a campaign callback was understood, and lets completed runs tag one filed case as landed, flat or confusing. All of these questions remain optional. It also asks whether the player tried both optional evidence systems, one, neither, or saw them without trying them. Review comedy averages with their respondent count and read the case tag and free-text examples before rewriting jokes; averages alone do not identify what landed. The in-game feedback form is voluntary and does not collect telemetry. GitHub submission is public and requires the player to review and submit it themselves.

For private review, a player can save the JSON report and share it through a channel they choose. The feedback form marks Community Court visitors as `not_played` and does not ask them for replay intent; the ending form asks that question only after at least one filed hearing. At the ending, players may opt into adding aggregate counts for hearings completed, sentencing families used and riots. The summary contains no player identifier, case-by-case choices or timestamps. Run `npm run review:feedback -- report1.json report2.json` from `game/` to summarize the supplied ratings and optional run counts. Check for duplicate reports manually. Keep the sample size and recruitment method alongside any score. Small or self-selected samples cannot establish a 9.9 rating.

Record observations separately without personal details. Use recurring confusion and weak jokes to prioritize changes, then test again with new players.
