# Current tests — 5 December 2026 quota release

Current source: `src/`. Distribution: root `Start-Game.html`. Baseline: `262c905b78b96d170d63db8dc94b654d622d3dee` (after repository cleanup).

## Current automated acceptance

Five Node suites and the release comparison are recorded in [publication-checks.json](publication-checks.json). Regression scenarios cover ordinary sales, correct warm orders, wrong gifts, subsidy/rent, repeated missed-day fines, next-day reset, existing saves and an achievable quota through day 100. The published HTML must match a fresh source rebuild byte for byte. Packaged scripts are syntax-checked separately.

These checks do not certify independent participant understanding, live-camera behavior or real-time pacing. The teacher-prioritized external-player full-day session remains pending. Browser observations, if recorded below, are assistant-run and separate from participant evidence.

## Historical test records

The sections below belong to their original dates and source versions. Their deliveries-only rules and distribution-drift statements have been superseded by the 5 December ordinary-bottle release above. The current evidence JSON no longer represents the old 26 November build; its historical copy remains in Git history.

### Test record — 26 November 2026

Build under review: English Iteration 04, feather-fixed standalone distribution. Baseline source: `demo/orchard-animation@717a03884ec370228ab5fe8ab14f7b573658282e`. Test commands below run against the published `src/` snapshot; source and distribution are linked by the build/hash checks.

## Automated checks

| Command / check | Result | What it establishes |
| --- | --- | --- |
| `node src/tools/verify.cjs` | PASS | Recipes, failure consumption, stock, coins, customer preferences, tasks, day reset and malformed-save handling |
| `node src/tools/verify-garden.cjs` | PASS | Garden stock integration, overflow, duplicate protection and model craft/deliver/day route |
| `node src/tools/verify-bridge.cjs` | PASS | Mocked iframe handshake, source validation, save-and-return and DOM ordering |
| `node src/tools/verify-presentation.cjs` | PASS | English runtime scan, SVG crop reference, discrete walking cells, stable collection pose and return to idle |
| Packaged inline script syntax | PASS | Each extracted script parses in Node; not browser execution |
| ZIP integrity and playable-file comparison | PASS | Archive readable; ZIP HTML matches selected standalone HTML |
| Source rebuild / packaged HTML comparison | See evidence JSON | Reproduction result captured during publication preparation |

Machine-readable output: [publication-checks.json](publication-checks.json).

## Economy update — 30 November 2026

Automated checks rerun on the daily-economy source (`40d81fb`). These are state and substring checks, not browser runs.

| Check | Result | What it establishes |
| --- | --- | --- |
| `node src/tools/verify.cjs` | PASS | Quota base and growth, subsidy, single and repeat fines, day-one grace, rent deduction, warmth spending (tea, rent cover, lanterns), patience tip, cat wardrobe purchase and load filtering |
| `node src/tools/verify-garden.cjs` | PASS | Garden route still completes with the task removed and the subsidy added |
| `node src/tools/verify-bridge.cjs` | PASS | Iframe handshake unaffected |
| `node src/tools/verify-presentation.cjs` | PASS | English runtime text and animation rules unaffected |
| `python3 src/tools/package_complete.py` | PASS | Packager still rebuilds after the economy changes |
| Rebuilt HTML vs published `Start-Game.html` | DIFFERENT (expected) | The distribution has not been regenerated since Iteration 04 |

Nothing above was executed in a browser by the team or a participant. Day pacing, patience feel, ledger readability, lantern visuals, outfit alignment and the cat wardrobe were only inspected structurally.

## Observed author feedback

The author reported a stray shell fragment beside the feather and collection flicker. The first CSS-only crop was rejected because the fragment remained visible. The revised intrinsic SVG crop was accepted for team preview (author: “我觉得可以”). This is author acceptance, not a new participant study or proof of all gameplay routes.

## Pending independent browser playtest

Ask someone who did not build the game to play one whole day without guidance. Record tester, date, browser/device, commit, steps, observed result and severity.

1. Make an ordinary sale and explain its effect on the municipal target.
2. Craft/deliver a warm product and explain why it is worth doing and what risk actually exists.
3. Deliberately fail a recipe; recover without developer help.
4. Run short of a material; find a valid way to continue.
5. End the day and explain coins, quota and warmth in settlement.
6. Close/reopen the same browser and check progress.
7. Gather repeatedly: watch the character for flashes and check feather artwork in cabinet, tray and recipe view.
8. Test camera loading, recognition, plot selection, harvest and camera shutdown on return.
9. Play one full 3:00 day: check that the clock pauses in dialogs and the garden, that the curtain and ledger appear at zero, and that *Start day* is the only way forward.
10. Let a customer's patience run to zero and confirm they leave without a sale; then deliver while the face is 🙂 and confirm the +2 tip.
11. Miss the quota twice in a row and confirm 6 then 10 coins are deducted, and that rent is also taken.
12. Buy tea, cover the rent and light the lanterns; confirm the costs, the +30% patience from tea, the festive town and the next day's longer patience.
13. Buy and wear each cat outfit and check that it sits on the cat rather than floating.

No tester identity, satisfaction score, browser pass, live-camera success or team contribution is invented in this record. Teacher Issue #2 remains open until evidence supports its playtest questions.


## Cleanup check — 5 December 2026

Baseline: `a1bfee26f58ba911dbebfd08a66a9e1aeae53a00`. A local source copy excluding the obsolete files passed `verify.cjs`, `verify-garden.cjs`, `verify-bridge.cjs`, `verify-presentation.cjs` and `package_complete.py`. All copied runtime assets were hash-matched to the baseline. These checks validate the cleanup/build only; no gameplay fix, new browser pass or participant result is claimed. Root `Start-Game.html` and all runtime source/assets are retained without changes.


## Assistant browser check — 5 December 2026

Executed in desktop Chrome against the published HTML at commit `16d4c11607c90df7cd0fb112804fd0d5031ba2cb` (same HTML blob as the completed release).

- Initial observed state: day 1, 42 coins, warmth 65%, three ordinary bottles, quota 0/2.
- First ordinary sale: 46 coins, two bottles remaining, quota 1/2.
- Second sale and Close Shop: ordinary bottles 2, quota 2/2 met, income +8, subsidy +8, rent -5, no fine, net income +11.
- Start day 2: 53 coins, warmth 62%, three ordinary bottles, quota reset to 0/2.
- Browser reload retained day 2, 53 coins and the restored inventory/quota display.

This is a focused assistant-run browser smoke check, not an independent player session, a full three-minute timing test, a camera test or complete crafting-input coverage. Correct/wrong product quota exclusion and late-day reachability are covered by the automated state tests, not claimed as browser-played here.
