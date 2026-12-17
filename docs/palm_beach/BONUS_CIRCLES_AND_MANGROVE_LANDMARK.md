# Bonus circles, Block Bonus Cards, landmarks and the landmark popup (Palm Beach and Boca Raton)

*Decided by Lars, 17 December 2026. Done in the Palm Beach digital game the same day.*
*This file is the full, current list: it can be read on its own, without the Palm Beach code.*

**To do in the Boca Raton digital game** (Gold Coast Gambits on Steam and the Web Party Edition): bring its bonus and landmark cards in line with this file (see section 7, "For Boca Raton"), and give it the new landmark popup and its settings (section 8).

![The 22 bonus and landmark cards](bonus_and_landmark_cards.jpg)

*The picture shows all 22 cards as they are in the Palm Beach digital game now. "no." is the card's number in the card sheet (explained below).*

## 1. Bonus circle colours

A circle in the upper right corner of a Map Card shows extra gold, paid when the card is flipped. The colours are the same as in the printed board game. The number in the circle is white.

| Circle | On which cards | Hex | RGB | CMYK |
|---|---|---|---|---|
| **Block +5** | the 9 Block Bonus Cards | `#96141E` | 150 / 20 / 30 | 0 / 100 / 89 / 42 |
| **Landmark +2 and +1** | the 13 landmark cards | `#DC7314` | 220 / 115 / 20 | 0 / 60 / 100 / 12 |

Before this the circles were yellow (`#FCCB06`), which is too weak behind a white number.

## 2. How many of each

| Bonus | Cards | Where |
|---|---|---|
| **+5 Au** | 9 Block Bonus Cards | 2 Block West, 5 Block, 2 Block East |
| **+2 Au** | 9 landmarks | 1 Lagoon, 2 Waterfront (Lagoon side), 5 Block (1 West, 3 Block, 1 East), 1 Atlantic |
| **+1 Au** | 4 landmarks | 4 Waterfront (Atlantic side) |
| **Total** | **22 cards** with a circle, of 64 Map Cards | |

## 3. How to find a card: the card numbers

All 64 Map Card fronts are in one picture, `public/assets/map_cards_front.webp`: 2000 × 2000 px, 8 rows of 8 cards, each card 250 × 250 px.

**Card number = row × 8 + column**, both counted from 0. So card no. 41 is row 5, column 1: its top left corner is at x = 250, y = 1250.

The columns of the sheet: 0 = Lagoon, 1 = Waterfront (Lagoon side), 2–5 = Block, 6 = Waterfront (Atlantic side), 7 = Atlantic.

The 32 Block cards are three kinds, and each kind has its own column on the table:

| Kind | Table column | Card numbers |
|---|---|---|
| Block West (8 cards) | 3 | 2, 10, 18, 26, 34, 42, 50, 58 |
| Block (18 cards) | 4–6 | 3, 4, 11, 12, 19, 20, 27, 28, 35, 36, 43, 44, 51, 52, 53, 59, 60, 61 |
| Block East (6 cards) | 7 | 5, 13, 21, 29, 37, 45 |

## 4. The 9 Block Bonus Cards (+5 Au, red circle)

Checked by Lars against the printed cards.

| # | Kind | What is on the card | Card no. | Row / column |
|---|---|---|---|---|
| 1 | Block West | Three houses with jetties | 2 | 0 / 2 |
| 2 | Block West | Two houses with T-shaped jetties | 58 | 7 / 2 |
| 3 | Block | Houses around an eight-sided crossing | 11 | 1 / 3 |
| 4 | Block | White houses with pools, one red roof | 12 | 1 / 4 |
| 5 | Block | Rows of small houses with yellow roofs | 19 | 2 / 3 |
| 6 | Block | The big building with lavender roofs | 52 | 6 / 4 |
| 7 | Block | The red-roofed clubhouse in the green | 60 | 7 / 4 |
| 8 | Block East | The tennis courts | 5 | 0 / 5 |
| 9 | Block East | White houses by a roundabout | 45 | 5 / 5 |

**These three have NO +5**, although the first print files showed a circle on them: the small harbour (no. 10), the long white building (no. 27) and the dark woodland (no. 61). In the Palm Beach picture the corner under the removed circle is redrawn by hand, because there is no art without the circle yet.

## 5. The 13 landmarks (orange circle)

Each landmark shows its name, location and text when the card is flipped.

| # | Landmark | Card type | Bonus | Location | Card no. | Row / column |
|---|---|---|---|---|---|---|
| 1 | Ocean Ridge Natural Area | Lagoon | +2 Au | Ocean Ridge, Palm Beach County | 16 | 2 / 0 |
| 2 | **Boca Raton Mangroves** *(new, 17 Dec 2026)* | Waterfront (Lagoon side) | +2 Au | Boca Raton | 41 | 5 / 1 |
| 3 | Henry Morrison Flagler Museum | Waterfront (Lagoon side) | +2 Au | Palm Beach | 49 | 6 / 1 |
| 4 | Little Red Schoolhouse | Block West | +2 Au | Palm Beach | 34 | 4 / 2 |
| 5 | Pan’s Garden | Block | +2 Au | Palm Beach | 51 | 6 / 3 |
| 6 | The Church of Bethesda-By-The Sea | Block | +2 Au | Palm Beach | 59 | 7 / 3 |
| 7 | The Society of the Four Arts | Block | +2 Au | Palm Beach | 44 | 5 / 4 |
| 8 | Gumbo Limbo Nature Center | Block East | +2 Au | Boca Raton | 21 | 2 / 5 |
| 9 | Deerfield Beach International Fishing Pier | Atlantic | +2 Au | Deerfield Beach | 15 | 1 / 7 |
| 10 | Ocean Front Beach | Waterfront (Atlantic side) | +1 Au | The Gold Coast | 6 | 0 / 6 |
| 11 | Ocean Ridge Hammock Park | Waterfront (Atlantic side) | +1 Au | Ocean Ridge | 38 | 4 / 6 |
| 12 | Gulf Stream Golf Club | Waterfront (Atlantic side) | +1 Au | Gulf Stream | 54 | 6 / 6 |
| 13 | Atlantic Dunes Park | Waterfront (Atlantic side) | +1 Au | Delray Beach | 62 | 7 / 6 |

