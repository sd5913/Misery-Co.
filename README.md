# Misery & Co.

**[▶ Play online — desktop Chrome](https://sd5913.github.io/Misery-Co./)** · [Source code — for developers](src/)

**Current release: 6 December 2026 — town labels and material-sprite repair (Iteration 11).** [`4a5faa9`](https://github.com/sd5913/Misery-Co./commit/4a5faa9303fa03f710c486caf37f0a962898f62c)

Six town buildings, all four walking residents and the flower-field entry now reveal short action labels on hover or keyboard focus. Residents pause while hovered or keyboard-focused, making them easier to select. The mushroom and feather PNGs are isolated again from the original RGBA atlas: the mushroom no longer includes the neighboring feather fragment, and the feather retains its left edge and full quill without the adjacent shell. The earlier cropped SVG is no longer used. [Current checks](docs/TEST_RECORDS.md#j-town-labels-and-material-sprites--6-december-2026).

On day one, the next useful workbench or ingredient-cabinet control glows after **six seconds without progress on the current order**. Moving the pointer or clicking an unrelated/wrong control does not restart the delay. Useful recipe progress restarts it; hints are off after day one and outside these two views. [Implementation](src/guidance.js) · [Hint checks](docs/TEST_RECORDS.md#i-first-day-progress-hints--6-december-2026).

Earlier wardrobe baseline: [`80abc37`](https://github.com/sd5913/Misery-Co./commit/80abc37a46546cc6f20e2c557cf92977f6610644). Hat and scarf rendering now follows the cat's animation; purchase/wear/save rules and the original PNGs are retained. Audio remains the CC0 refresh from [`45aec5b`](https://github.com/sd5913/Misery-Co./commit/45aec5b63bbd166eec8a5810678bc3042cce2a9c), with timer/order behavior from [`06eb99b`](https://github.com/sd5913/Misery-Co./commit/06eb99b5e7f97fb2324eb2c854e7c3db704ce8cf). Later documentation-only commits do not create a new runtime version. [Current test record](docs/TEST_RECORDS.md) · [Feature status](docs/FEATURE_STATUS.md).

Reload preserves remaining business time, customer patience, partial crafting and the ledger. The workbench/cabinet now show the current order and notify customer departures. Cat rewards and quota rules are unchanged. [Fix details and test evidence](src/PLAYTEST_FIXES.md).
> A Dark & Whimsical 2D Narrative Management Game  
> **Course Project:** [SD5913 Group Project](https://canvas.polyu.edu.hk/courses/4750)  
> **Repository:** [https://github.com/sd5913/Misery-Co.](https://github.com/sd5913/Misery-Co.)

---

## 1. Play the game

**[Click here to play Misery & Co.](https://sd5913.github.io/Misery-Co./)**

Open this link in desktop Chrome. Share this same link with teammates and playtesters. No download or local-server command is needed for online play. Camera permission and network access are needed only if you enable gesture gardening.

If a page shows `<!doctype html>` and code, you opened the raw source file. Use the online-play link above to run the game.

<details>
<summary>Optional: download a copy for offline play</summary>

1. Open the [Start-Game.html file page](https://github.com/sd5913/Misery-Co./blob/main/Start-Game.html).
2. Use the file toolbar's **Download raw file** control to save it.
3. Open the downloaded `Start-Game.html` from your Downloads folder in desktop Chrome. The core shop game works offline; the camera engine/model still need the network.

Opening a `raw.githubusercontent.com` URL in the browser can display source text instead of running or downloading the game. The file download and the online-play link serve different purposes.

</details>

Editable source and local-server setup are for developers; see [Run editable source](#5-run-editable-source). A `localhost` address works only on the computer where the local server is running. It is not the public game link.

Earlier builds remain in [Git history](https://github.com/sd5913/Misery-Co./tree/a1bfee26f58ba911dbebfd08a66a9e1aeae53a00/archive). The current entry is `Start-Game.html`.

---

## 2. Project Concept & Purpose

In a town of endless rain, misery is seen as rational, while happiness is treated as an unwelcome illusion. After receiving a letter from a deceased relative, the player inherits the long-standing family business—**Misery & Co.**, a shop renowned for selling disheartening goods such as *Personal Rainclouds*, *Sorrow Music Boxes*, and *Unbudding Pots* that help maintain the town's orderly gloom.

Yet, while sorting through stock, you accidentally discover that combining and altering different ingredients can produce unexpected, warm effects (such as transforming a *Personal Raincloud* into a *Blooming Shower*). Players must find a delicate balance between two conflicting objectives: **fulfilling the Town Hall's daily ordinary-bottle sales quotas (Public Goals)** to earn subsidies and avoid fines, while **secretly using altered items to help the townsfolk and raise the town's warmth (Hidden Goals)**—ultimately shaking the town's dark rules and teaching a miserable town how to hope and find joy again.

Weekly inspections, suspicion and forced shop closure belong to the original narrative concept; they are not implemented in the current prototype.

### Game Storyboard
![Game Storyboard](https://github.com/sd5913/Misery-Co./blob/2d1178d971f713437737185a5fca11607c1cb59c/storyboard.jpg?raw=true)

---

## 3. Target Audience

* **Core Players:** Fans of 2D indie narrative games, shop management simulations, and story-driven interactive experiences.
* **Aesthetic Appeal:** Players drawn to dark fairy tales, hand-drawn illustrations, and minimalist gothic/whimsical art styles.
* **Experience Goals:** Casual and narrative-focused players looking for an atmospheric, short-form interactive experience that explores emotional contrast and heartwarming storytelling beneath a gloomy surface.

---

## 4. Interaction & Core Gameplay

The game utilizes mouse-based **Point-and-Click** and **Drag-and-Drop** interactions, revolving around a daily management loop (`Manage → Earn → Meet Quotas → Raise Warmth → Unlock Content`) across three main scenes:

### System Workflow
![System Workflow](https://github.com/sd5913/Misery-Co./blob/2d1178d971f713437737185a5fca11607c1cb59c/workflow.jpg?raw=true)

### Three Primary Views & Mechanics
1. **Shop View**
   * **Customer Needs:** Read a short request from one of three rotating customers. Multi-day character stories remain a concept, not an implemented campaign.
   * **Sales & Daily Settlement:** Choose to sell standard disheartening goods to safely earn coins and meet Town Hall quotas, or take a risk by offering modified warm items to comfort residents. Conclude the day to synchronize operating status and proceed to the next business day.
2. **Crafting View (First-Person Workbench)**
   * **Recipe Book (Left):** View the three available recipes and their required ingredients.
   * **Cabinet and Ingredient Tray:** Choose ingredients from the cabinet. Each listed ingredient requires one unit; move two or three ingredients onto the tray and into the kettle.
   * **Workbench:** Add ingredients, heat, stir and pour into the right-hand bottle. A correct recipe displays the product automatically. A wrong recipe consumes the ingredients and makes green sludge; gather or take more ingredients to try again.
3. **Town View (2.5D Isometric Map)**
   * **Town Hall (Daily Quota):** A quota counts ordinary rain-bottle sales only. Requested warm products raise warmth; wrong gifts do not count toward the quota. Meeting it pays a coin subsidy; missing it costs coins. The weekly inspection and suspicion rules from the original brief are design intent, not implemented.
   * **Residential Area & Town Changes:** Visit residents for brief dialogue and warmth, and spend warmth at the pavilion. Warmth-linked visual classes and a lantern overlay exist; a branching resident campaign and full narrative town transformation are not implemented.
   
### Game screenshots

Captured from the English Iteration 04 playable build on 26 November 2026.

| Shop — meet customers | Workbench — craft products |
| --- | --- |
| ![Shop and customer dialogue](docs/screenshots/shop.jpg) | ![Alchemy workbench and recipe book](docs/screenshots/workbench.jpg) |
| **Rainy town — visit residents** | **Old Orchard — gather ingredients** |
| ![Rainy town with interactive buildings and residents](docs/screenshots/town.jpg) | ![Old Orchard gathering area](docs/screenshots/orchard.jpg) |

These are actual in-game captures, not concept art. [Capture details](docs/screenshots/README.md).

### Reviewer and teammate entry points

| Need | Open |
| --- | --- |
| Controls, recipes, garden | [Player guide](src/PLAY_GUIDE_EN.md) |
| Implemented features and limitations | [Feature status](docs/FEATURE_STATUS.md) |
| Actual checks and pending playtests | [Test record](docs/TEST_RECORDS.md) |
| Development decisions and next actions | [Process](PROCESS.md) |
| Editable implementation | [Source directory](src/) · [Source map](src/README.md) |
| Team task board | [Scrum board](https://github.com/orgs/sd5913/projects/30/views/1) |
| Original concept and credits | [Original project brief](docs/ORIGINAL_PROJECT_BRIEF.md) |

---

## 5. Run editable source

Python 3 serves the source; Node.js runs the automated checks. No npm dependencies are required for these checks.

```sh
git clone https://github.com/sd5913/Misery-Co. misery-co
cd misery-co
python3 -m http.server 8776 --bind 127.0.0.1 --directory src
```

After the server starts, open `http://localhost:8776/` in Chrome on that same computer. This address is for development, not sharing. HTTPS or localhost is recommended for camera use. Camera permission and model loading are separate from the core shop game.

---

## 6. Check and reproduce the package

From the repository root:

```sh
node src/tools/verify.cjs
node src/tools/verify-garden.cjs
node src/tools/verify-bridge.cjs
node src/tools/verify-presentation.cjs
node src/tools/verify-quota.cjs
node src/tools/verify-session.cjs
node src/tools/verify-cat-outfits.cjs
node src/tools/verify-guidance.cjs
python3 src/tools/verify-release.py
```

For a deliberate rebuild after editing, run `python3 src/tools/package_complete.py`. It writes root `Start-Game.html` and identical `dist/4-LATEST-Start-Game.html`, a play guide and editable-source ZIP. `verify-release.py` compares the existing published HTML with a source rebuild; a mismatch must be reviewed before publication. Edit `src/`, then publish source and generated HTML together. [Current machine-readable checks](docs/publication-checks.json) · [Tested versions, browser observations and pending team playtest](docs/TEST_RECORDS.md) · [Fix details](src/PLAYTEST_FIXES.md).

## Current scope

Shop sales, inventory, three recipes, hold-to-heat/stir/pour crafting, orchard gathering, resident interactions, save/restore and a six-plot gesture garden are connected.

The current release adds town action labels and repairs the two material sprites. It retains first-day progress hints and the daily economy introduced on 30 November, the ordinary-bottle quota correction and the timer/order fixes:

* **A three-minute day** with a visible clock. Opening a dialog, entering the gesture garden or hiding the tab pauses it; when it runs out the shop closes itself, the curtain falls and the day ledger appears. The next day starts only when the player presses *Start day*.
* **Customer patience** with a 50-second base and a conditional lantern bonus, shown in the top bar as a face plus a percentage. Happy (100–60%), flat (59–30%) and angry (29–0%); a customer who waits too long walks out and the next one steps up. Delivering while the face is happy pays 2 extra coins.
* **An ordinary-bottle quota:** sell 2 bottles on days 1–4, then 3 per day. Three bottles restock each morning. Each sale pays 4 coins and one quota credit. Meeting the quota pays an 8-coin subsidy; missing it costs 6, or 10 after a consecutive missed day, with no fine on day one. Warm deliveries and wrong gifts do not count toward the public quota.
* **Daily rent** of 5 coins, and **warmth** as a spendable currency that fades by 3 each morning: buy tea (10) to raise the current customer's patience by 30%, cover the rent (20), or light the lanterns (15) for a festive town and 10 extra seconds of patience the following day.
* **A cat wardrobe** in the top bar selling three outfits for coins. Chrome checks found and reproduced hat/scarf misalignment during Stretch. The current fix follows 20-frame head/neck anchors, crossfades two outfit layers with the cat and shares its Nuzzle pivot. Post-fix Chrome checks covered both outfits during Yawn/Stretch/Nuzzle; free scarf wear/remove/rewear and scene return passed, and both outfits survived reload. Seven Node suites and the release comparison pass; browser observations cover sampled animation states, not every frame. Cat food/feeding is not implemented.

This is a prototype, not a claim of a fully balanced final game. Automated tests exercise state and mocked interfaces; they do not establish visual quality, camera reliability, balance or first-time player understanding. In particular the ordinary-sales versus warm-products loop still needs an independent full-day playtest and balance review. See the linked status and test records.

The project author reports that camera and gesture controls worked without issues in their check. The device, browser, exact build and individual actions were not specified. This author report is separate from assistant-operated Chrome checks and the pending independent full-day participant test. Focused desktop layout checks at 1366×768 and 1024×768 found no observed blocked controls in the inspected views. The current build was rechecked at 1024×768: all wardrobe buttons were inside the viewport and the full shop interface was visible. These observations do not certify every device or screen size.

## Iteration order

Iteration 11 adds town action labels and material-sprite repairs to the Iteration 10 baseline; the test record identifies the version and method behind each observation.

1. **Orchard Demo** — earlier gathering prototype.
2. **Residents and Cat Demo** — earlier residents and cat interactions.
3. **Visual UI Demo** — earlier icon-led UI and workbench refinements.
4. **English integrated garden demo** — earlier English runtime UI, feather viewport correction and stable collection animation.
5. **Daily economy update** — day clock, patience, subsidy/fines, rent, warmth purchases, tea, lantern night and wardrobe; included in the current download.
6. **5 December 2026 quota fix** — ordinary bottles complete the public quota, wrong gifts cannot; quota capped at daily supply. Source and standalone HTML are rebuilt and verified together.
7. **5 December 2026 playtest fixes** — reload preserves remaining day time, patience, scene and crafting presentation; ended days reopen their ledger, settlement runs once, and the workbench/cabinet show the active order and a customer-departure notice.

8. **5 December 2026 audio refresh** — replace unidentified music with two CC0 music-box loops and replace click/stir effects with procedural audio. Source and standalone HTML contain the same new files; controls, saves and gameplay are unchanged.
9. **5 December 2026 wardrobe motion fix** — anchor hats/scarves to the cat's animation frames and synchronize crossfades and Nuzzle motion. Purchase/wear/save rules, PNG artwork, audio and camera code are unchanged. Automated checks and focused post-fix Chrome regression pass; observations and limits are recorded in the test record.

10. **6 December 2026 first-day progress hints** — after six seconds without order progress, highlight the next useful workbench/cabinet control. Irrelevant clicks do not postpone the prompt; this is optional first-day guidance, with existing recipes, rewards and saves retained.

11. **CURRENT — 6 December 2026 town labels and material-sprite repair** — hover or keyboard-focus six buildings, four residents and the flower-field entry for action labels; residents pause for selection. Restore the isolated mushroom and complete feather PNGs from the original atlas. Recipes, rewards and saved progress are retained.

Earlier iterations remain in [the pre-cleanup archive snapshot](https://github.com/sd5913/Misery-Co./tree/a1bfee26f58ba911dbebfd08a66a9e1aeae53a00/archive) and on the [demo/orchard-animation](https://github.com/sd5913/Misery-Co./tree/demo/orchard-animation) branch. Current source is in `src/`; the current playable file is `Start-Game.html`.

---

## 7. Team Collaboration

The team has agreed the following primary responsibilities. Members also support one another during integration and revision.

| Team member | Main responsibility | Scope |
| --- | --- | --- |
| Yang Shuhan / [Baqidiguadacangshu](https://github.com/Baqidiguadacangshu) | Interaction design and feature integration | Core operation flow, gathering and gesture gardening; connect scenes and follow up on playtest issues and version fixes |
| Luo Yadan / [59Yadan](https://github.com/59Yadan) | Gameplay and management systems | Daily business rules, customer patience, quotas and settlement; warmth, cat rewards and game pacing |
| Yan Xiyuan / [xy-art-web](https://github.com/xy-art-web) | Worldbuilding and visual design | Game concept, character/scene style, storyboard and visual references; customer setting, short dialogue and interface presentation |
| Tang Siqi / [kiki457-ai](https://github.com/kiki457-ai) | Audio and release support | Music/sound selection and integration, volume controls; support instructions, packaging, publication and presentation preparation |

All four members share discussion, asset selection, playtest feedback and iteration decisions, and assist one another as development requires.

📊 Track weekly task status, deadlines, and deliverables via the **[Team Scrum Board](https://github.com/orgs/sd5913/projects/30/views/1)**

| Stage | Timeline | Core Deliverables |
| :--- | :--- | :--- |
| **Phase 1 (Prototyping)** | Weeks 1–2 | Finalize game concept, 10-panel storyboard, system workflow diagram, and foundational scene-switching prototype (`Shop`, `Crafting`, and `Town` views). |
| **Phase 2 (Mechanics)** | Weeks 3–4 | Implement first-person workbench drag-and-drop crafting logic, recipe verification, customer dialogue system, and daily settlement loop (`Coins` / `Quotas` / `Warmth`). |
| **Phase 3 (Polishing)** | Weeks 5–6 | Conduct user playtesting, refine UI/UX interactions, integrate 2.5D Town View visual progression, sound effects, and Town Hall weekly inspection events. |
| **Phase 4 (Delivery)** | Week 7 | Final QA debugging, balance adjustments, live web build deployment, and final documentation review. |

---

## 8. Concept art, credits and AI assistance

The [visual asset inventory](docs/CREDITS.md#visual-assets-and-ai-assistance) identifies the supplied alchemy/book artwork and character references, production backgrounds/atlases, code-drawn interface and cat clothing, and earlier game screenshots. It records verified crop/reuse relationships and distinguishes project-level AI disclosure from unavailable per-image generation or licence records.

Background music now uses **Spooky Waltz** and **Sad Tune** from Aureolus_Omicron's *4 Music Box Tracks* (CC0). Click and stirring effects are generated without third-party recordings. The earlier audio of unconfirmed provenance has been replaced. See [audio sources, licence and processing details](docs/CREDITS.md).

The team directs the concept, supplied character references, visual choices, feedback and acceptance. HTML/CSS/JavaScript and visual iterations used generative AI assistance (ChatGPT/Gemini), as disclosed in the preserved original brief. The runtime uses MediaPipe for hand tracking; see [asset and dependency notes](docs/CREDITS.md). Automated checks, assistant-operated browser sessions and author reports are labeled separately; none is presented as independent participant testing.
