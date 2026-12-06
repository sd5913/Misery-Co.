# Misery & Co. — English Garden Edition

Current update: **Iteration 11 — 6 December 2026 — town labels and material-sprite repair**, [`4a5faa9`](https://github.com/sd5913/Misery-Co./commit/4a5faa9303fa03f710c486caf37f0a962898f62c). Six town buildings, all four walking residents and the flower-field entry now reveal short action labels on hover or keyboard focus. Residents pause while hovered or keyboard-focused, making them easier to select. [Current check scope](../docs/TEST_RECORDS.md#j-town-labels-and-material-sprites--6-december-2026).

Iteration 10's first-day progress hints are retained. [Guidance source](guidance.js) · [Earlier hint test scope](../docs/TEST_RECORDS.md#i-first-day-progress-hints--6-december-2026).

Earlier wardrobe baseline: **Iteration 9 — 5 December 2026 — wardrobe motion fix**, [`80abc37`](https://github.com/sd5913/Misery-Co./commit/80abc37a46546cc6f20e2c557cf92977f6610644). The hat and scarf follow the cat's animation; purchase, wear and save rules are unchanged. Iteration 8's [CC0 audio refresh](https://github.com/sd5913/Misery-Co./commit/45aec5b63bbd166eec8a5810678bc3042cce2a9c) and the [timer/order fixes](https://github.com/sd5913/Misery-Co./commit/06eb99b5e7f97fb2324eb2c854e7c3db704ce8cf) are retained. [Play online](https://sd5913.github.io/Misery-Co./) · [Current test scope](../docs/TEST_RECORDS.md).

Open `Start-Game.html` in desktop Chrome. It contains the game code, styles and artwork; the camera model/engine still need a network connection. Camera video is processed locally.

## Play one day

1. Read the customer's request at the counter. Use the flask icon to go to the workbench. The workbench/cabinet keep a compact current-order card visible; a departure notice shows when the customer changes.
2. Open the cabinet, choose ingredients and return to the workbench. Each recipe uses one of each required ingredient.
3. Select a tray ingredient and use **+**, or drag it into the kettle. Add two or three ingredients.
4. Light the burner. When warm, hold the stir control. Then hold the pour control, or drag the kettle toward the receiving bottle.
5. A finished product appears automatically after pouring. The green return control goes to the counter. Click the finished product to deliver it.
6. The rain-bottle sale control sells a traditional bottle for four coins, up to three per day.
7. Town Hall shows today's ordinary-bottle quota. Sell ordinary rain bottles for quota credit and a possible +8 subsidy; requested warm products raise warmth instead. Wrong gifts cannot satisfy the quota. Close the shop for the ledger, then start the next day.

**Day-one help:** On day one, the next useful workbench or ingredient-cabinet control glows after **six seconds without progress on the current order**. Moving the pointer or clicking an unrelated/wrong control does not restart the delay. Useful recipe progress restarts it; hints are off after day one and outside these two views.

Recipes: **Evening Bellflower + Collected Rainwater → Blooming Shower**; **Spotted Mushroom + Raven Feather → Moonlit Rest**; **Lantern Berries + Rust Maple Leaf + Collected Rainwater → Butterfly Lantern**. Incorrect combinations consume their ingredients and produce green sludge.

## Time, patience and money

A day lasts **3:00**. The clock in the top bar pauses while a dialog is open, while you are in the gesture garden and while the tab is hidden. When it reaches zero the shop closes itself: the curtain falls, the day ledger appears, and you press **Start day** to continue. You can also close early with the *Close Shop* button; the same ledger appears. Closing commits the day: the ledger cannot be dismissed to resume that day's business. Refreshing reopens it; Start day applies settlement once.

Customer patience has a **50-second base**, with a conditional **10-second lantern bonus**. The top bar shows a face and a percentage: 🙂 from 100% down to 60%, 😐 down to 30%, 😠 below that. When it reaches zero the customer leaves and the next one steps in. A customer who leaves counts as no sale and no quota credit. Delivering the item they asked for while the face is still 🙂 pays **2 extra coins**.

The ledger lists income, items sold, custom deliveries, **municipal quota**, **municipal subsidy**, **daily rent**, **quota fine** and net income. Closing costs and subsidy are applied to your purse when Start day is pressed. The quota counts **ordinary rain bottles only**: each sale pays 4 coins and adds one quota credit. Sell 2 on days 1–4, then 3 each day. Three restock every morning, so the quota stays achievable. Requested warm products raise warmth; neither warm products nor wrong gifts count toward the public quota. Meeting the quota pays **+8 coins**; missing it costs **6**, or **10** after a day you also missed (day one is free). Rent is **5 coins** every day.

## Warmth, tea and the wardrobe

Town warmth starts at 65% and fades by **3 every morning**. It rises when you deliver what a customer asked for (+2) and when you visit a resident (+1 each, once a day).

Spend it at the **Riverside Pavilion**:

* **A cup of tea — 10 warmth.** Carried in the pantry, not drunk on the spot. On the workbench the *Tea* button spends one cup and raises the current customer's patience by 30%.
* **Cover today's rent — 20 warmth.** One night of rent, waived.
* **Light the lanterns — 15 warmth.** The square glows for the day, and the next day every customer waits 10 seconds longer.

The **🐈‍⬛ button** in the top bar opens the cat's wardrobe: a red collar (12 coins), a pointed hat (20) and a green scarf (16). Buying an outfit puts it on; owned outfits can be worn or taken off at any time.

## Orchard and garden

In town, hover or use Tab to focus a building, resident or the flower-field entry to see its action. Click or press Enter to activate it. Residents pause while hovered or keyboard-focused. Select the orchard to gather ingredients. Click a resource and the girl walks toward it. Snip three flowers, pick and deposit ripe berries, or brush leaves aside to reveal mushrooms. Feathers and fallen leaves are gathered on arrival. Click the orchard sky to catch rain in a bottle. Resources replenish on the next game day.

The **✿** entry in town, orchard or cabinet opens the six-bed garden. Enable the camera and let one complete hand enter its view. Point at a bed and pause to select it; pinch and release to sow, open your palm to water, lift to accelerate growth, then pinch and lift to harvest. Relax your hand before switching beds. Each harvest adds three bellflowers to the shared cabinet. Stock above the cabinet cap is retained. Watered plants also grow while the garden page is running; there is no growth while away.

**Watch demo** shows the gestures without changing real inventory. Use the back control to save the garden and stop the camera. Game progress is browser-local; keep the same browser and file/origin to resume.

## Current save and reward behavior

Refreshing keeps the remaining business time, customer patience, scene, partial crafting and finished/failed bottle appearance. Reload stops the active hold gesture; continue from saved progress. Keep the same browser and origin: Pages, another host and a downloaded file do not share the same browser save. Older saves without session timing keep their inventory but initialize timing once when migrated.

Cat food/feeding is not implemented. The three clothing purchases are the current cat rewards. Post-fix assistant-operated Chrome checks covered hat/scarf motion, scarf wear/take-off without another charge and scene persistence, and reload persistence for both outfits; no floating was observed in the sampled views. The project author separately reports that camera and gesture controls worked without issues in their check; device, browser and exact tested build were not specified. An independent full-day participant test remains pending.

## Earlier revision notes

- English interface, customer dialogue, instructions, tooltips, accessible names, settlement and camera messages.
- The earlier feather-viewport correction was superseded in Iteration 11 by the complete, isolated feather PNG.
- Orchard animation now selects whole sprite cells explicitly; collecting holds a stable pose with a subtle breath, with no sliding atlas offsets or brightness pulse.
- Mechanics, recipe requirements and save key remain compatible with the previous integrated demo.

**30 November 2026 — historical daily economy.** Added the 3:00 day clock and closing curtain, customer patience with walk-aways, the deliveries-only quota with subsidy and fines, daily rent, warmth as spendable currency with overnight decay, the tea item, the lantern night bonus and the cat wardrobe. The old opt-in municipal task was removed: its reward is now the quota subsidy. Save data from earlier builds still loads; new counters default to zero.

Still not implemented: a narrative campaign, weekly suspicion or shop-closure rules, and any ending state.

**5 December 2026 — earlier quota correction.** Ordinary-bottle quota restored and capped at daily supply; warm and wrong gifts never count toward that quota. Root Start-Game.html is regenerated from current source. Existing inventory, coins, warmth and garden saves are retained; ordinary sales in an existing day are inferred from the remaining daily bottles.


**5 December 2026 — earlier timer/order release.** Saved day time/patience, partial work and ledger state; persistent current-order card and customer-change notice. Quota, recipes, income and cat reward rules are unchanged.

**Iteration 8 — 5 December 2026 — earlier audio refresh.** Replaced unidentified audio with two documented CC0 music-box tracks and procedural click/stir effects.

**Iteration 9 — 5 December 2026 — earlier wardrobe motion fix.** Corrected hat/scarf placement as the cat stretches and nuzzles. Existing purchases, save data, artwork, sound and camera code are retained. Focused post-fix Chrome checks passed for the observed motion, wardrobe controls and persistence; this was not exhaustive frame or device testing. See [release details](PLAYTEST_FIXES.md) and the [shared test record](../docs/TEST_RECORDS.md).

**Iteration 11 — 6 December 2026 — town labels and material-sprite repair.** The mushroom and feather PNGs are isolated again from the original RGBA atlas: the mushroom no longer includes the neighboring feather fragment, and the feather retains its left edge and full quill without the adjacent shell. The earlier cropped SVG is no longer used. The six building actions, resident visits and flower-field entry keep their existing rules; the new labels explain these interactions without persistent extra text.
