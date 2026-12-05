# Development process

## Visual source inventory — 6 December 2026

Expanded [CREDITS.md](docs/CREDITS.md#visual-assets-and-ai-assistance) to map supplied references and project-production artwork to the current asset files. Local pixel comparisons verified 12 alchemy-atlas crops and the open recipe-book crop; garden image copies were byte-matched to their existing sources. The inventory separates character references from runtime atlases, records code-drawn icons/cat clothing and labels the earlier screenshots. The original brief's project-level ChatGPT/Gemini disclosure is retained without inventing per-image model versions or visual-asset licences. Missing original generation/creator/licence records remain stated explicitly. This documentation update changes no runtime files, gameplay or test outcomes; runtime remains `80abc37` (Iteration 09).

## Current delivery — 80abc37, 5 December 2026 — wardrobe motion fix

Before the motion fix, assistant-operated Chrome checks found that hats and scarves stayed at the original sitting-pose position and floated away during Stretch. Hat purchase charged 38 → 18 coins; scarf purchase charged 18 → 2. The scarf and 2-coin balance survived reload. At 1366×768 all wardrobe actions fit in the viewport. At 1024×768 the wardrobe, workbench, cabinet and town had no observed blocked controls or out-of-viewport buttons; all six cabinet items were visible and the visible town images had no broken loads.

Iteration 09 changes the outfit renderer to use 20-frame head/neck anchors, two layers that crossfade with the cat and the same pivot for Nuzzle. Purchase, wear and save logic, original PNG artwork, audio and camera code are unchanged. Runtime: [`80abc37`](https://github.com/sd5913/Misery-Co./commit/80abc37a46546cc6f20e2c557cf92977f6610644). Seven Node suites, including `verify-cat-outfits.cjs`, and `verify-release.py` passed.

Post-fix assistant-operated Chrome checks passed for both outfits during Yawn, Stretch and Nuzzle: screenshots showed the hat following the head, scarf following the neck and both rotating with Nuzzle. Sampled layer frames/opacity targets and computed transforms/origins matched the cat. Free scarf wear/remove/rewear kept 5 coins; scene return and separate scarf/hat reloads retained the outfit and two layers. All wardrobe buttons fit at 1024×768, the full shop interface was visible and final console inspection captured no error entries. Day 3 also expired naturally to its ledger and Start day continued to Day 4. This was a focused regression, not a new three-day pass or independent participant test; browser sampling did not cover every animation frame. [Wardrobe/layout record](docs/TEST_RECORDS.md#g-wardrobe-and-layout--5-december-2026).

## Earlier audio delivery — 45aec5b, 5 December 2026

The team could not recover reliable identities and permissions for the earlier audio and requested replacements matching the rainy dark-fairytale setting. We selected two music-box loops by Aureolus_Omicron under CC0: *Spooky Waltz* for the shop/workbench/town and *Sad Tune* for the orchard. Short click and liquid-stir effects were synthesized with Codex assistance, without third-party samples. [Sources and licence](docs/CREDITS.md).

All four source MP3s were replaced and the standalone HTML rebuilt. Volume matching, a mild low-pass filter and short edge fades were applied to the music. Existing sound controls, scene switching, save data and gameplay code were retained. Six Node suites, decoding/peak checks and source/build comparison passed. A focused published Chrome check then verified shop/orchard switching, mute, settings persistence and stir playback/stop; this does not establish subjective listening quality or cross-device reliability. [Current validation](docs/TEST_RECORDS.md#audio-refresh--5-december-2026).

## Gameplay baseline — 06eb99b, 5 December 2026

The runtime is **timer persistence and workbench order fixes**, following the ordinary-bottle quota correction. [Play online](https://sd5913.github.io/Misery-Co./) · [current tests](docs/TEST_RECORDS.md) · [feature status](docs/FEATURE_STATUS.md) · [release details](src/PLAYTEST_FIXES.md).

| Observed issue | Decision and change | Evidence / next action |
| --- | --- | --- |
| Assistant three-day run found refresh restoring a full day | Save day time, patience, scene, crafting presentation and ledger state | Current UI lifecycle suite and focused Chrome reload/settlement observations; no claim of a new post-fix three-day run |
| Workbench hid the current customer's order | Add compact order reference in workbench/cabinet and departure notice | Chrome observed replacement order and checked spacing |
| Homepage omitted an existing live deployment | Put Pages link at top; retain download and source entry | Pages loaded current order card in Chrome on 5 December |
| Different documents described different releases/check counts | Align README, feature table, test index, player/source guides and JSON to runtime 06eb99b | This is documentation-only; game code/build unchanged |
| Automated/assistant checks do not establish player motivation | Leave participant test explicitly pending | Team will conduct the real-player test and record actual results |

## Tutor feedback and iteration summary

The tutor's written [formative review in Issue #2](https://github.com/sd5913/Misery-Co./issues/2), dated **15 November 2026**, praised the tension between selling gloomy products and helping residents with warm products. It asked us to make the current demo easy to find, expose editable source, test the core choice with another player, and record decisions and follow-up owners. The tutor did not run the game during that review. The later entries below describe team development work, rather than additional tutor evaluations.

| Date | Feedback or observed problem | Team response | Remaining follow-up |
| --- | --- | --- | --- |
| 15 November 2026 | The current playable version was unclear; source was difficult to inspect; the quota–warmth choice needed player evidence. | Use the review to prioritize a clear entry point, browsable source and a short full-day playtest. | Check whether a new player understands ordinary sales, warm products and their consequences. |
| 26 November 2026 | Multiple versions caused confusion; the presentation needed English; the feather showed an extra fragment and the gathering character flickered. | Deliver the selected English preview with editable source; correct the feather crop and gathering animation. | Continue checking display and gathering behavior on actual devices. |
| 28–30 November 2026 | The business loop lacked clear time pressure and end-of-day consequences. | Add the day clock, customer patience, rent, quota rewards and penalties, and uses for warmth. The quota was corrected again on 5 December, as recorded below. | Use participant feedback to judge pacing, difficulty and the value of the two product choices. |
| 5 December 2026 | Refresh restored time; the workbench hid the current order; quota rules and release descriptions were inconsistent. | Persist timer and scene state, add an order reference, correct the ordinary-sales quota, and align the entry point and release documentation. | Collect participant observations before deciding on further gameplay changes. |

### Validation status

Automated checks and assistant browser sessions have examined crafting, sales, settlement and save/reload behavior. The earlier three-day assistant run found issues; the current fixes received focused regression checks, not a new complete three-day run. Detailed versions, observations and limitations remain in [TEST_RECORDS.md](docs/TEST_RECORDS.md).

The project author reports that camera and gesture controls worked without issues in their check. The device, browser, exact build and individual actions were not specified; this is author-reported evidence, separate from assistant-operated Chrome checks. **Independent full-day participant testing is still pending.** Additional tutorial feedback and player results will be recorded when collected.

### Agreed follow-up responsibilities

These are the next responsibilities agreed by the team, rather than claims that these checks are already complete. The broader role summary remains in [README.md](README.md#7-team-collaboration).

| Team member | Next responsibility |
| --- | --- |
| Yang Shuhan | Collect playtest issues and follow up on operation flow and interaction fixes. |
| Luo Yadan | Check whether quotas, coins, warmth and rewards create understandable choices and reasonable pacing. |
| Yan Xiyuan | Review visual guidance, icons and short prompts for clarity and consistency. |
| Tang Siqi | Check audio, startup instructions and presentation files; help organize test results. |

All four members will discuss the findings and prioritize problems that prevent normal play. The team will identify the actual participant-test facilitator and tester, record the tested version and observations, and rerun affected checks after fixes. Audio provenance has now been resolved by replacement; final visual-asset rights remain for the team to confirm.

The sections below preserve earlier dates and decisions. Their references to a deliveries-only quota, an unmatched build or pending browser work describe earlier versions.

## Historical delivery — 26 November 2026

The author requested the approved English team preview on `main`, with editable source and clear reviewer entry points. No new branch is created for this delivery. Earlier experiments remain on `demo/orchard-animation`.

| Observation | Decision and change | Evidence / next action |
| --- | --- | --- |
| Teacher Issue #2 could not identify one current demo or inspect ZIP-only code | Select Iteration 04 and publish a root playable HTML, a ZIP, and normal `src/` files | README links player guide, feature status, test record and source |
| Prior main README mixed concept promises with outdated operation instructions | Preserve the original brief; make current README describe the selected implementation | Do not treat weekly suspicion/closure concepts as proven runtime behavior |
| Author needs English for presentation | Translate runtime messages, labels, names and instructions while preserving supplied art | Automated runtime text scan; team review still needed |
| Feather showed a neighboring sprite fragment | CSS-only crop was insufficient; use an intrinsic SVG viewport with the original embedded PNG | Author accepted revised local preview; browser regression remains in test plan |
| Collector flashed during gathering | Replace interpolated atlas positions and brightness cycling with discrete cells and a stable collection pose | Mocked animation checks pass; repeated real-browser gathering still pending |
| Evidence mixed automated and human checks | Report each category separately and leave unperformed participant tests pending | Independent full-day playtest is next |

## Daily economy — 30 November 2026

Playtesting on 28–30 November produced a run of changes to the day loop. They were kept as small, single-purpose commits on `main` so teammates could rebase against them; `ui.js` was avoided until the audio work landed.

| Observation | Decision and change | Evidence / next action |
| --- | --- | --- |
| A tenant could not tell when a day ended and wandered through day one indefinitely | Add a 3:00 clock with pause rules, a closing curtain and a ledger; the next day starts only on *Start day* | Constant is `DAY_SECONDS` in `ui.js`; pacing never playtested outside the team |
| Closing early had no consequence, so the quota–warmth dilemma did not exist in play | Count only custom deliveries toward the quota, add an 8-coin subsidy, 6/10-coin fines and 5-coin daily rent | `verify.cjs` covers the curve, both fine steps and the rent; balance unvalidated |
| Customers waited forever, so leaving the counter cost nothing | 50-second patience with a face and percentage, walk-aways that never count as sales, and a 2-coin tip while the face is happy | Automated checks cover rotation and walk-aways; feel needs a browser |
| Warmth only ever rose, so it stopped meaning anything | Make it spendable (tea 10, rent 20, lanterns 15), decay it 3 per morning, and give lantern night a next-day patience bonus | Save format unchanged; older saves default the new counters |
| The Town Hall task was free money and duplicated the quota | Remove accept/claim and fold the reward into the quota subsidy | `claimTask` and both task fields deleted; tests updated |
| The published `Start-Game.html` no longer matches `src/` | Leave the distribution alone while iterating, but record the drift in the README and feature status | Rebuild and republish before the next review |

## Next team actions recorded at the earlier delivery

- Project lead: assign an independent playtest facilitator and tester on the [team board](https://github.com/orgs/sd5913/projects/30/views/1). No owner has been assigned by this publication.
- Assigned facilitator: run the scenarios in [TEST_RECORDS.md](docs/TEST_RECORDS.md), record actual observations and the tested commit.
- Team: decide whether quota versus warmth has a real understandable consequence; prioritize the observed issue before adding more features.
- Developers: fix reproducible failures, rerun affected checks, then update the source and generated distribution together.

## History and provenance

The baseline integrated source is `717a03884ec370228ab5fe8ab14f7b573658282e` on `demo/orchard-animation`; the English revision retains the existing gameplay/save rules. Iterations 1–3 remain historical prototypes. The earlier brief and tutorial log are preserved in [ORIGINAL_PROJECT_BRIEF.md](docs/ORIGINAL_PROJECT_BRIEF.md); future-week plans there are not evidence of completed work.

## AI assistance

ChatGPT/Codex assisted with implementation, translation, packaging, automated checks and this documentation under the author's direction. Supplied references and feedback determined the visual constraints and revisions. Automated checks and author approval are recorded without claiming a participant test or inventing individual contribution records.


## Repository cleanup — 5 December 2026

Removed duplicate historical builds, source ZIPs and copied assets from the current `archive/` folder. The exact pre-cleanup files remain in [Git history](https://github.com/sd5913/Misery-Co./tree/a1bfee26f58ba911dbebfd08a66a9e1aeae53a00/archive). Removed obsolete `package.py` / `package_github.py`, an unused translation lookup, and the superseded source validation note; the source README now links the shared test record. Current game code, assets, audio, character design sheets, screenshots, storyboard, workflow, Pages redirect and playable HTML are retained. No gameplay change is included.

Validation: existing four Node checks and `package_complete.py` passed on the cleaned source snapshot. This was source/build validation, not a new browser or participant playtest. The deployed `Start-Game.html` is unchanged.


## Quota and version alignment — 5 December 2026

The author requested a tested quota fix and consistent release documentation directly on `main`, without a new branch. This revision follows the repository cleanup; it does not include the earlier unconfirmed review-document expansion.

- Corrected public quota to ordinary rain-bottle sales. Matching warm orders still give warmth and tips; wrong gifts cannot satisfy a quota.
- Capped the quota at the three-bottle daily supply (2 on days 1–4, then 3). The current-day count can be restored from remaining bottles without clearing inventory or garden saves.
- Updated Town Hall, sale tooltip/progress, help, ledger, player guide, README and feature status. Removed the obsolete municipal-task ledger row; labeled daily profit as Net income.
- Rebuilt root `Start-Game.html` from the current source. Added quota regression and repeatable source/distribution comparison. Current results are in `docs/publication-checks.json`; historical test statements remain dated.
- Independent participant testing and real-time/live-camera checks remain separate pending work. No new participant feedback or tutor meeting is claimed.