### The landmark texts

**1. Ocean Ridge Natural Area** (+2 Au · Ocean Ridge, Palm Beach County)
This 27-acre natural area in Ocean Ridge preserves two native Florida ecosystems: maritime hammock and mangrove swamp. Accessible by boat, bicycle, or on foot, it provides habitat for wading birds, juvenile fish, and other coastal wildlife.

**2. Boca Raton Mangroves** (+2 Au · Boca Raton) *new*
Between the canal homes of north Boca Raton, squares of mangrove forest still stand along the Intracoastal Waterway. Protected by Florida law, they shelter wading birds and young fish and shield the shore from storm waves.

**3. Henry Morrison Flagler Museum** (+2 Au · Palm Beach)
Completed in 1902 as Whitehall, Henry Flagler’s Gilded Age estate in Palm Beach, this National Historic Landmark is now the Flagler Museum. It preserves and interprets Whitehall, Henry Flagler’s legacy, and America’s Gilded Age.

**4. Little Red Schoolhouse** (+2 Au · Palm Beach)
Founded in 1886 as a community project, the Little Red Schoolhouse was the first schoolhouse in southeast Florida. Today it stands in Palm Beach as an important link to the area’s earliest settlers and educational history.

**5. Pan’s Garden** (+2 Au · Palm Beach)
Established in 1994 by the Preservation Foundation of Palm Beach, Pan’s Garden is Florida’s first all-native botanical garden. It takes its name from the bronze statue of Pan of Rohallion at the entrance, designed by Frederick MacMonnies in 1890.

**6. The Church of Bethesda-By-The Sea** (+2 Au · Palm Beach)
Founded in 1889, Bethesda-by-the-Sea is one of Palm Beach’s oldest congregations. Visitors can explore its rich history, stained glass, intricate woodwork, and the peaceful Cluett Memorial Gardens & Koi Pond.

**7. The Society of the Four Arts** (+2 Au · Palm Beach)
Founded in 1936, The Society of the Four Arts is a nonprofit cultural organization dedicated to artistic and educational programming. Its Palm Beach campus includes gardens, libraries, exhibitions, concerts, lectures, and other cultural programs.

**8. Gumbo Limbo Nature Center** (+2 Au · Boca Raton)
This 20-acre coastal preserve on Boca Raton’s barrier island is surrounded by a rare remnant of coastal tropical hammock. It is known for its boardwalk through the coastal forest, butterfly garden, and 40-foot observation tower.

**9. Deerfield Beach International Fishing Pier** (+2 Au · Deerfield Beach)
The 976-foot Deerfield Beach International Fishing Pier is one of the city’s signature attractions, drawing visitors and anglers throughout the year. The pier offers fishing access, rentals, bait, tackle, and sweeping views of the Atlantic Ocean.

**10. Ocean Front Beach** (+1 Au · The Gold Coast)
Located along the Atlantic coast, this beachfront area represents the open shoreline that defines the Gold Coast. It offers direct access to the ocean and reflects the coastal setting that has shaped communities throughout Palm Beach County.

**11. Ocean Ridge Hammock Park** (+1 Au · Ocean Ridge)
Ocean Ridge Hammock Park is a small, tranquil stretch of Atlantic shoreline in Ocean Ridge. Known for its quiet setting, palms, and ocean views, it offers a peaceful place to relax and enjoy the natural beauty of the coast.

**12. Gulf Stream Golf Club** (+1 Au · Gulf Stream)
Founded in 1924, Gulf Stream Golf Club is a private, invitation-only club with a course designed by legendary golf architect Donald Ross. Its Mediterranean Revival clubhouse was designed by Addison Mizner.

**13. Atlantic Dunes Park** (+1 Au · Delray Beach)
Atlantic Dunes Park in Delray Beach is a beachfront park with a boardwalk, nature trail, pavilion, picnic tables, public restrooms, and lifeguard supervision. It offers a scenic and accessible way to enjoy the Atlantic shoreline.

### About the new landmark, Boca Raton Mangroves

- The card is the square of mangroves in the water with a small white jetty below it and the road on the right (card no. 41).
- The real place is on the west side of the Intracoastal Waterway in north Boca Raton, east of Sand Pine Park (Newcastle Street).
- "Boca Raton Mangroves" is our own name for it; no official name was found. The text says only what is generally true of mangroves there.
- It is in the digital game only so far. The printed card has no circle.

## 6. What changed on 17 December 2026

1. **Colours:** all circles from yellow to red (+5) and orange (+2, +1).
2. **New landmark:** Boca Raton Mangroves, +2 Au, on card no. 41. Landmarks went from 12 to 13.
3. **Three +5 circles moved** to match the printed cards: off no. 10, 27 and 61, on to no. 58, 11 and 12.
4. **Texts:** "yellow circle" became "circle" (red for +5, orange for +2 and +1); "12 landmarks" became "13 landmarks".
5. **Compendium:** the Block Bonus page shows the nine cards in section 4 (it had an old list of its own).

**Not done yet:** the printed card for the Mangroves, the printed rulebooks (they still say "yellow circle" and 8 landmark cards with +2), and the printed Compendium.

## 7. For Boca Raton

**Check first:** that Boca Raton's `map_cards_front.webp` has the same cards in the same places as the picture at the top of this file, and where its circles are today. Then list which cards the Boca game pays a bonus for now: the Boca digital game once used a different list of bonus cards than the printed game.

