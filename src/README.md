# Misery & Co. — English presentation source

Current update: **Iteration 11 — 6 December 2026 — town labels and material-sprite repair**, [`4a5faa9`](https://github.com/sd5913/Misery-Co./commit/4a5faa9303fa03f710c486caf37f0a962898f62c). Six town buildings, all four walking residents and the flower-field entry now reveal short action labels on hover or keyboard focus. Residents pause while hovered or keyboard-focused, making them easier to select. The mushroom and feather PNGs are isolated again from the original RGBA atlas: the mushroom no longer includes the neighboring feather fragment, and the feather retains its left edge and full quill without the adjacent shell. The earlier cropped SVG is no longer used. [Current checks](../docs/TEST_RECORDS.md#j-town-labels-and-material-sprites--6-december-2026).

Retained from Iteration 10 ([`e4e58c9`](https://github.com/sd5913/Misery-Co./commit/e4e58c9a3636867ab66df1e982a1fd19db9d4082)): On day one, the next useful workbench or ingredient-cabinet control glows after **six seconds without progress on the current order**. Moving the pointer or clicking an unrelated/wrong control does not restart the delay. Useful recipe progress restarts it; hints are off after day one and outside these two views. [Implementation](guidance.js) · [Current checks](../docs/TEST_RECORDS.md#i-first-day-progress-hints--6-december-2026).

Earlier wardrobe baseline: **Iteration 9 — 5 December 2026 — wardrobe motion fix**, [`80abc37`](https://github.com/sd5913/Misery-Co./commit/80abc37a46546cc6f20e2c557cf92977f6610644). The hat and scarf now follow the cat's animation. Purchase/wear/save rules, original PNGs, audio and camera code are unchanged. Iteration 8's [CC0 audio refresh](https://github.com/sd5913/Misery-Co./commit/45aec5b63bbd166eec8a5810678bc3042cce2a9c) and the [timer/order fixes](https://github.com/sd5913/Misery-Co./commit/06eb99b5e7f97fb2324eb2c854e7c3db704ce8cf) are retained. [Play online](https://sd5913.github.io/Misery-Co./).

This is the integrated garden prototype localized for the class presentation. See [PLAY_GUIDE_EN.md](PLAY_GUIDE_EN.md) for controls and [the shared test record](../docs/TEST_RECORDS.md) for the scope of checks.

## Run source


From this directory:

```sh
python3 -m http.server 8776 --bind 127.0.0.1
```

Open http://localhost:8776/ in desktop Chrome. Camera tracking needs permission and network access for the MediaPipe engine/model. No video upload is implemented.

## Source map

- `game.js`: state, inventory, recipes, customers and daily management.
- `ui.js`, `icons.js`, `index.html`, CSS: main interface.
- `guidance.js`: first-day, six-second workbench/cabinet guidance based on order progress.
- `orchard.js`: orchard movement and gathering; full-cell collector animation.
- `residents.js`: town residents, hover/focus selection pause and the shop cat.
- `garden-bridge.js`: shared inventory and garden messaging.
- `field/*.mjs`: garden state, gestures and camera loading.
- `audio.js`: scene music, click/stir effects and saved sound controls.
- `tools/make_sound_effects.py`: reproduce the original CC0 click/stir WAVs; see [audio credits](../docs/CREDITS.md).
- `tools/package_complete.py`: build the English standalone game and editable source ZIP.

Run the eight Node suites and source/build comparison from this directory:

```sh
node tools/verify.cjs
node tools/verify-garden.cjs
node tools/verify-bridge.cjs
node tools/verify-presentation.cjs
node tools/verify-quota.cjs
node tools/verify-session.cjs
node tools/verify-cat-outfits.cjs
node tools/verify-guidance.cjs
python3 tools/verify-release.py
```

[Machine-readable checks](../docs/publication-checks.json) separate automated results from [actual browser observations and pending team participant tests](../docs/TEST_RECORDS.md).

Earlier wardrobe baseline (`80abc37`): all seven then-current Node suites and the release comparison passed. Current hint validation is recorded separately in the [test record](../docs/TEST_RECORDS.md#i-first-day-progress-hints--6-december-2026). The pre-fix Chrome session found the hat/scarf Stretch alignment defect. Post-fix assistant-operated Chrome checks covered both outfits during Yawn, Stretch and Nuzzle, scarf wear/take-off without another charge and scene persistence, and reload persistence for both outfits; no floating was observed in the sampled views. The 1024 × 768 wardrobe controls stayed inside the viewport. This was not exhaustive browser sampling of all frames; see the [detailed observations and limits](PLAYTEST_FIXES.md). The project author separately reports camera and gesture controls working; device, browser and exact build were not specified. An independent full-day participant test remains pending.

The generated `field/garden-standalone.html` is a build artifact; edit `field/index.html`, `field/app.mjs`, `field/engine.mjs`, `field/recognition.mjs` and `field/style.css` instead. The main downloadable game is `4-LATEST-Start-Game.html` at the build output path `dist/4-LATEST-Start-Game.html` (published as root `Start-Game.html`). The current runtime keeps the existing save key and inventory. Ordinary bottles now count toward the public quota; warm products and wrong gifts do not.

Release details: [PLAYTEST_FIXES.md](PLAYTEST_FIXES.md). Remaining time, patience, scene, partial work and ledger state now persist; the order reference stays visible while crafting. `tools/package_complete.py` also writes root `Start-Game.html`. Run `node tools/verify-quota.cjs` for the corrected rules and `python3 tools/verify-release.py` to compare the published HTML with a source rebuild.
