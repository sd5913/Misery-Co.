# Feature status — 5 December 2026 English release

Current source: `src/` on `main`. Current playable distribution: root `Start-Game.html`. The 5 December quota revision is rebuilt and compared byte for byte with source; see [current evidence](publication-checks.json). Historical drift notes in the test record belong to older builds.

| Feature | Implementation | Evidence / remaining work |
| --- | --- | --- |
| Shop, workbench and town navigation | Implemented | UI handlers present; browser regression pending |
| Inventory and traditional sales | Implemented | State checks pass; each ordinary bottle pays 4 coins and adds one public quota credit |
| Three raw-ingredient recipes, one of each | Implemented | Recipe and batch checks pass |
| Heat, stir, pour and finished products | Implemented | Burner fills in about 2s; drag/hold feel still needs browser testing |
| Failed recipe consumes ingredients | Implemented | Automated failure/recovery state checks pass |
| Daily quota, subsidy and fines | Implemented | Ordinary-bottle quota: 2 on days 1–4, then 3; three supplied daily. Warm and wrong gifts excluded. Subsidy +8, fine -6/-10; day-one grace; balance unplaytested |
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
| Published distribution matches `src/` | Verified for 5 December release | Root HTML equals a source rebuild; all five Node suites pass. This is not browser or participant testing |

Do not interpret a successful logic test as a completed visual, touch, camera, balance or usability test.