**Then make it match this file:**

1. **The card picture.** The simplest way is to take Palm Beach's `public/assets/map_cards_front.webp` as it is now, if the two sheets hold the same cards. Otherwise run the three scripts below on Boca's sheet.
2. **Bonus values:** the 9 cards in section 4 pay +5, the 13 cards in section 5 pay +2 or +1. No other card pays a bonus.
3. **Landmark stories:** add Boca Raton Mangroves (row 5, column 1, +2 Au) with the name, location and text above.
4. **Texts:** no "yellow circle"; 13 landmarks.
5. **Compendium:** the Block Bonus page shows the nine cards in section 4; the Landmarks page shows all 13.
6. **Tests:** 9 cards with +5, 9 with +2, 4 with +1, 13 landmarks.

**Where this is in the Palm Beach code** (for reference):

| What | File |
|---|---|
| Which card pays what | `PRINTED_BONUS` in `js/rules/data.js` |
| Block West / Block / Block East | `BLOCK_WEST_SPRITES`, `BLOCK_EAST_SPRITES`, `blockSideAt()` in `js/rules/data.js` |
| Landmark names and texts | `js/landmarks.js` |
| Compendium, Block Bonus page | `renderBlockBonusCompendium()` in `js/ui.js` |
| Tests | `tests/pb_setup_and_data.test.js` |

**The three picture scripts** (each changes `public/assets/map_cards_front.webp` in place and is run once, in this order, with `npx electron scripts/<name>.cjs`):

1. `scripts/add-landmark-circle.cjs`: copies the +2 circle from the Flagler Museum card (no. 49) to the Mangroves card (no. 41).
2. `scripts/recolor-bonus-circles.cjs`: finds the yellow circle on each bonus card and repaints it red or orange, keeping the white number. Its card list is the old one (before the three +5 circles moved), which is right when it runs second.
3. `scripts/move-block-bonus-circles.cjs`: adds the red +5 to no. 58, 11 and 12 and paints over it on no. 10, 27 and 61.

**Art wanted:** the three cards that lost their circle (no. 10, 27, 61; in the print files MAP_BLOCK_WEST_02, MAP_BLOCK_18, MAP_BLOCK_11) without a circle, 1024 × 1024 PNG, to replace the hand-drawn corners.

## 8. The landmark popup and its settings

*Designed by Lars, built in the Palm Beach digital game on 17 December 2026. Boca Raton is to get exactly the same popup and the same settings. This section holds everything needed, with the code, so it can be done without the Palm Beach project.*

![The popup under the card (rows 1–4)](landmark_popup_under_the_card.jpg)

*A landmark in the upper half of the board: the card has grown to 130%, the box is under it.*

![The popup over the card (rows 5–8)](landmark_popup_over_the_card.jpg)

*A landmark in the lower half: the box is over the card. Here "CLOSE AUTOMATICALLY" is ticked and the button counts down.*

### 8.1 What the player sees

1. A landmark card is flipped. **The Map Card grows to 130%** where it lies, centred on itself. At the edges of the board it is kept inside the board (a card in the last row grows upwards, a card in the first column grows to the right, and so on). It gets a white edge and a drop shadow.
2. **A white box grows out of the middle of the card.** It is under the card when the card is in the upper half of the board (rows 1–4) and over the card when it is in the lower half (rows 5–8). It is centred on the card, but kept inside the board at the left and right edges.
3. **The table behind is not dimmed.**
4. On closing, **the box goes back into the card** and the card shrinks to its place.
5. **The game goes on as soon as the box starts to close** (the closing is only something to look at).

The old popup (a tall dark panel at the right side, with a picture of the card and "+2 Au BONUS!") is gone.

### 8.2 The box

