# Assets and dependencies

## Audio sources — replaced 5 December 2026

The background music is by **Aureolus_Omicron**, from the author's [4 Music Box Tracks](https://opengameart.org/content/4-music-box-tracks), released under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). The original page states that credit is not required; the project retains this attribution. CC0 permits copying, modification and redistribution, including the audio files in this public repository and the standalone HTML game.

| Repository file | Game use | Source |
| --- | --- | --- |
| [BGM.MP3](../src/BGM.MP3) | Shop, workbench and town background loop | Aureolus_Omicron — `musicbox1_spooky_waltz.ogg`, CC0 |
| [garden.MP3](../src/garden.MP3) | Orchard background loop | Aureolus_Omicron — `musicbox3_sad_tune.ogg`, CC0 |
| [UI.MP3](../src/UI.MP3) | Interactive-element click | Procedurally synthesized 90 ms wooden tap, CC0 |
| [bottle.MP3](../src/bottle.MP3) | Kettle-stirring loop | Procedurally synthesized 6-second liquid/small-bubble loop, CC0 |

### Music download and processing

Original attachment: [4_music_box_tracks_ogg.zip](https://opengameart.org/sites/default/files/4_music_box_tracks_ogg.zip). Downloaded archive SHA-256: `93b451f01ea4d530ee41b2239ae23f9be7d5a3b55354bb9893c736a4bd193b2f`.

| Original file | SHA-256 before processing |
| --- | --- |
| `musicbox1_spooky_waltz.ogg` | `942fa53fd72dc52cd4d9beae79854d1f111fba6e3d8891b0c95ad70a000e7070` |
| `musicbox3_sad_tune.ogg` | `4f1ca828a308aee091d900eaac55330dc1eb8890d2de5e103bfbf13d3e888fa2` |

Both tracks were converted to 128 kbps, 44.1 kHz stereo MP3, with a mild 6500 Hz low-pass filter, level matching and 8 ms fades at each end to reduce loop clicks. Melody and playback speed were unchanged. These measures do not guarantee perceptually seamless looping; no listening pass or broad device validation is claimed here.

### Generated sound effects and replacement scope

[make_sound_effects.py](../src/tools/make_sound_effects.py) synthesizes the two sound effects without third-party samples, with Codex assistance. The generated effects are released under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).

All four earlier audio files of unconfirmed provenance have been replaced in the current source and packaged game. The new package contains none of those earlier files; their previous revisions remain in Git history. The team does not claim authorship of Aureolus_Omicron's music.


## Visual assets and AI assistance

