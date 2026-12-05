# Development process

## Current delivery — 06eb99b, 5 December 2026

The runtime is **timer persistence and workbench order fixes**, following the ordinary-bottle quota correction. [Play online](https://sd5913.github.io/Misery-Co./) · [current tests](docs/TEST_RECORDS.md) · [feature status](docs/FEATURE_STATUS.md) · [release details](src/PLAYTEST_FIXES.md).

| Observed issue | Decision and change | Evidence / next action |
| --- | --- | --- |
| Assistant three-day run found refresh restoring a full day | Save day time, patience, scene, crafting presentation and ledger state | Current UI lifecycle suite and focused Chrome reload/settlement observations; no claim of a new post-fix three-day run |
| Workbench hid the current customer's order | Add compact order reference in workbench/cabinet and departure notice | Chrome observed replacement order and checked spacing |
| Homepage omitted an existing live deployment | Put Pages link at top; retain download and source entry | Pages loaded current order card in Chrome on 5 December |
| Different documents described different releases/check counts | Align README, feature table, test index, player/source guides and JSON to runtime 06eb99b | This is documentation-only; game code/build unchanged |
| Automated/assistant checks do not establish player motivation | Leave participant test explicitly pending | Team will conduct the real-player test and record actual results |

Current next actions:
- Team: conduct the independent full-day playtest and decide the actual facilitator/tester; existing board assignments can be used or confirmed by the team.
- Team: record genuine tutor feedback, participant observations and follow-up owners in the linked board/process record; no new feedback is invented here.
- Developers: respond to reproducible findings and rerun affected checks.
- Camera/device testing and asset-source confirmation remain separate pending work.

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
