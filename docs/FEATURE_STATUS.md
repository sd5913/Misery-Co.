# Feature status — 6 December 2026 — first-day progress hints (Iteration 10)

Current update: [first-day guidance](../src/guidance.js). On day one, the next useful workbench or ingredient-cabinet control glows after **six seconds without progress on the current order**. Moving the pointer or clicking an unrelated/wrong control does not restart the delay. Useful recipe progress restarts it; hints are off after day one and outside these two views.

Previous runtime baseline: [`80abc37`](https://github.com/sd5913/Misery-Co./commit/80abc37a46546cc6f20e2c557cf92977f6610644). Outfit motion is corrected; purchase/wear/save rules, PNG artwork, audio and camera code are unchanged. Audio remains [`45aec5b`](https://github.com/sd5913/Misery-Co./commit/45aec5b63bbd166eec8a5810678bc3042cce2a9c), with timer/order behavior from [`06eb99b`](https://github.com/sd5913/Misery-Co./commit/06eb99b5e7f97fb2324eb2c854e7c3db704ce8cf); editable files in [src/](../src/), playable file [Start-Game.html](../Start-Game.html), [online entry](https://sd5913.github.io/Misery-Co./). Later documentation-only commits retain this runtime identifier.

Evidence types are separate: automated state/mock tests, assistant-operated Chrome checks, author reports and independent participant playtests. The team will conduct the independent full-day participant test; no participant result is claimed. See [test record](TEST_RECORDS.md), [machine-readable checks](publication-checks.json) and [release/fix notes](../src/PLAYTEST_FIXES.md).

| Feature | Current implementation | Actual evidence and remaining work |
| --- | --- | --- |
| Shop/workbench/cabinet/town/orchard navigation | Implemented | Assistant used the connected route in the three-day pre-fix run; workbench/cabinet and saved scene also checked after the fix |
| Ordinary sales and quota | Implemented | 4 coins and one quota credit each; quota 2 on days 1–4, then 3. Automated tests include late days; Chrome run checked 2/2 and missed quotas |
| Three recipes, each ingredient ×1 | Implemented | All three made through the browser in the pre-fix run; state tests pass |
| First-day progress hints | Implemented in workbench and cabinet | Six-second delay, recipe-aware targets and wrong-click behavior have automated timing/input coverage in `verify-guidance.cjs`; this uses simulated interfaces, not participant evidence. [Current check scope](TEST_RECORDS.md#i-first-day-progress-hints--6-december-2026) |
| Heat, stir and pour | Implemented | Browser hold controls completed recipes; post-fix partial stir persisted at 37.5%. Every drag route and mobile input are not certified |
| Failed recipe and recovery | Implemented | Flower + mushroom made sludge and consumed materials; clearing allowed another craft without refund. Independent-player recovery remains to test |
| Automatic finished-bottle display / return to counter | Implemented | Browser checked automatic product art and navigation; post-fix finished art survived reload |
| Persistent day time and patience | Fixed in current runtime | Chrome refresh continued 2:46 → 2:44, patience 78% → 74%; periodic save and lifecycle regression pass |
| Mid-craft persistence | Fixed in current runtime | Chrome partial stir and finished bottle checked; partial pour, funnel, legacy saves and malformed session tested in the UI lifecycle suite |
| Current order / customer departure | Added in current runtime | Workbench/cabinet show name, product icon and ×1. Chrome observed departure and replacement order |
| Day end, ledger and next day | Fixed in current runtime | Pre-fix days 1–2 expired naturally. Post-fix Chrome ledger/reload and single rent deduction checked; post-fix natural expiry covered by UI lifecycle test, not another full timed browser run |
| Subsidy, rent and consecutive fines | Implemented | Three-day run checked subsidy +8, rent -5 and fines -6/-10; next-day balances matched. Balance/fun are not validated |
| Warm delivery / wrong gift | Implemented | Correct delivery raised warmth; wrong gift gave 1 coin and no warmth; neither counted toward ordinary quota |
| Warmth, tea, rent cover, lanterns | Implemented | Tea use and same-day lantern repeat prevention checked in Chrome. Rent cover and bonus calculations have state coverage; complete visual review pending |
| Orchard resources / sky rainwater | Implemented | Flower, mushroom, leaves and rain interactions used in Chrome; depleted flower/mushroom/rain stocks replenished. Not every harvest method was exercised |
| Collector flicker correction | Implemented | Discrete cells and stable collecting pose pass mocked animation checks; dedicated frame-by-frame browser/performance review remains pending |
| Feather fragment correction | Implemented | SVG viewport/state checks pass; author accepted earlier preview. No new exhaustive crop review claimed |
| Cat clicks | Implemented | Assistant observed a response; every pose/transition has not been independently reviewed |
| Cat wardrobe | Motion fix; focused Chrome regression passed | Collar 12, hat 20, scarf 16 coins. Post-fix hat/scarf Yawn, Stretch and Nuzzle aligned in observed screenshots; sampled layer frames/opacity targets and computed transforms/origins matched. Free scarf wear/remove/rewear kept 5 coins; scarf scene return and separate scarf/hat reloads retained the outfit and two layers. All 20 frames have VM coverage; Chrome did not sample every frame |
| Desktop interface layout | Focused Chrome checks | Before the fix, at 1366×768 all wardrobe actions fit; at 1024×768 wardrobe/workbench/cabinet/town had no observed blocked controls or out-of-viewport buttons, all six cabinet items were visible and visible town images had zero broken loads. Current build recheck at 1024×768 found all wardrobe buttons inside the viewport and the full shop visible. No broad responsive guarantee |
| Cat food / feeding | Not implemented | No food exchange or feeding action in current menu/model |
| Six-bed gesture garden / inventory bridge | Implemented | State and mocked bridge checks cover deposits, duplicates and overflow. Browser demo reached growth/harvest and did not add real stock |
| Live camera hand tracking | Implemented; author-reported check passed | The project author reports camera and gesture controls working without issues. Device, browser, exact build and individual actions were not specified. Not independently reproduced by the assistant or certified across devices |
| Music and sound controls | Implemented; audio replaced | Two documented CC0 music-box tracks and procedural click/stir effects. Four MP3s decode, with no clipped samples; packaged audio matches source. Published Chrome verified shop/orchard switching, mute, saved settings and stirring playback/stop. Broad device/listening review is not certified |
| English runtime | Implemented | Runtime text scan passes; supplied illustrated assets retained |
| Source/build match | Release verification | The Iteration 9 baseline passed seven Node suites and source/build comparison. The current update adds `verify-guidance.cjs`; its release checks are recorded in [TEST_RECORDS.md](TEST_RECORDS.md#i-first-day-progress-hints--6-december-2026) and [publication-checks.json](publication-checks.json) |
| Online entry | Available | Pages redirected to Start-Game.html, loaded HUD and current order card in Chrome; no full online-route/camera claim |
| Quota/warmth choice understood by a new player | Pending team participant test | Assistant checks cannot establish motivation, comprehension or enjoyment |
| Campaign, endings, weekly suspicion/enforcement | Not implemented | Remain concept scope; not required additions from the teacher feedback |

Old statements about ZIP-only source, a deliveries-only quota, unmatched builds, missing order cards and reload resetting the clock describe earlier versions. They are not the current status.
