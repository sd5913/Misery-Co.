# Feature status — English build

Sources: `src/` on `main`, updated 30 November 2026. The published `Start-Game.html` still corresponds to Iteration 04 (26 November); it has not been rebuilt since the daily-economy work. These descriptions distinguish implementation from validation.

| Feature | Implementation | Evidence / remaining work |
| --- | --- | --- |
| Shop, workbench and town navigation | Implemented | UI handlers present; browser regression pending |
| Inventory and traditional sales | Implemented | State checks pass; bottles pay coins but no longer count toward the quota |
| Three raw-ingredient recipes, one of each | Implemented | Recipe and batch checks pass |
| Heat, stir, pour and finished products | Implemented | Burner fills in about 2s; drag/hold feel still needs browser testing |
| Failed recipe consumes ingredients | Implemented | Automated failure/recovery state checks pass |
| Daily quota, subsidy and fines | Implemented | Quota counts deliveries only, 2 + one per four days; subsidy +8, fine -6/-10; balance unplaytested |
| Three-minute day clock and closing curtain | Implemented | Pauses on dialogs, garden and hidden tab; ledger requires Start day; real-device pacing untested |
| Customer patience and walk-aways | Implemented | 50s, face plus percentage in the HUD, happy deliveries pay +2; walk-aways never count as deliveries |
| Warmth as a currency | Implemented | Fades 3 per day; buys tea (10), rent cover (20) and lantern night (15); tea raises patience +30% and persists across days |
| Lantern night | Implemented | Festive town overlay and +10s patience the next day; visual quality not independently reviewed |
| Cat wardrobe | Implemented | Three CSS-drawn outfits bought with coins; outfit alignment needs a visual check |
| Resident/cat interactions and animations | Implemented | Visual/animation quality is not independently certified |
| Orchard gathering and sky rainwater | Implemented | Gathering/day reset state checks pass |
| Collector flicker correction | Revised | Discrete atlas cells and stable collecting pose tested in a mocked DOM; real-browser follow-up pending |
| Feather neighboring-art fragment | Revised | Intrinsic SVG viewport replaces ineffective CSS-only crop; author accepted revised local preview |
| Six-plot gesture garden and shared inventory | Implemented | Model/bridge tests pass, including duplicate and overflow handling |
| Live camera gestures | Implemented, device-dependent | Needs network, camera permission and real-device validation |
| Persistent progress | Implemented | Automated restore/malformed-save checks pass; new fields default safely on older saves |
| English runtime interface | Implemented | Runtime Han-character scan passes; illustrated source art retained |
| Quota–warmth choice understood by new player | Not validated | No playtest with anyone outside the team yet |
| Full enforcement of every concept rule | Not claimed | Weekly suspicion/closure mechanics in the original brief remain design intent |
| Published distribution matches `src/` | Not current | Root `Start-Game.html` predates the economy update; rebuild before publishing |

Do not interpret a successful logic test as a completed visual, touch, camera, balance or usability test.
