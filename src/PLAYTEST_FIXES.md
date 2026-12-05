# Playtest fixes — 5 December 2026

Current runtime: **Iteration 9 — wardrobe motion fix**, [`80abc37`](https://github.com/sd5913/Misery-Co./commit/80abc37a46546cc6f20e2c557cf92977f6610644). [Play online](https://sd5913.github.io/Misery-Co./) · [Canonical test/version index](../docs/TEST_RECORDS.md) · [Feature status](../docs/FEATURE_STATUS.md).

## Current wardrobe fix

The hat and scarf previously stayed at their sitting-pose coordinates and floated away from the cat during Stretch. They now use head/neck anchors for all 20 frames, with two outfit layers crossfading in sync with the cat and the same pivot during nuzzle. Purchase, wear and save logic, original PNGs, audio and camera code are unchanged. Iteration 8's [audio refresh](https://github.com/sd5913/Misery-Co./commit/45aec5b63bbd166eec8a5810678bc3042cce2a9c) is retained.

### G — wardrobe and layout evidence

These assistant-operated Chrome observations were made **before the motion fix**:

- Buying the hat deducted 38 → 18 coins; buying the scarf deducted 18 → 2. The scarf remained worn after refresh, with 2 coins retained. Both outfits were misaligned during Stretch.
- At 1366 × 768, all wardrobe-dialog actions were within the viewport.
- At 1024 × 768, no obstruction or out-of-viewport buttons were observed in the wardrobe, workbench, cabinet or town. Six cabinet materials were visible; none of the town's visible images was broken.

Post-fix assistant-operated Chrome checks used runtime `80abc37`:

- Triggered Yawn, Stretch and Nuzzle with each of the hat and scarf. Screenshots showed the hat following the head and the scarf following the neck, with no floating observed during Stretch; both rotated with the cat during Nuzzle.
- Samples of both cat/outfit layer pairs matched their frame indices and opacity targets. Computed transforms and transform origins matched as well. Browser sampling was not exhaustive across all frames; all 20 frame anchors have automated VM coverage.
- On Day 4 with 5 coins, the owned scarf could be worn, taken off and worn again without a charge; the displayed outfit changed scarf → none → scarf. The scarf survived Craft → Shop and reload, with both outfit layers present. Switching to the owned hat and reloading also retained the hat and two layers. The wardrobe still showed 5 coins, the hat as worn and the scarf as owned.
- At 1024 × 768, every wardrobe button was inside the viewport and the full shop was visible. No error-level console entries were captured at final inspection.
- Day 3 reached zero naturally, opened the ledger and continued through Start day to Day 4. This was not a new complete three-day run.

All seven Node suites, including `node src/tools/verify-cat-outfits.cjs` from the repository root, and `python3 src/tools/verify-release.py` passed for this runtime. Automated behavior checks and the focused Chrome observations are separate evidence; they do not certify every animation frame, device or interaction route.

The project author separately reports camera and gesture controls working without issues. Device, browser, exact tested build and individual actions were not specified. This report is not an assistant camera check or an independent full-day participant playtest; that participant session remains pending.

## Earlier timer/order fixes — 06eb99b

The gameplay fixes below were introduced in [`06eb99b`](https://github.com/sd5913/Misery-Co./commit/06eb99b5e7f97fb2324eb2c854e7c3db704ce8cf). Their Chrome observations belong to that earlier session, rather than a new playthrough of Iteration 9.

This release follows the quota build tested from main commit `1f0c1cd9184e45859e4734572022eb1a983d31c8`. The reward design, recipes, income and quota rules are unchanged.

## Changes

- Save remaining business time and customer patience periodically and on page exit/visibility loss. Reload does not restart a day or reset the queue.
- Restore the current scene, funnel setting, partial recipe progress and finished/failed bottle appearance. Reload stops the active hand gesture; the player can continue from saved progress.
- Save the ended-day state. Reopening an ended game returns to the ledger. Close Shop now ends the day; use Start day to continue. Ledger close/Escape cannot return to the ended day's business. Settlement is charged once on the transition to the next day.
- Show the current customer's name and requested product icon/quantity at the workbench and cabinet. Show a short departure/new-order notification when patience expires.
- Keep the card away from the cabinet and tea buttons. Existing artwork is retained.

## Automated validation

`node tools/verify-session.cjs` exercises the real UI lifecycle against a minimal DOM: periodic timer saves without other actions, reload, patience, partial stir/pour, funnel, finished/failed bottles, expired-day ledger, one-time settlement, legacy saves, order updates and modal/garden pauses.

Existing suites `verify.cjs`, `verify-garden.cjs`, `verify-bridge.cjs`, `verify-presentation.cjs` and `verify-quota.cjs` pass. `python3 tools/verify-release.py` verifies that the single-file playable build matches its source rebuild.

## Actual Chrome checks

- Time 2:46 before reload continued at 2:44 afterwards; it did not return to 3:00. Customer patience continued from 78% to 74% while the page loaded.
- Partial stirring remained 0.375 (37.5%) after reload. Heating stayed complete and ingredients remained in the kettle. Continuing stirring/pouring produced one product and coins 42 -> 48.
- When Weather Herald left during crafting, the card changed to Grandma Martha / Moonlit Rest and a departure notice appeared.
- The finished flower bottle, coins 48 and current scene survived reload.
- Closing Day 1 and refreshing kept the same ledger. Starting Day 2 deducted rent once (48 -> 43), and another refresh kept Day 2 and coins 43.
- Final card/control rectangles do not overlap. Final browser console inspection returned no errors.

## Limits

Natural timer expiry/legacy migration/corrupt session handling were covered by the UI lifecycle test; a new complete three-day Chrome run was not repeated. Camera recognition, mobile layout and human-player enjoyment were not retested. The pre-fix three-day run, its findings, the later wardrobe/online checks and the pending team participant session are indexed separately in [TEST_RECORDS.md](../docs/TEST_RECORDS.md). The team will perform the participant test; no result is recorded yet.
