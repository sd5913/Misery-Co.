# Tests — town labels and material-sprite repair, 6 December 2026

Current update: [`4a5faa9`](https://github.com/sd5913/Misery-Co./commit/4a5faa9303fa03f710c486caf37f0a962898f62c), **Iteration 11 — town labels and material-sprite repair**. This adds hover/focus action labels and restores the two isolated material PNGs. Earlier first-day hint, wardrobe and other observations below retain their original versions.

Previous hint release: [`e4e58c9`](https://github.com/sd5913/Misery-Co./commit/e4e58c9a3636867ab66df1e982a1fd19db9d4082), Iteration 10. [guidance.js](../src/guidance.js) retains its first-day six-second behavior.

Earlier wardrobe baseline: [`80abc37`](https://github.com/sd5913/Misery-Co./commit/80abc37a46546cc6f20e2c557cf92977f6610644), Iteration 09. Outfit motion is corrected; purchase/wear/save rules, PNG artwork, audio and camera code are unchanged. Audio remains [`45aec5b`](https://github.com/sd5913/Misery-Co./commit/45aec5b63bbd166eec8a5810678bc3042cce2a9c), with timer/order behavior from [`06eb99b`](https://github.com/sd5913/Misery-Co./commit/06eb99b5e7f97fb2324eb2c854e7c3db704ce8cf). Source: [src/](../src/); build: [Start-Game.html](../Start-Game.html); [play online](https://sd5913.github.io/Misery-Co./). Documentation-only updates do not change this runtime identifier.

## Evidence index

| Session | Tested version | Method | What it establishes |
| --- | --- | --- | --- |
| A — three game days | `1f0c1cd9184e45859e4734572022eb1a983d31c8` (before timer/order fix) | Assistant-operated desktop Chrome, actual visible controls | Connected recipes, failure/recovery, gathering, deliveries and three settlements; exposed reload clock reset and missing workbench order |
| B — fix regression | `06eb99b` timer/order release; gameplay unchanged in the audio refresh | Six Node suites + rebuild comparison; focused assistant-operated Chrome | Saved time/patience, partial stirring, finished bottle, order change, ledger reload and one-time settlement |
| C — earlier cat wardrobe | Same pre-timer-fix runtime as A; before the wardrobe motion fix | Assistant-operated desktop Chrome | Red collar purchase, visible wear and saved ownership; not all outfits in that session |
| D — online entry | Timer/order Pages build, observed 5 December before the audio refresh | Assistant-operated desktop Chrome | Public entry loaded and current workbench order card appeared; entry check, not a full online route |
| F — audio refresh | `45aec5b` | MP3 decoding/peak inspection, six Node suites, rebuilt-file comparison and assistant-operated published Chrome | Four replacements decode; source/package match; shop/orchard switching, mute, saved settings and stir start/stop observed. Does not establish subjective quality or cross-device playback |
| G — wardrobe/layout | Pre-fix observations and post-fix `80abc37` regression | Assistant-operated desktop Chrome; seven Node suites and release comparison | Hat/scarf motion, free wear/remove/rewear, scene return, reload and 1024×768 layout passed focused checks; browser animation samples are not exhaustive |
| H — author camera/gesture report | Exact tested build not specified | Project author's report | Author reports camera and gesture controls working without issues; no device/browser or per-action detail supplied |
| I — first-day progress hints | Current [guidance source](../src/guidance.js) | Automated simulated-interface timing/input checks | Day-one workbench/cabinet targets, six-second delay, useful progress and irrelevant-click behavior; not a participant result |
| J — town labels/material sprites | [`4a5faa9`](https://github.com/sd5913/Misery-Co./commit/4a5faa9303fa03f710c486caf37f0a962898f62c) | Simulated interaction, sprite inspection and release checks | Six building hotspots, four resident controls and the flower-field entry; isolated mushroom/full feather PNGs. No independent-player result is added |
| E — independent player session | To be selected by team | **Not performed / no result recorded** | Team will test comprehension, motivation and unaided failure recovery |

A and B are different sessions/versions: the three-day run must not be presented as a new three-day pass after the fix. Camera evidence is attributed separately to the project author. No participant identity, satisfaction score or tutor meeting is invented.

## J. Town labels and material sprites — 6 December 2026

Six town buildings, all four walking residents and the flower-field entry now reveal short action labels on hover or keyboard focus. Residents pause while hovered or keyboard-focused, making them easier to select.

The six building hotspots are Town Hall, Grandma Martha's home, Grandpa Gardener's home, the shop, Old Orchard and the pavilion. Their existing actions remain in place. The four walking residents and the flower-field entry also have hover/focus labels; keyboard focus must give the same action information as hover.

The mushroom and feather PNGs are isolated again from the original RGBA atlas: the mushroom no longer includes the neighboring feather fragment, and the feather retains its left edge and full quill without the adjacent shell. The earlier cropped SVG is no longer used. Current PNGs: [material-mushroom.png](../src/assets/sprites/material-mushroom.png) and [material-feather.png](../src/assets/sprites/material-feather.png). Source tracing and processing are recorded in [CREDITS.md](CREDITS.md#visual-assets-and-ai-assistance).

All eight Node test suites passed, including the presentation and first-day guidance regressions. The town controls were checked with simulated input and inspected hover/focus styles. Both corrected PNGs were visually inspected and matched the assets embedded in the game. Rebuilding from source produced the same HTML as the public download (SHA-256 `3d6e45a8b46aa61f05514275f106e7f6f4282e02b9be80d30f5f20dc08db692f`). [Pages deployment](https://github.com/sd5913/Misery-Co./actions/runs/47635877366).

## I. First-day progress hints — 6 December 2026

On day one, the next useful workbench or ingredient-cabinet control glows after **six seconds without progress on the current order**. Moving the pointer or clicking an unrelated/wrong control does not restart the delay. Useful recipe progress restarts it; hints are off after day one and outside these two views.

The helper follows the current recipe and available ingredients. It can point to a needed cabinet material, the next tray/add/heat/stir/pour control, a recovery action or the return control. It suppresses the glow while a hold/heating action, dialog or garden overlay is active, or while the document is hidden; it does not force a fixed sequence or change recipe/reward rules.

`node src/tools/verify-guidance.cjs` passed with simulated DOM, input and time. It covers idle time, unrelated clicks and pointer movement, ingredient selection, heating, stirring, pouring and day-two suppression. This is automated behavior evidence, not an independent participant test or proof of visual quality.

All eight Node suites passed for [`e4e58c9`](https://github.com/sd5913/Misery-Co./commit/e4e58c9a3636867ab66df1e982a1fd19db9d4082). The rebuilt single-file game matched the public GitHub Pages download byte for byte (SHA-256 `3be3548d523f85befd59016ab28f344f6d7ef4bc6df1a0ec345924f3aafe213c`). [Pages deployment](https://github.com/sd5913/Misery-Co./actions/runs/47629990575).

## A. Three-day browser run — before fix

Started a new game with 42 coins and 65% warmth. Days 1 and 2 ended automatically; Day 3 used Close Shop. Day 4 was opened only to check the Day 3 deduction.

| Day | Ordinary sales | Correct warm deliveries | Crafts / failed | Income | Subsidy | Rent | Fine | Coins after starting next day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2 | 0 | 1 / 0 | +15 | +8 | -5 | 0 | 60 |
| 2 | 0 | 1 | 3 / 1 | +17 | 0 | -5 | -6 | 66 |
| 3 | 0 | 2 | 1 / 0 | +20 | 0 | -5 | -10 | 71 |

Day 1 included spending 25 warmth on tea/lanterns. Day 3 included an intentional reload, which extended its clock because of the then-existing bug.

Observed:
- Made all three valid recipes through heat, hold-to-stir and hold-to-pour; product art appeared automatically.
- Flower + mushroom failed into green sludge, consumed both materials and paid nothing. Clearing the bottle allowed another recipe without refunding consumed materials.
- Correct warm gifts raised warmth. A wrong gift gave only 1 coin and no warmth. Neither changed the ordinary quota.
- Zero-stock material was disabled. Gathering restored flowers 0 → 2, mushrooms 0 → 2 and rainwater 0 → 3. Collected resources were unavailable again that day and returned next day.
- A finished Day 2 product carried into Day 3 and could be delivered.
- Tea use worked; a second same-day lantern purchase was disabled.
- Six-bed garden demo reached growth/harvest. Demo harvest count did not increase real flower stock on return.
- Cat click responded. End-of-run console inspection captured no errors.

| Finding | Observed reproduction | Current disposition |
| --- | --- | --- |
| Clock reset on reload | Day 3 at 2:13, coins 80, warmth 38%; refresh kept resources but time returned to 2:55 | Fixed; see session B |
| Missing workbench order | Customer expired during crafting; return revealed a different requested product | Order card and departure notice added; see B |
| Failure/empty-stock next step could be clearer | Recovery worked, but its clarity to a new player was not tested | Usability question for team; not labeled a confirmed blocking bug |

Tool interaction overhead contributed to elapsed crafting time. This does not establish timeout frequency for ordinary players.

## B. Timer/order fix regression — 06eb99b

Detailed observed steps and fix scope: [PLAYTEST_FIXES.md](../src/PLAYTEST_FIXES.md). Machine-readable results: [publication-checks.json](publication-checks.json).

| Check | Result | Actual evidence |
| --- | --- | --- |
| Reload during business | Passed in Chrome | 2:46 → 2:44; patience 78% → 74%, with no reset |
| Partial stirring | Passed in Chrome | Stir progress stayed 0.375 after refresh; heat and ingredients preserved |
| Complete restored recipe | Passed in Chrome | Continuing stir/pour made one product, coins 42 → 48 |
| Finished bottle reload | Passed in Chrome | Product art, coins 48 and workbench scene preserved |
| Customer leaves at workbench | Passed in Chrome | Herald departed; Grandma / Moonlit Rest appeared in card and notice |
| Ledger reload | Passed in Chrome | Same Day 1 summary reopened |
| Next-day deduction | Passed in Chrome | Day 2 deducted rent once, 48 → 43; another refresh retained day and balance |
| Order/control spacing | Checked in Chrome | Order card did not overlap cabinet/tea buttons |
| Runtime errors | None captured in final inspection | Not a performance or cross-device guarantee |
| Natural expiry, partial pour, funnel, legacy/malformed session, modal/garden pauses | Automated UI lifecycle coverage | Not all repeated through Chrome in this fix session |

Automated commands used for the timer/order baseline (six suites, from repository root; the current release adds the outfit suite in G):

```sh
node src/tools/verify.cjs
node src/tools/verify-garden.cjs
node src/tools/verify-bridge.cjs
node src/tools/verify-presentation.cjs
node src/tools/verify-quota.cjs
node src/tools/verify-session.cjs
python3 src/tools/verify-release.py
```

The suites test game state and mocked interfaces. A passing rebuild means source and packaged runtime match; it does not prove camera recognition, visual quality or enjoyment.

## C. Wardrobe and D. online entry

Red collar purchase charged 12 coins (71 → 59), wore it on the cat and persisted on refresh. Hat and scarf were present in the menu but were not both purchased/visually tested in that earlier session; later observations are in G. Food/feeding is not implemented.

The Pages entry redirected to `/Misery-Co./Start-Game.html`, loaded the HUD and showed the current order card at the workbench. No errors were captured during that short check. That entry session did not verify a full online playthrough or live-camera recognition; the author's separate camera report is in H.

## Audio refresh — 5 December 2026

Replaced four unidentified audio assets with two documented CC0 music-box tracks and two procedural effects. [Sources and processing](CREDITS.md). MP3 decoding checked all samples; all four had zero clipped samples. Music retains its melody and speed, with level matching, a gentle low-pass filter and 8 ms edge fades to reduce clicks.

| File | Decoded duration | Peak amplitude | RMS level | End/start sample jump |
| --- | --- | --- | --- | --- |
| BGM.MP3 | 106.667 s | 0.7205 | -23.49 dBFS | 0.00083 |
| garden.MP3 | 156.000 s | 0.4569 | -23.44 dBFS | 0.00027 |
| UI.MP3 | 0.210 s | 0.4387 | -26.14 dBFS | Not a loop |
| bottle.MP3 | 6.000 s | 0.3319 | -23.22 dBFS | 0.00643 |

The UI sound contains a 90 ms tap followed by short silence for reliable MP3 decoding. Sample-boundary measurements do not establish perceptually seamless looping. The effects can be regenerated with `python3 src/tools/make_sound_effects.py --output-dir /tmp/misery-sfx`; MP3 conversion requires FFmpeg separately. No third-party audio samples are used by that script.

Published desktop Chrome checks on 5 December (audio runtime `45aec5b`):

- The new shop track decoded as 106.667 seconds and played after interaction; orchard track decoded as 156 seconds. All four audio elements had no media errors.
- Entering Old Orchard paused the shop track and played the orchard track; returning to the workshop/cabinet reversed this.
- Turning music off paused and muted it. Music level 22% → 24% and UI sound off survived reload; music was then restored to 22%, UI sound on at its original 30%.
- The click sound completed playback. Holding Stir for 2.6 seconds changed the stirring sound from no played range to about 2.53 seconds played; releasing paused it and reset its time to zero. Its loop flag remained enabled.
- No error-level console entries were captured at final inspection. This was a focused audio-control check, not a new full-day or independent participant test.

Six existing Node suites and `verify-release.py` passed again. Embedded MP3 data matches all four source files exactly. The gameplay JavaScript, audio controls and main source HTML were compared with the previous main snapshot and are unchanged. No independent-player or live-camera result is added by this update.

## G. Wardrobe and layout — 5 December 2026

### Before the motion fix — assistant-operated desktop Chrome

| Check | Observed result |
| --- | --- |
| Hat purchase | 38 → 18 coins; hat could be worn |
| Scarf purchase | 18 → 2 coins; scarf could be worn |
| Scarf reload | Scarf remained worn and balance remained 2 coins |
| Stretch motion | Both hat and scarf stayed at the original sitting-pose position and became misaligned |
| Wardrobe at 1366×768 | All wardrobe operations were within the viewport |
| Layout at 1024×768 | No observed blocked controls or out-of-viewport buttons in wardrobe, workbench, cabinet and town; all six cabinet items were visible; zero broken visible town images |

### Current motion fix — 80abc37

Iteration 09 uses 20-frame head/neck anchors, two outfit layers that crossfade with the cat and the same pivot for Nuzzle. Existing purchase/wear/save logic, original PNG artwork, audio and camera code are unchanged.

Seven Node suites and the source/build comparison passed:

```sh
node src/tools/verify.cjs
node src/tools/verify-garden.cjs
node src/tools/verify-bridge.cjs
node src/tools/verify-presentation.cjs
node src/tools/verify-quota.cjs
node src/tools/verify-session.cjs
node src/tools/verify-cat-outfits.cjs
python3 src/tools/verify-release.py
```

`verify-cat-outfits.cjs` checks outfit behavior in mocked interfaces, including all 20 anchor frames. It does not establish browser geometry or visual appearance by itself.

### Post-fix regression — assistant-operated desktop Chrome, 80abc37

| Check | Observed result |
| --- | --- |
| Hat and scarf reactions | Each outfit was checked during Yawn, Stretch and Nuzzle. Screenshots showed no floating during Stretch: the hat followed the head and scarf followed the neck. Outfits rotated with the cat during Nuzzle |
| Layer synchronization | Both sampled cat/outfit layer pairs had matching `dataset.frame` and `style.opacity` targets. Browser-computed `transform` and `transformOrigin` matched |
| Free owned-outfit controls | On Day 4 with 5 coins, Wear scarf → Take off → Rewear kept the balance at 5 and changed the outfit class scarf → empty → scarf |
| Scene return | Scarf remained worn after Craft → Shop |
| Scarf reload | Scarf class remained and the outfit layer count was 2 |
| Hat reload | After switching to the hat and refreshing, `outfit-hat` remained with 2 layers. Wardrobe showed 5 coins, hat wearing and scarf owned |
| Current layout at 1024×768 | Every wardrobe button was inside the viewport; a full-shop screenshot showed the interface visible. The viewport was reset after inspection |
| Day transition | Day 3 naturally reached zero and opened the ledger; Start day continued to Day 4 |
| Console | Final error-level console inspection returned no entries (`[]`) |

**Focused post-fix browser regression: passed for the observations above.** Chrome sampled reactions and layer states, not every animation frame; all 20 frames have VM coverage. Reduced-motion behavior, every transition, broad responsive/device support and an independent participant's understanding remain outside this pass. The observed Day 3 transition is not a new complete three-day browser run.

## H. Project-author camera/gesture report

The project author reports that camera and gesture controls worked without issues in their check. The device, browser, exact tested build and individual actions were not specified. This is author-reported evidence, separate from assistant-operated checks and the pending independent full-day participant test. It does not certify every gesture, shutdown path or device.

## E. Participant playtest — team to conduct

The team’s [playtest feedback and screenshots](../PLAYTEST_FEEDBACK.md) are in the repository root. An independent, uncoached session covering the full checklist below is still pending.

Record actual date, tester role (an anonymous participant ID is sufficient), device/browser, runtime commit, steps, observations, assistance given, problems and next action. Do not prefill a pass or a satisfaction score.

Ask a person who did not build the game to:
1. Start without coaching; explain ordinary sales versus warm orders.
2. Make a warm product and explain why they would choose it.
3. Make a wrong recipe and recover.
4. Run out of one material and find a way to continue.
5. Finish one day and explain quota, warmth and settlement.
6. Reopen the game and verify progress.
7. If using the camera feature, separately check permission, loading, gestures and camera shutdown.

Not certified here: independent-player comprehension/enjoyment, assistant reproduction or broad-device certification of live camera, mobile/touch, every harvest/drag route, all outfit animation transitions, full performance review or a fresh post-fix three-day browser run. The author's camera report is recorded in H; the scope of the focused post-fix outfit browser pass is recorded in G.

## Historical records

<details>
<summary>Earlier dated records — retained for provenance, superseded as current status</summary>

The original sections below refer to their own dates and builds. Their old quota, packaging-drift and “pending browser” statements do not override the current evidence above.

### Earlier quota-release record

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
| `node src/tools/verify-presentation.cjs` | PASS | Historical check: English runtime scan, earlier SVG crop reference, discrete walking cells, stable collection pose and return to idle. The SVG is superseded by the Iteration 11 isolated PNGs |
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

The author reported a stray shell fragment beside the feather and collection flicker. The first CSS-only crop was rejected because the fragment remained visible. The revised intrinsic SVG crop was accepted for team preview (author: “我觉得可以”); this historical crop was later superseded by Iteration 11's complete feather PNG. This is author acceptance, not a new participant study or proof of all gameplay routes.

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


</details>
