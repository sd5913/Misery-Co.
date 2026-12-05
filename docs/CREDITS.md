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

The original [project brief and AI disclosure](ORIGINAL_PROJECT_BRIEF.md) is preserved. The team supplied and directed the game concept, character references, storyboard and visual requirements. ChatGPT/Gemini image-generation and coding assistance were used during iteration; no claim of entirely manual artwork is made.

The English revision retains the baseline hand-drawn assets. `material-feather-clean.svg` embeds the original feather PNG and clips the neighboring fragment; it does not redraw the feather. The shop's English label is a code overlay.

## Dependencies

Hand tracking loads MediaPipe Tasks Vision and its hand-landmarker model over the network. The source URLs are visible in [recognition.mjs](../src/field/recognition.mjs). Upstream: [MediaPipe](https://github.com/google-ai-edge/mediapipe), Apache-2.0 project; model and distribution terms remain those of their respective upstream artifacts. No hand-tracking library/model authorship is claimed by the team.

No additional third-party art provenance or individual contribution credit is invented. The team should confirm its final asset rights and actual contributor records before final submission.
