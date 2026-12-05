# Playtest fixes — 5 December 2026

These gameplay fixes were introduced in [`06eb99b`](https://github.com/sd5913/Misery-Co./commit/06eb99b5e7f97fb2324eb2c854e7c3db704ce8cf). The current audio/build refresh is [`45aec5b`](https://github.com/sd5913/Misery-Co./commit/45aec5b63bbd166eec8a5810678bc3042cce2a9c); gameplay code and sound controls are unchanged. [Play online](https://sd5913.github.io/Misery-Co./) · [Canonical test/version index](../docs/TEST_RECORDS.md) · [Feature status](../docs/FEATURE_STATUS.md). The observations below belong to the timer/order fix session; they are not a new playthrough of the audio refresh.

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