| Part | Look |
|---|---|
| Size | 1150 px wide (on the 3840 × 2160 table), as tall as its text: about 700–800 px |
| Frame | dark green, 14 px, raised: lighter on top (`#7FA36B`), `#3F5B36` in the middle, darker below (`#2C4226`), a solid lower edge (`#22331D`, 12 px) and a soft drop shadow. Corner radius 46 px |
| Inside | white, corner radius 33 px, a soft inner shadow at the top |
| Line 1 | **LANDMARK**: Overpass 900, 34 px, wide letter spacing, gold `#C99A0A` (the game's gold `#F3C80D` is too weak on white) |
| Line 2 | **the landmark's name**: Original Surfer, 76 px, green `#3F5B36` |
| Line 3 | **the location**: Overpass 800, 32 px, capitals, green `#5F7A4A`. Only the place, without the word "Location:" |
| Line 4 | **the description**: Overpass 400, 38 px, almost black `#151515`, left aligned |
| Last line | left: the tick box **CLOSE AUTOMATICALLY** (46 px box, green tick). Right: the **CLOSE** button (green, raised, white text, at least 330 px wide) |

**Not in the box:** no picture of the card and no "+2 Au BONUS!" / "+1 Au BONUS!" line. The enlarged card beside the box shows the picture and the circle.

### 8.3 Closing

- **Standard: the box stays open** until a player closes it: the CLOSE button, or a click anywhere beside the box. There is no time limit.
- **Tick box "CLOSE AUTOMATICALLY" on the box:** when ticked, the button counts down ("CLOSE (3)", "CLOSE (2)", "CLOSE (1)") and the box closes. The choice is saved and used for every later landmark and match.
- **CLOSE still closes at once** during the countdown.
- **To read one landmark anyway:**
  - untick the box before it closes: the count stops, the button says CLOSE again, the box stays;
  - hold the mouse over the box: the count stops while it is there (on a touch screen: while a finger is held on the box);
  - or switch it off in SETTINGS.
- **Ticking the box starts the count at once**, although the mouse is over the box just then. After that, the mouse over the box stops the count as described.

**The countdown follows ANIMATION SPEED** (SETTINGS > GAME PACING):

| Animation speed | The box closes after |
|---|---|
| 1. INSTANT | 1 second |
| 2. VERY FAST | 2 seconds |
| 3. SNAPPY (standard) | 3 seconds |
| 4. RELAXED | 5 seconds |

The time the box takes to grow out of the card also follows ANIMATION SPEED: `getDelay(450)`, which is 45 / 203 / 315 / 450 ms.

### 8.4 The settings panel (SETTINGS > LANDMARK INFO)

- **One switch: "CLOSE LANDMARK CARD AUTOMATICALLY"**, off as standard. It is the same setting as the tick box on the popup: changing one changes the other.
- Under it, one line of small text: "THE TIME FOLLOWS ANIMATION SPEED: 1, 2, 3 OR 5 SECONDS".
- **Removed:** the switch "Close Landmark Card Manually" and the three "Display Time" buttons (Short 0.7 sec, Medium 1.4 sec, Long 3 sec).

**Saved setting:** `settings.landmarkAutoClose` (true / false, standard false). It replaces `landmarkManualClose` and `landmarkDisplayDuration`, which are no longer used. **The name is new on purpose:** the old `landmarkManualClose` was off for everyone, which meant "closes by itself". With a new name, every player gets the new standard (the box stays open), also players who have played before.

### 8.5 The font

Original Surfer (by Astigmatic, SIL Open Font License 1.1: free to use and to ship with the game). In Palm Beach the file is `public/assets/fonts/original-surfer-regular.ttf` (56 kB). It is also on Lars's computer: `~/Library/Fonts/OriginalSurfer-Regular.ttf`, and at Google Fonts. Host it with the game, like Overpass; do not load it from Google.

In `index.css`, with the other `@font-face` rules:

```css
/* Original Surfer: the name on the landmark popup. Hosted with the game, like Overpass.
   Free to use (SIL Open Font License 1.1, by Astigmatic). Copied from Lars's computer, 17 Dec 2026. */
@font-face {
    font-family: 'Original Surfer';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url('/assets/fonts/original-surfer-regular.ttf') format('truetype');
}
```

### 8.6 The code: `js/ui.js`

This replaces the old `showLandmarkDossier` and `dismissLandmarkDossier` completely. The two functions keep their names and arguments, so the callers do not change.

```js
// The landmark popup (the story of a landmark).
// The flipped Map Card grows to 130% where it lies, and a white box with the story grows out of it:
// under the card in rows 1-4, over it in rows 5-8. On closing, the box goes back into the card.
// It stays open until a player closes it (CLOSE, or a click anywhere). The tick box "CLOSE AUTOMATICALLY"
// (the same switch is in SETTINGS) makes it close by itself: the CLOSE button then counts down, "CLOSE (3)".
// The time follows ANIMATION SPEED (getLandmarkInfoDuration in js/main.js). The count stops while the mouse
// is over the box or a finger is held on it, so there is time to read or to untick the box.
// cellData.anchorEl = the Map Card on the table (without a card, the box opens in the middle of the board).
// The look is in index.css (".lm-...").
const LANDMARK_CARD_SCALE = 1.3;
const LANDMARK_GAP = 30;            // between the enlarged card and the box
const LANDMARK_BOX_WIDTH = 1150;
const LANDMARK_TICK_MS = 100;

/** How long the box takes to grow out of the card (ms); follows ANIMATION SPEED. */
function landmarkGrowMs() {
    return (typeof window !== 'undefined' && window.getDelay) ? window.getDelay(450) : 320;
}

export function showLandmarkDossier(landmark, cellData, isBot = false, playerName = "", onComplete = null) {
    // 1. Invalidate previous instance and cancel any previous Landmark timer
    window.landmarkInstanceToken = (window.landmarkInstanceToken || 0) + 1;
    const currentToken = window.landmarkInstanceToken;

    stopLandmarkCountdown();
    document.querySelectorAll('#landmark-dossier-overlay, #landmark-click-catcher, .lm-closing').forEach(el => el.remove());

    // The card on the table: given by the caller (Palm Beach), or found by the cell's id (Boca Raton's board).
    const anchor = cellData?.anchorEl || (cellData?.id ? document.getElementById(`cell-container-${cellData.id}`) : null) || null;
    const host = document.getElementById('grid-container') || document.querySelector('.right-sidebar-zone');
    if (!host) {
        if (onComplete) onComplete();
        return;
    }
    const boardW = host.offsetWidth || 2250;
    const boardH = host.offsetHeight || 2000;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

    // A click anywhere beside the box closes it.
    const catcher = document.createElement('div');
    catcher.id = 'landmark-click-catcher';
    catcher.onclick = () => window.app.dismissLandmarkDossier();
    host.appendChild(catcher);

    const overlay = document.createElement('div');
    overlay.id = 'landmark-dossier-overlay';
    host.appendChild(overlay);

    // 2. The Map Card, enlarged where it lies (kept inside the board at the edges)
    const from = anchor
        ? { left: anchor.offsetLeft, top: anchor.offsetTop, size: anchor.offsetWidth || 250 }
        : { left: boardW / 2 - 125, top: boardH / 2 - 125, size: 250 };
    const cx = from.left + from.size / 2;
    const cy = from.top + from.size / 2;
    const bigSize = Math.round(from.size * LANDMARK_CARD_SCALE);
    const big = {
        left: clamp(cx - bigSize / 2, 0, boardW - bigSize),
        top: clamp(cy - bigSize / 2, 0, boardH - bigSize),
        size: bigSize
    };
    const growMs = landmarkGrowMs();
    let bigCard = null;
    if (anchor) {
        const spriteRow = Math.floor(cellData.spriteIndex / 8);
        const spriteCol = cellData.spriteIndex % 8;
        bigCard = document.createElement('div');
        bigCard.className = 'lm-big-card';
        bigCard.style.backgroundImage = `url('${CARD_SPRITE_URL}')`;
        bigCard.style.backgroundSize = '800% 800%';
        bigCard.style.backgroundPosition = `${(spriteCol / 7) * 100}% ${(spriteRow / 7) * 100}%`;
        bigCard.style.transitionDuration = `${growMs}ms`;
        Object.assign(bigCard.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.size}px`, height: `${from.size}px` });
        bigCard.dataset.home = JSON.stringify(from);
        overlay.appendChild(bigCard);
    }

    // 3. The box with the story: only text (the card itself shows the picture and the +2 / +1 circle)
    const autoOn = !!state.settings?.landmarkAutoClose;
    const box = document.createElement('div');
    box.id = 'landmark-dossier-card';
    box.className = 'lm-popup';
    box.style.width = `${LANDMARK_BOX_WIDTH}px`;
    box.innerHTML = `
        <div class="lm-popup-inner">
            <div class="lm-kicker">LANDMARK</div>
            ${isBot ? `<div class="lm-location">${playerName} discovered a landmark</div>` : ''}
            <div class="lm-name">${landmark.name}</div>
            <div class="lm-location">${landmark.location}</div>
            <div class="lm-text">${landmark.description}</div>
            <div class="lm-foot">
                <label class="lm-auto" id="landmark-auto-row">
                    <input type="checkbox" id="landmark-auto-check" ${autoOn ? 'checked' : ''}>
                    <span>CLOSE AUTOMATICALLY</span>
                </label>
                <button type="button" id="btn-dismiss-landmark" class="lm-close" onclick="app.dismissLandmarkDossier()">CLOSE</button>
            </div>
        </div>`;
    overlay.appendChild(box);

    // Under the card in the upper half of the board (rows 1-4), over it in the lower half (rows 5-8).
    const boxH = box.offsetHeight;
    const under = cy < boardH / 2;
    const boxLeft = clamp(cx - LANDMARK_BOX_WIDTH / 2, 0, Math.max(0, boardW - LANDMARK_BOX_WIDTH));
    const boxTop = !anchor
        ? clamp(cy - boxH / 2, 0, Math.max(0, boardH - boxH))
        : under ? big.top + big.size + LANDMARK_GAP : big.top - LANDMARK_GAP - boxH;
    box.style.left = `${boxLeft}px`;
    box.style.top = `${boxTop}px`;
    // The box grows out of the middle of the card, and goes back into it.
    box.style.transformOrigin = `${cx - boxLeft}px ${cy - boxTop}px`;
    box.style.transitionDuration = `${growMs}ms`;

    // Start the growing on the next frame (so the small start state is drawn first).
    const open = () => {
        if (window.landmarkInstanceToken !== currentToken) return;
        box.classList.add('lm-open');
        if (bigCard) {
            bigCard.classList.add('lm-open');
            Object.assign(bigCard.style, { left: `${big.left}px`, top: `${big.top}px`, width: `${big.size}px`, height: `${big.size}px` });
        }
    };
    box.getBoundingClientRect();        // (makes the browser take in the start state)
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(open); else open();

    window.landmarkOnComplete = onComplete;

    // 4. The countdown: only when "close automatically" is ticked
    const closeBtn = box.querySelector('#btn-dismiss-landmark');
    const check = box.querySelector('#landmark-auto-check');
    let paused = false;

    const startCountdown = () => {
        stopLandmarkCountdown();
        // The time to read starts when the box is fully open.
        let remaining = (window.getLandmarkInfoDuration ? window.getLandmarkInfoDuration() : 3000);
        const show = () => { if (closeBtn) closeBtn.textContent = `CLOSE (${Math.max(1, Math.ceil(remaining / 1000))})`; };
        show();
        window.landmarkAutoCloseTimer = setInterval(() => {
            if (window.landmarkInstanceToken !== currentToken) return;      // an older card: its count is over
            if (paused) return;
            remaining -= LANDMARK_TICK_MS;
            if (remaining <= 0) dismissLandmarkDossier(currentToken);
            else show();
        }, LANDMARK_TICK_MS);
    };

    if (check) {
        check.onchange = () => {
            const on = !!check.checked;
            if (window.app?.setLandmarkAutoClose) window.app.setLandmarkAutoClose(on);     // saved, and shown in SETTINGS
            else state.settings.landmarkAutoClose = on;
            // Ticking starts the count at once, although the mouse is over the box just then.
            if (on) { paused = false; startCountdown(); }
            else { stopLandmarkCountdown(); if (closeBtn) closeBtn.textContent = 'CLOSE'; }
        };
    }
    box.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') paused = true; });
    box.addEventListener('pointerleave', () => { paused = false; });
    box.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') paused = true; });
    box.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') paused = false; });
    box.addEventListener('pointercancel', () => { paused = false; });

    if (autoOn) startCountdown();
}

