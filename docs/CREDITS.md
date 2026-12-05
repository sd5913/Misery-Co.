# Assets and dependencies

## Audio sources — checked 5 December 2026

The team reports that the music was obtained from **Jianying (剪映)** and selected as commercially usable material. This records the team's source statement; track titles, creators, material IDs and item-specific licence evidence have not yet been identified.

| Repository file | Actual game use | Source information currently available | Still to identify |
| --- | --- | --- | --- |
| [BGM.MP3](../src/BGM.MP3) | Looping background music outside the orchard | Jianying, according to the team's music-source statement | Exact track, creator, material link/ID and permission for this use |
| [garden.MP3](../src/garden.MP3) | Looping orchard background music | Jianying, according to the team's music-source statement; per-file catalogue match pending | Exact track, creator, material link/ID and permission for this use |
| [UI.MP3](../src/UI.MP3) | Click sound for interactive elements | Sound-effect provenance not separately confirmed | Original effect, creator, platform and permission |
| [bottle.MP3](../src/bottle.MP3) | Loop during kettle stirring | Sound-effect provenance not separately confirmed | Original effect, creator, platform and permission |

File roles were checked against [audio.js](../src/audio.js). All four MP3 ID3 headers contain an encoder tag but no track-title or artist field. A public search using the older repository audio filename did not identify a reliable matching catalogue item. No unrelated search result is used as an attribution.

### Scope of the source check

The [official Jianying materials agreement](https://sf1-cdn-tos.douyinstatic.com/obj/ies-hotsoon-draft/vco/f72e9cd9-cc19-4db7-ba74-0794833ce854.html) distinguishes permitted uses and includes restrictions for some materials, standalone distribution and extractable assets. A commercial-use label alone is therefore not treated here as evidence of permission to embed these particular audio files in a public web game and source repository. That item-specific scope remains to be confirmed.

The teammate who selected/exported the audio should recover the material page or original project record, note the title/creator/material ID, and retain the applicable permission evidence. If this use is not covered, the team can obtain appropriate permission or choose replacement audio with suitable terms; no replacement is made by this documentation update.

The project does not claim authorship of third-party music or sound effects. No blanket redistribution licence is granted for the bundled audio by this document.


## Visual assets and AI assistance

The original [project brief and AI disclosure](ORIGINAL_PROJECT_BRIEF.md) is preserved. The team supplied and directed the game concept, character references, storyboard and visual requirements. ChatGPT/Gemini image-generation and coding assistance were used during iteration; no claim of entirely manual artwork is made.

The English revision retains the baseline hand-drawn assets. `material-feather-clean.svg` embeds the original feather PNG and clips the neighboring fragment; it does not redraw the feather. The shop's English label is a code overlay.

## Dependencies

Hand tracking loads MediaPipe Tasks Vision and its hand-landmarker model over the network. The source URLs are visible in [recognition.mjs](../src/field/recognition.mjs). Upstream: [MediaPipe](https://github.com/google-ai-edge/mediapipe), Apache-2.0 project; model and distribution terms remain those of their respective upstream artifacts. No hand-tracking library/model authorship is claimed by the team.

No additional third-party art provenance or individual contribution credit is invented. The team should confirm its final asset rights and actual contributor records before final submission.
