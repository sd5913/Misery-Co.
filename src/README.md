# Misery & Co. — English presentation source

Current runtime: **5 December 2026 — CC0 soundtrack and procedural sound effects**, [`45aec5b`](https://github.com/sd5913/Misery-Co./commit/45aec5b63bbd166eec8a5810678bc3042cce2a9c). Gameplay retains the timer/order fixes from [`06eb99b`](https://github.com/sd5913/Misery-Co./commit/06eb99b5e7f97fb2324eb2c854e7c3db704ce8cf). [Play online](https://sd5913.github.io/Misery-Co./).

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
- `orchard.js`: orchard movement and gathering; full-cell collector animation.
- `residents.js`: town residents and the shop cat.
- `garden-bridge.js`: shared inventory and garden messaging.
- `field/*.mjs`: garden state, gestures and camera loading.
- `audio.js`: scene music, click/stir effects and saved sound controls.
- `tools/make_sound_effects.py`: reproduce the original CC0 click/stir WAVs; see [audio credits](../docs/CREDITS.md).
- `tools/package_complete.py`: build the English standalone game and editable source ZIP.

Run the six Node suites from this directory:

```sh
node tools/verify.cjs
node tools/verify-garden.cjs
node tools/verify-bridge.cjs
node tools/verify-presentation.cjs
node tools/verify-quota.cjs
node tools/verify-session.cjs
python3 tools/verify-release.py
```

[Machine-readable checks](../docs/publication-checks.json) separate automated results from [actual browser observations and pending team participant tests](../docs/TEST_RECORDS.md).

The generated `field/garden-standalone.html` is a build artifact; edit `field/index.html`, `field/app.mjs`, `field/engine.mjs`, `field/recognition.mjs` and `field/style.css` instead. The main downloadable game is `4-LATEST-Start-Game.html` at the build output path `dist/4-LATEST-Start-Game.html` (published as root `Start-Game.html`). The current runtime keeps the existing save key and inventory. Ordinary bottles now count toward the public quota; warm products and wrong gifts do not.

Release details: [PLAYTEST_FIXES.md](PLAYTEST_FIXES.md). Remaining time, patience, scene, partial work and ledger state now persist; the order reference stays visible while crafting. `tools/package_complete.py` also writes root `Start-Game.html`. Run `node tools/verify-quota.cjs` for the corrected rules and `python3 tools/verify-release.py` to compare the published HTML with a source rebuild.
