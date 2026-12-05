# Misery & Co.
> A Dark & Whimsical 2D Narrative Management Game  
> **Course Project:** [SD5913 Group Project](https://canvas.polyu.edu.hk/courses/4750)  
> **Repository:** [https://github.com/sd5913/Misery-Co.](https://github.com/sd5913/Misery-Co.)

---

## 1. Play the game

### Play now — single-file build (easiest)

**[Download `Start-Game.html`](https://github.com/sd5913/Misery-Co./raw/refs/heads/main/Start-Game.html)** and open it in desktop Chrome — no installation or server needed. GitHub's file preview does not run HTML, so use **Download raw file** first.

This is the current build, generated from [`src/`](src/). It includes the day clock, customer patience, full daily economy, cat wardrobe, music, and the gesture garden. Camera access and an internet connection are only needed for the gesture garden; the core shop game works offline in the browser.

### Editable source

To inspect or modify the code, start a local server from the repository root:

```sh
python3 -m http.server 8776 --bind 127.0.0.1 --directory src
```

Open **http://localhost:8776/** in Chrome. A local server is also required if you want to open the gesture garden from the source version.

> Earlier downloads and their source packages are retained in [Git history](https://github.com/sd5913/Misery-Co./tree/a1bfee26f58ba911dbebfd08a66a9e1aeae53a00/archive). They have been removed from the current file tree so there is one presentation entry point: `Start-Game.html`.

---

## 2. Project Concept & Purpose

In a town of endless rain, misery is seen as rational, while happiness is treated as an unwelcome illusion. After receiving a letter from a deceased relative, the player inherits the long-standing family business—**Misery & Co.**, a shop renowned for selling disheartening goods such as *Personal Rainclouds*, *Sorrow Music Boxes*, and *Unbudding Pots* that help maintain the town's orderly gloom.

Yet, while sorting through stock, you accidentally discover that combining and altering different ingredients can produce unexpected, warm effects (such as transforming a *Personal Raincloud* into a *Blooming Shower*). Players must find a delicate balance between two conflicting objectives: **fulfilling the Town Hall's weekly gloomy sales quotas (Public Goals)** to avoid fines or shop closure, while **secretly using altered items to help the townsfolk and raise the town's warmth (Hidden Goals)**—ultimately shaking the town's dark rules and teaching a miserable town how to hope and find joy again.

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
   * **Customer Needs:** Listen to patrons who seemingly only want standard gloomy items, and uncover what they truly long for through their stories and dialogue.
   * **Sales & Daily Settlement:** Choose to sell standard disheartening goods to safely earn coins and meet Town Hall quotas, or take a risk by offering modified warm items to comfort residents. Conclude the day to synchronize operating status and proceed to the next business day.
2. **Crafting View (First-Person Workbench)**
   * **Recipe Book (Left):** View unlocked recipes and item modification formulas.
   * **Ingredient Tray (Bottom):** Use the left and right arrows to browse and switch between available materials.
   * **Glass Jar (Top Right):** Drag 2–3 ingredients into the glass jar and click to craft. If the recipe is correct, the target item is generated; if incorrect, it generates "Green Vomit" (a failed product), consuming the materials and requiring you to re-craft.
3. **Town View (2.5D Isometric Map)**
   * **Town Hall (Daily Quota):** A quota counts custom deliveries only. Meeting it pays a coin subsidy; missing it costs coins. The weekly inspection and suspicion rules from the original brief are design intent, not implemented.
   * **Residential Area & Town Changes:** Unlock resident stories and observe visual feedback across the town as its warmth increases—transforming from a dark, cold, and isolated environment into a lively street filled with flowers, warm lights, and rekindled human bonds.
   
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

Open **http://localhost:8776/** in Chrome. HTTPS or localhost is recommended for camera use. Camera permission and model loading are separate from the core shop game.

---

## 6. Check and reproduce the package

From the repository root:

```sh
node src/tools/verify.cjs
node src/tools/verify-garden.cjs
node src/tools/verify-bridge.cjs
node src/tools/verify-presentation.cjs
python3 src/tools/package_complete.py
```

The packager creates `dist/4-LATEST-Start-Game.html`, a play guide and editable-source ZIP. Its playable HTML corresponds to root `Start-Game.html`; the latter is the generated distribution, not the editing entry point. The downloaded team ZIP contains that same playable HTML and a short guide. Edit `src/`, rebuild, and replace the distribution when publishing a new revision.

## Current scope

Shop sales, inventory, three recipes, hold-to-heat/stir/pour crafting, orchard gathering, resident interactions, save/restore and a six-plot gesture garden are connected.

The 30 November source also runs a complete daily economy:

* **A three-minute day** with a visible clock. Opening a dialog, entering the gesture garden or hiding the tab pauses it; when it runs out the shop closes itself, the curtain falls and the day ledger appears. The next day starts only when the player presses *Start day*.
* **Customer patience** of 50 seconds, shown in the top bar as a face plus a percentage. Happy (100–60%), flat (59–30%) and angry (29–0%); a customer who waits too long walks out and the next one steps up. Delivering while the face is happy pays 2 extra coins.
* **A deliveries-only quota** of 2, growing every four days. Meeting it pays an 8-coin subsidy; missing it costs 6, or 10 after a missed day. Traditional rain bottles still sell for 4 coins but no longer count toward the quota.
* **Daily rent** of 5 coins, and **warmth** as a spendable currency that fades by 3 each morning: buy tea (10) to raise the current customer's patience by 30%, cover the rent (20), or light the lanterns (15) for a festive town and 10 extra seconds of patience the following day.
* **A cat wardrobe** in the top bar selling three outfits for coins.

This is a prototype, not a claim of a fully balanced final game. Automated tests exercise state and mocked interfaces; they do not establish visual quality, camera reliability, balance or first-time player understanding. In particular the quota-versus-warmth tension is now mechanically real but has not been playtested by anyone outside the team. See the linked status and test records.

## Iteration order

1. **Orchard Demo** — earlier gathering prototype.
2. **Residents and Cat Demo** — earlier residents and cat interactions.
3. **Visual UI Demo** — earlier icon-led UI and workbench refinements.
4. **English integrated garden demo** — the published download above. Includes English runtime UI, the feather viewport correction and stable collection animation.
5. **Daily economy update** — source only, on `main`. Adds the day clock, customer patience, quota with subsidy and fines, daily rent, spendable warmth, tea, lantern night and the cat wardrobe. Not yet in the published HTML.

Earlier iterations remain in [the pre-cleanup archive snapshot](https://github.com/sd5913/Misery-Co./tree/a1bfee26f58ba911dbebfd08a66a9e1aeae53a00/archive) and on the [demo/orchard-animation](https://github.com/sd5913/Misery-Co./tree/demo/orchard-animation) branch. Current source is in `src/`; the current playable file is `Start-Game.html`.

---

## 7. Team Collaboration

This prototype is built and maintained by the SD5913 course-project team:
- Yang Shuhan(Baqidiguadacangshu🐹)
- Luo Yadan(59Yadan)
- Yan Xiyuan(xy-art-web)
- Tang Siqi(kiki457-ai)

Deployment and documentation upkeep: @kiki457-ai.

📊 Track weekly task status, deadlines, and deliverables via the **[Team Scrum Board](https://github.com/orgs/sd5913/projects/30/views/1)**

| Stage | Timeline | Core Deliverables |
| :--- | :--- | :--- |
| **Phase 1 (Prototyping)** | Weeks 1–2 | Finalize game concept, 10-panel storyboard, system workflow diagram, and foundational scene-switching prototype (`Shop`, `Crafting`, and `Town` views). |
| **Phase 2 (Mechanics)** | Weeks 3–4 | Implement first-person workbench drag-and-drop crafting logic, recipe verification, customer dialogue system, and daily settlement loop (`Coins` / `Quotas` / `Warmth`). |
| **Phase 3 (Polishing)** | Weeks 5–6 | Conduct user playtesting, refine UI/UX interactions, integrate 2.5D Town View visual progression, sound effects, and Town Hall weekly inspection events. |
| **Phase 4 (Delivery)** | Week 7 | Final QA debugging, balance adjustments, live web build deployment, and final documentation review. |

---

## 8. Concept art, credits and AI assistance

The team directs the concept, supplied character references, visual choices, feedback and acceptance. HTML/CSS/JavaScript and visual iterations used generative AI assistance (ChatGPT/Gemini), as disclosed in the preserved original brief. The runtime uses MediaPipe for hand tracking; see [asset and dependency notes](docs/CREDITS.md). Tests run by an assistant are labeled automated and are not presented as participant testing.