Updated **6 December 2026**. This inventory describes the artwork retained in the current source and standalone game. The team supplied the concept and reference images and directed the dark-fairytale palette, character identities and revisions. The preserved [project brief](ORIGINAL_PROJECT_BRIEF.md#6-credits-assets--ai-usage-disclosure) records ChatGPT/Gemini assistance for image generation/stylization and code. It does not identify a particular generator or model version for each exported image; the inventory below does not infer one.

### Supplied artwork and reference images

| Supplied source | Current files / use | Adaptation and evidence |
| --- | --- | --- |
| `暖手绘魔法炼金素材图集.png` — supplied during development as the alchemy visual standard | In [sprites/](../src/assets/sprites/): `bottle-empty.png`, `bottle-flowers.png`, `bottle-moon.png`, `bottle-butterfly.png`; `material-rain.png`, `material-flower.png`, `material-leaf.png`, `material-berries.png`, `material-mushroom.png`, `material-feather.png`; `prop-tray.png`, `prop-mortar.png` | Ten PNGs retain the rectangular crops verified against the supplied RGBA image on 6 December. The mushroom and feather were subsequently isolated again from the same atlas, retaining their complete silhouettes with transparent padding and removing neighbouring-asset fragments. Source SHA-256: `2982621b783ac6700890e8ba2602d1bab8d4a3cd4cf8bcd693cb8cd65d1c8a94`. |
| `魔法配方书插画.png` — supplied open recipe-book illustration | [book-open.png](../src/assets/sprites/book-open.png) | Crop rectangle `(104, 47, 1470, 969)` in left/top/right/bottom coordinates, giving 1366×922 pixels. Pixel comparison with the supplied image passed. Source SHA-256: `d85527c2ec65191c9431a8b4cb1df18da7400bdd6f4415c3487e77a8871eab2c`. |
| `华丽金饰皮革书籍插画.png` — supplied closed-book/style reference | Historical visual reference | The current runtime asset set does not contain `book-closed.png`; this reference is not listed as a current playable object. |
| [characters 1.jpg](../characters%201.jpg) and [characters 2.jpg](../characters%202.jpg) — supplied character turnaround sheets | Visual references for the girl, plague doctor, gardener, grandmother and black cat | These establish character identities, hair, clothes and the intended style. Runtime character atlases listed below are separate production assets, not claimed to be direct crops of these sheets. |

The current [feather PNG](../src/assets/sprites/material-feather.png) and [mushroom PNG](../src/assets/sprites/material-mushroom.png) use the complete, isolated artwork from that atlas. The former `material-feather-clean.svg` viewport has been retired; the runtime and standalone package now use the PNGs directly. This is an asset-isolation and crop correction, not redrawn artwork.

### Production assets and presentation

| Group | Current files | Source / production description |
| --- | --- | --- |
| Scene backgrounds | [backgrounds/](../src/assets/backgrounds/): `shop-clean.jpg`, `craft.jpg`, `town.jpg`, `orchard.jpg` | Retained project-production artwork from the team's AI-assisted visual iteration, as disclosed at project level in the original brief. A local production note records imagegen editing/outpainting of the town panel from a supplied three-panel scene reference and resampling to 1920×1080; the current `town.jpg` is byte-identical to that export. This does not establish the production method of the other backgrounds. Their individual generation records and exact model versions are not retained in the repository. |
| Character and portrait atlases | [sprites/](../src/assets/sprites/): `shop-characters.png`, `shop-portraits.png`, `residents.png` | Project-production sheets used for the girl/customer presentation and town residents, following the supplied character references. Their AI-assisted production is disclosed at project level; no separate third-party artist or per-sheet model is asserted. Frame selection, scaling, layering and motion are controlled by [residents.js](../src/residents.js), [motion.css](../src/motion.css) and [icons.css](../src/icons.css). |
| Black-cat animation | [cat-smooth.png](../src/assets/sprites/cat-smooth.png) | Retained project-production animation atlas. [residents.js](../src/residents.js) selects its frames and blends transitions. Hat/scarf alignment fixes change rendering, not the PNG artwork. The exact generator/model for the atlas is not documented. |
| Ingredient cabinet | [prop-cabinet.png](../src/assets/sprites/prop-cabinet.png) | Retained project-production prop in the same AI-assisted visual workflow. Its specific original export/generator record is not retained; it is not attributed to the supplied alchemy atlas. |
| Garden artwork | [field/assets/orchard.jpg](../src/field/assets/orchard.jpg), [field/assets/flower.png](../src/field/assets/flower.png) | These are byte-identical copies of `assets/backgrounds/orchard.jpg` and `assets/sprites/material-flower.png`, respectively. They inherit the corresponding source descriptions above rather than constituting another asset pack. |
| Interface, cat clothing and effects | [icons.js](../src/icons.js), [style.css](../src/style.css), [motion.css](../src/motion.css), [icons.css](../src/icons.css), [field/style.css](../src/field/style.css) | Inline SVG icons and CSS shapes, with coding assistance. Cat hat, scarf and collar are CSS shapes; the English shop label, rain, glow and motion effects are code-based presentation. These elements are not separate downloaded image files. |
| Storyboard and workflow | [storyboard.jpg](../storyboard.jpg), [workflow.jpg](../workflow.jpg) | Team-directed concept/presentation material. The original brief discloses AI image-generation/stylization for concept visuals and AI translation assistance for the workflow. These are design documents, not screenshots proving runtime features. |
| Game screenshots | [screenshots/](screenshots/) | Captured from the English Iteration 04 build on 26 November 2026, as stated in the [capture notes](screenshots/README.md). These are earlier runtime captures, not newly captured images of Iteration 09. |

### Attribution limits

“Supplied” identifies the reference received during development; it does not establish the image's original creator or grant a third-party licence. The project-level AI disclosure is retained, while individual generation exports and original-creator/licence records for the supplied images are not included in the repository. No blanket CC0, stock-art licence or entirely hand-drawn authorship claim is made for the visual assets. The team should retain any available original generation/source records and confirm permission for any externally sourced reference before reusing it beyond the documented project. The audio licences above apply to audio only.

## Dependencies

Hand tracking loads MediaPipe Tasks Vision and its hand-landmarker model over the network. The source URLs are visible in [recognition.mjs](../src/field/recognition.mjs). Upstream: [MediaPipe](https://github.com/google-ai-edge/mediapipe), Apache-2.0 project; model and distribution terms remain those of their respective upstream artifacts. No hand-tracking library/model authorship is claimed by the team.

Individual contribution roles are recorded in [README.md](../README.md#7-team-collaboration); the source descriptions above do not assign unrecorded per-image authorship to a teammate.