function stopLandmarkCountdown() {
    if (window.landmarkAutoCloseTimer) {
        clearInterval(window.landmarkAutoCloseTimer);
        window.landmarkAutoCloseTimer = null;
    }
}

export function dismissLandmarkDossier(token = null) {
    if (token !== null && token !== window.landmarkInstanceToken) {
        return;
    }
    window.landmarkInstanceToken = (window.landmarkInstanceToken || 0) + 1;

    // Cancel a running countdown
    stopLandmarkCountdown();

    const catcher = document.getElementById('landmark-click-catcher');
    if (catcher) {
        catcher.remove();
    }

    // The box goes back into the card, the card shrinks to its place. The game goes on at once
    // (onComplete below): the closing is only something to look at, and nothing in it can be clicked.
    const overlay = document.getElementById('landmark-dossier-overlay');
    if (overlay) {
        overlay.removeAttribute('id');
        overlay.classList.add('lm-closing');
        overlay.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
        const box = overlay.querySelector('.lm-popup');
        const bigCard = overlay.querySelector('.lm-big-card');
        const ms = landmarkGrowMs();
        if (box) { box.style.pointerEvents = 'none'; box.style.transitionDuration = `${ms}ms`; box.classList.remove('lm-open'); }
        if (bigCard) {
            bigCard.style.transitionDuration = `${ms}ms`;
            bigCard.classList.remove('lm-open');
            try {
                const home = JSON.parse(bigCard.dataset.home);
                Object.assign(bigCard.style, { left: `${home.left}px`, top: `${home.top}px`, width: `${home.size}px`, height: `${home.size}px` });
            } catch { /* no home: it is simply removed */ }
        }
        setTimeout(() => overlay.remove(), ms + 40);
    }

    if (window.landmarkOnComplete) {
        const cb = window.landmarkOnComplete;
        window.landmarkOnComplete = null;
        cb();
    }
}
```

### 8.7 The code: `index.css`

In Palm Beach this block stands just before the comment "Web Party Edition: party menu" (the test `tests/web_edition.test.js` wants every rule after that comment to be a Web-only rule, so do not put it at the end of the file).

```css
/* ---- The landmark popup (showLandmarkDossier in js/ui.js) -------------------------------------------
   The flipped Map Card grows a little (130%) where it lies, and a white box with the landmark's story
   grows out of it: under the card in rows 1-4, over it in rows 5-8. On closing, the box goes back into the card.
   All sizes are pixels on the 4K table. */
/* Catches a click anywhere beside the box. Much larger than the table, so it covers the whole screen
   wherever the board lies on it. */
#grid-container > #landmark-click-catcher {
    position: absolute;
    left: -4000px;
    top: -4000px;
    width: 10000px;
    height: 10000px;
    z-index: 700;
    cursor: pointer;
}
#grid-container > #landmark-dossier-overlay,
#landmark-dossier-overlay {
    position: absolute;
    left: 0;
    top: 0;
    width: 0;
    height: 0;
    z-index: 710;
    pointer-events: none;
}
.lm-big-card {
    position: absolute;
    box-sizing: border-box;
    z-index: 2;
    background-color: #ffffff;
    background-repeat: no-repeat;
    border: 1px solid #333333;
    box-shadow: 0 0 0 rgba(0, 0, 0, 0);
    transition-property: left, top, width, height, box-shadow;
    transition-timing-function: cubic-bezier(0.2, 0.9, 0.3, 1.1);
    pointer-events: none;
}
.lm-big-card.lm-open {
    box-shadow: 0 0 0 6px #ffffff, 0 26px 60px rgba(0, 0, 0, 0.6);
}
/* The box: a green frame that looks raised (lighter on top, darker below, a solid lower edge), white inside. */
.lm-popup {
    position: absolute;
    box-sizing: border-box;
    z-index: 1;
    width: 1150px;
    padding: 14px;
    border-radius: 46px;
    background: linear-gradient(180deg, #7FA36B 0%, #4E7040 18%, #3F5B36 55%, #2C4226 100%);
    box-shadow:
        inset 0 3px 0 rgba(255, 255, 255, 0.45),
        inset 0 -4px 0 rgba(0, 0, 0, 0.3),
        0 12px 0 #22331D,
        0 40px 80px rgba(0, 0, 0, 0.55);
    transform: scale(0.04);
    opacity: 0;
    transition-property: transform, opacity;
    transition-timing-function: cubic-bezier(0.2, 0.9, 0.3, 1.08);
    pointer-events: auto;
}
.lm-popup.lm-open {
    transform: scale(1);
    opacity: 1;
}
.lm-popup-inner {
    box-sizing: border-box;
    background: #ffffff;
    border-radius: 33px;
    box-shadow: inset 0 5px 10px rgba(0, 0, 0, 0.28), inset 0 -2px 0 rgba(255, 255, 255, 0.9);
    padding: 44px 52px 38px;
    font-family: 'Overpass', sans-serif;
    text-align: left;
}
.lm-kicker { font-weight: 900; font-size: 34px; letter-spacing: 0.32em; line-height: 1; color: #C99A0A; }
.lm-name { font-family: 'Original Surfer', 'Overpass', sans-serif; font-weight: 400; font-size: 76px; line-height: 1.08; color: #3F5B36; margin-top: 18px; }
.lm-location { font-weight: 800; font-size: 32px; letter-spacing: 0.14em; line-height: 1.2; text-transform: uppercase; color: #5F7A4A; margin-top: 14px; }
.lm-text { font-weight: 400; font-size: 38px; line-height: 1.35; color: #151515; margin-top: 26px; }
.lm-foot { display: flex; align-items: center; justify-content: space-between; margin-top: 38px; }
.lm-auto { display: flex; align-items: center; gap: 18px; font-weight: 800; font-size: 28px; letter-spacing: 0.06em; line-height: 1; color: #333333; cursor: pointer; user-select: none; }
.lm-auto input { width: 46px; height: 46px; accent-color: #3F5B36; cursor: pointer; flex-shrink: 0; margin: 0; }
.lm-close {
    min-width: 330px;
    padding: 24px 40px 18px;
    border: 0;
    border-radius: 999px;
    background: linear-gradient(180deg, #56784A 0%, #3F5B36 100%);
    box-shadow: inset 0 3px 0 rgba(255, 255, 255, 0.3), 0 7px 0 #24361F;
    color: #ffffff;
    font-family: 'Overpass', sans-serif;
    font-weight: 900;
    font-size: 36px;
    letter-spacing: 0.12em;
    line-height: 1;
    text-align: center;
    cursor: pointer;
}
.lm-close:hover { filter: brightness(1.12); }
.lm-close:active { transform: translateY(4px); box-shadow: inset 0 3px 0 rgba(255, 255, 255, 0.3), 0 3px 0 #24361F; }
```

### 8.8 The code: `index.html` (the settings panel)

This replaces the whole LANDMARK INFO section.

```html
      <!-- LANDMARK INFO SECTION -->
      <div class="flex flex-col items-start w-full border-t border-white/10 pt-8">
        <label class="font-overpass font-black text-[52px] text-white leading-none mb-6 uppercase tracking-widest drop-shadow-md">LANDMARK INFO</label>
        
        <!-- The landmark card stays open until a player closes it. This switch (also a tick box on the card itself) makes it close by itself. -->
        <div class="flex items-center justify-between w-full mb-6 cursor-pointer group" onclick="document.getElementById('setting-landmark-auto-close').click()">
          <span class="font-overpass font-black text-[34px] text-white/80 group-hover:text-[#F3C80D] transition-colors leading-none uppercase">Close Landmark Card Automatically</span>
          <label class="v2-switch pointer-events-none scale-[1.3] origin-right ml-auto">
            <input type="checkbox" id="setting-landmark-auto-close" onchange="app.setLandmarkAutoClose(this.checked)">
            <span class="v2-slider"></span>
          </label>
        </div>
        <span class="font-overpass font-bold text-[24px] text-white/60 uppercase tracking-wider leading-snug">The time follows Animation Speed: 1, 2, 3 or 5 seconds</span>
      </div>
```

### 8.9 The code: `js/main.js` and `js/state.js`

The countdown time (replaces the old `getLandmarkInfoDuration`, which read `landmarkDisplayDuration`):

```js
// How long the landmark card counts down when "close automatically" is ticked. Follows ANIMATION SPEED:
// 1 INSTANT 1 s, 2 VERY FAST 2 s, 3 SNAPPY 3 s, 4 RELAXED 5 s.
export function getLandmarkInfoDuration() {
    const speed = window.state?.settings?.animationSpeed || 3;
    if (speed === 1) return 1000;
    if (speed === 2) return 2000;
    if (speed === 4) return 5000;
    return 3000;
}
window.getLandmarkInfoDuration = getLandmarkInfoDuration;
```

In the `app` object (replaces `setLandmarkManualClose`, `setLandmarkDisplayDuration` and the old `updateLandmarkSettingsUI`):

```js
    setLandmarkAutoClose: (checked) => {
        state.settings.landmarkAutoClose = !!checked;
        app.updateLandmarkSettingsUI();
        saveProfile();
    },
    updateLandmarkSettingsUI: () => {
        const autoCheck = document.getElementById('setting-landmark-auto-close');
        if (autoCheck) autoCheck.checked = !!state.settings.landmarkAutoClose;
    },
```

In `js/state.js`, in three places (the standard values, `saveProfile`, and loading the profile), `landmarkManualClose` and `landmarkDisplayDuration` are replaced by one line each:

```js
// the standard values
landmarkAutoClose: false,       // the landmark card stays open until a player closes it

// saveProfile, in "settings"
landmarkAutoClose: !!state.settings.landmarkAutoClose,

// loading the profile
state.settings.landmarkAutoClose = !!data.settings.landmarkAutoClose;
```

The built-in console self-test (`runSettingsTimingSelfTests()` in `js/main.js`) follows the new popup. Test A checks `landmarkAutoClose === false` instead of the two old settings. Test E and the tests H.1–H.5 are replaced by these:

```js
        // Test E — Landmark countdown follows ANIMATION SPEED (1, 2, 3, 5 s)
        {
            const d = [1, 2, 3, 4].map(v => { state.settings.animationSpeed = v; return window.getLandmarkInfoDuration(); });
            const passed = d[0] === 1000 && d[1] === 2000 && d[2] === 3000 && d[3] === 5000;
            results.push({ test: 'Settings Test E — Landmark Countdown Scale (1000, 2000, 3000, 5000 ms)', passed, details: { d } });
        }

        // Test H — The landmark card: stays open by default; with "close automatically" it counts down and closes once
        {
            let tempZone = document.querySelector('.right-sidebar-zone');
            let createdZone = false;
            if (!tempZone) {
                tempZone = document.createElement('div');
                tempZone.className = 'right-sidebar-zone';
                document.body.appendChild(tempZone);
                createdZone = true;
            }
            const dummyLandmark = { name: "Test Landmark", bonusType: "PLUS_ONE_AU", location: "Test", description: "Test" };
            const dummyCell = { spriteIndex: 0 };
            const origSetInterval = window.setInterval;
            let tick = null;
            window.setInterval = (fn) => { tick = fn; return 99999; };
            try {
                // H.1 Default: no countdown, the button says CLOSE, one click closes and calls onComplete once
                state.settings.landmarkAutoClose = false;
                let manualDone = 0;
                showLandmarkDossier(dummyLandmark, dummyCell, false, "Tester", () => { manualDone++; });
                const noTimer = !window.landmarkAutoCloseTimer && tick === null;
                const plainButton = document.getElementById('btn-dismiss-landmark')?.textContent === 'CLOSE';
                dismissLandmarkDossier();
                dismissLandmarkDossier();
                results.push({ test: 'Settings Test H.1 — Landmark Card Stays Open By Default', passed: noTimer && plainButton && manualDone === 1, details: { noTimer, plainButton, manualDone } });

                // H.2 Automatic at SNAPPY: "CLOSE (3)", closes after 3 s of ticks, onComplete once
                state.settings.landmarkAutoClose = true;
                state.settings.animationSpeed = 3;
                let autoDone = 0;
                showLandmarkDossier(dummyLandmark, dummyCell, false, "Tester", () => { autoDone++; });
                const startText = document.getElementById('btn-dismiss-landmark')?.textContent;
                for (let i = 0; i < 29; i++) tick();
                const stillOpen = document.getElementById('landmark-dossier-overlay') !== null;
                const lastText = document.getElementById('btn-dismiss-landmark')?.textContent;
                tick();
                const closed = document.getElementById('landmark-dossier-overlay') === null && window.landmarkAutoCloseTimer === null;
                tick();     // a late tick of the old card does nothing
                const passed2 = startText === 'CLOSE (3)' && stillOpen && lastText === 'CLOSE (1)' && closed && autoDone === 1;
                results.push({ test: 'Settings Test H.2 — Landmark Countdown Closes The Card Once', passed: passed2, details: { startText, stillOpen, lastText, closed, autoDone } });

                // H.3 Unticking the box on the card stops the countdown
                // (the real switch also saves the profile; a test must not save its own trial values)
                const realSetter = app.setLandmarkAutoClose;
                app.setLandmarkAutoClose = (on) => { state.settings.landmarkAutoClose = !!on; };
                showLandmarkDossier(dummyLandmark, dummyCell, false, "Tester");
                const box = document.getElementById('landmark-auto-check');
                box.checked = false;
                box.onchange();
                app.setLandmarkAutoClose = realSetter;
                const stopped = window.landmarkAutoCloseTimer === null && document.getElementById('btn-dismiss-landmark')?.textContent === 'CLOSE' && state.settings.landmarkAutoClose === false;
                dismissLandmarkDossier();
                results.push({ test: 'Settings Test H.3 — Unticking Stops The Countdown', passed: stopped, details: { stopped } });
            } finally {
                window.setInterval = origSetInterval;
                if (createdZone && tempZone) tempZone.remove();
            }
        }
```

### 8.10 For Boca Raton: what is different there, and what to check

The code above was written to work on both boards, but it has only been run in Palm Beach. Check these points in Boca Raton:

1. **Which card grows.** The popup needs the card's element on the table. In Palm Beach the caller passes it (`cellData.anchorEl`). In Boca Raton the callers pass the cell (`window.app.showLandmarkDossier(landmark, cell, ...)` in `js/game.js`), and the code then finds the element by itself: `document.getElementById('cell-container-' + cell.id)`. So Boca's callers should not need a change. Check that it finds the card.
2. **The board must be the popup's frame of reference.** The popup, the enlarged card and the click catcher are put inside `#grid-container` and placed with `offsetLeft` / `offsetTop` of the card. This needs `#grid-container` to have `position: relative` (or absolute). Check it, and add it if it is missing.
3. **The rule `#grid-container > div { width: 250px; height: 250px; }`** would also hit the popup's own elements. The CSS above is written to win over it (`#grid-container > #landmark-dossier-overlay`, `#grid-container > #landmark-click-catcher`). Keep those selectors as they are.
4. **Under or over the card** is decided by the board's height (upper half: under; lower half: over), not by a row number, so it also works if Boca's board has another number of rows.
5. **Landmarks with another bonus than gold.** The old popup wrote "EXTRA TURN" for a landmark whose `bonusType` is not +1 or +2 Au. The new box has no bonus line. If Boca Raton has such a landmark and its card does not show the bonus, ask Lars what the box should say.
6. **When an AI player finds a landmark** (`isBot`), the box shows one extra line under LANDMARK: "(the player's name) discovered a landmark". Palm Beach has no AI players yet, so this line has never been seen on screen: look at it.
7. **The callback runs when the box starts to close**, not when it has finished closing. In Boca Raton the callback continues the turn (`js/game.js`). Check that nothing looks wrong while the box is still shrinking (about 0.3 s).
8. **Other places that know the old popup:** search for `landmark-dossier-overlay`, `landmark-click-catcher`, `btn-dismiss-landmark`, `landmarkManualClose`, `landmarkDisplayDuration`, `setLandmarkManualClose`, `setLandmarkDisplayDuration`, `landmark-duration-btn` and `right-sidebar-zone` in the whole project (the Gambit tutorial in `js/ui.js` and the clean-up in `js/game.js` use some of them). The ids `landmark-dossier-overlay`, `landmark-click-catcher` and `btn-dismiss-landmark` still exist, so most of it keeps working.
9. **Any other time limit on the popup.** Palm Beach had its own 12-second limit outside this function; it was removed. Check that nothing else in Boca Raton closes the popup after a time.
10. **Clicking a flipped landmark card again** opens the popup again in Boca Raton. Keep that: it now opens beside that card.

**Checked in Palm Beach (in the browser, development version):** landmarks in rows 1, 2, 5, 6 and 8 and at the right edge; a real mouse click on the tick box (counts down, closes, nothing left on the table) and on CLOSE; a click far from the box closes it; the mouse over the box stops the count; the switch in SETTINGS follows the tick box; 1 s at INSTANT and 3 s at SNAPPY. Lars played it and approved it.

**Not checked anywhere yet:** a touch screen, the Steam (Electron) version, and an AI player's landmark.

**Where this is in the Palm Beach code:**

| What | File |
|---|---|
| The popup | `showLandmarkDossier`, `dismissLandmarkDossier` in `js/ui.js` |
| Its look | the rules ".lm-..." and the two "#landmark-..." rules in `index.css` |
| The font | `public/assets/fonts/original-surfer-regular.ttf`, `@font-face` in `index.css` |
| Countdown time, the setting | `getLandmarkInfoDuration`, `setLandmarkAutoClose`, `updateLandmarkSettingsUI` in `js/main.js` |
| Saved setting | `landmarkAutoClose` in `js/state.js` |
| Settings panel | "LANDMARK INFO SECTION" in `index.html` |
| Palm Beach's caller | `showLandmark(card, cardEl)` in `js/pb/effects.js` |
