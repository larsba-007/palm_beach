# Map Card Backs: Print, Boca Raton Digital, Palm Beach Digital

Decided by Lars on 17 Dec 2026. This file says how the back of the Map Cards looks in three versions,
why they differ, and which files hold them. Section 6 says what happens when a player points at a card.

![The three versions](card_backs/map_card_backs_three_versions.jpg)

Only the **Waterfront** and **Block** backs changed. The Lagoon ("+8 Au" with dice) and Atlantic
("+6 Au" with dice) backs are as before, and the same in all three versions.

---

## 1. Why there are three versions

The same 64 printed Map Cards are used for both games, but the Waterfront cards pay differently:

| | Boca Raton | Palm Beach |
|---|---|---|
| Flip a Waterfront card | +4 Au | 1 diamond |
| A full Waterfront column | starts a Property Auction (Lagoon side: the top one, Atlantic side: the bottom one) | starts nothing |
| Flip a Block card | +3 Au, and nine cards pay +5 Au more | the same |

The old back showed "+4 Au" and a diamond side by side, without saying which game each belongs to.
A digital game knows which game is being played, so it shows only what is true there. The printed card
must serve both games, so it names the game above each reward.

---

## 2. The three versions

### 2.1 Print (one card for both games)

**Waterfront Lagoon and Waterfront Atlantic**
- No text about columns or auctions.
- Bottom left: a white field with **BOCA** in small print and **+4 Au** under it.
- Bottom right: a white field with **PALM** in small print and the **diamond** under it.
- "+4 Au" and the diamond are the same size as in the digital versions. The diamond is small enough to leave air under the word PALM.
- The card name (WATERFRONT + LAGOON or ATLANTIC) and the three triangles at the top are unchanged.

**Block**
- **+3 Au** in the white field at the bottom (was "+3-8 Au").
- A white circle with **+5?** in the top right corner, written in the same dark green as the word
  BLOCK. The question mark says "this card may be one of the nine Block Bonus Cards". The circle was
  first red, like the +5 circle on the card fronts, but 40 red circles took over the board.

### 2.2 Boca Raton, digital

**Waterfront Lagoon**: a white field at the top with two rows, **FULL COLUMN = / TOP AUCTION**.
**+4 Au** at the bottom. No diamond.

**Waterfront Atlantic**: the same, with **FULL COLUMN = / BOTTOM AUCTION**.

**Block**: as the print version.

### 2.3 Palm Beach, digital

**Waterfront Lagoon and Waterfront Atlantic**: only the **diamond**, in a white field at the bottom
centre. No "+4 Au", no auction text (Palm Beach has no column auctions).

**Block**: as the print version.

### 2.4 What was considered and dropped

- **"NO ROLL" / "FREE" label**: dropped. Too much on a small card; the missing dice already say it.
- **A red "+5?" circle**: dropped for a white one with green text. Too loud when 40 Block cards lie face down.
- **"FULL COLUMN = AUCTION" on the printed card**: dropped. It is not true in Palm Beach.

---

## 3. Measurements

One card is 250 x 250 px in the digital sheets and **50 x 50 mm in print**, so 1 px = 0.2 mm.
In print, nothing important may be closer than **3 mm** (15 px) to the edge. All new elements are
at least 3.8 mm from the edge.

| Element | Size | Place |
|---|---|---|
| Print: BOCA and PALM fields | 18.4 x 10.4 mm each, rounded corners 2.4 mm | 4.8 mm from the left / right edge, 3.8 mm from the bottom edge |
| Print: "BOCA", "PALM" | Overpass Bold, 2.4 mm (about 7 pt), wide letter spacing | top of the field |
| "+4 Au", "+3 Au" | Overpass Regular, 5 mm (about 14 pt) | bottom of the field |
| Diamond | 6 x 4.9 mm, a cut gem with one facet line, drawn in the card's olive green on a plain white field (no stripes through it) | print: in the PALM field, with 1.2 mm of air under the word PALM. Palm Beach digital: bottom centre |
| Block: "+3 Au" field | 18 x 6.6 mm, fully rounded | centred, 4 mm from the bottom edge |
| Block: "+5?" circle | 9.6 mm across, white | 3.8 mm from the right edge, 4.2 mm from the top edge |
| Block: "+5?" | Overpass Regular (the same weight as "+3 Au"), 4.4 mm (about 12.5 pt), the dark green of the word BLOCK | centred in the circle |
| Boca digital: auction field | 41.2 x 9.6 mm (same width as the WATERFRONT field), rounded corners 2.8 mm | centred, 4.2 mm from the top edge |
| Boca digital: auction text | Overpass Bold, 3.4 mm, two rows | centred in the field |

Text on the Waterfront backs uses the card's own olive green; text on the Block back uses its own
dark green. The script reads these colours from the art.

---

## 4. Files

*This file is a copy of `docs/MAP_CARD_BACKS.md` in the Boca Raton project. Sections 1 to 3 are the same
in both projects. Sections 4 to 7 say what is true in the Palm Beach project.*

| File | What it is |
|---|---|
| `public/assets/pb_map_cards_back.webp` | **Palm Beach digital.** The sheet the game uses: 5 backs of 250 px in a row (Lagoon, Waterfront Lagoon, Block, Waterfront Atlantic, Atlantic), 1250 x 250 px. A copy of `docs/card_backs/palm_beach_digital_map_cards_back.webp` in the Boca Raton project. |
| `docs/palm_beach/card_backs/map_card_backs_three_versions.jpg` | The overview picture at the top of this file (a copy from the Boca Raton project). |
| `js/pb_assets.js` | Gives the game the address of the sheet (`PB_MAP_BACK_URL`). |
| `js/pb/layout.js` | `mapBackSprite`: which of the five backs belongs to which card (`BACK_ORDER`). |
| `js/pb/table.js` | `paintMapCard`: draws the back on a face-down card on the table. |
| `js/pb/effects.js` | `flipMapCard`: shows the same back while the card turns over. |
| `tests/pb_table_layout.test.js` | Checks the order of the five backs and that the file is there. |
| `public/assets/map_cards_back.webp` | The **old Boca Raton** sheet with four backs (1000 x 250 px). Not shown on the Palm Beach table; only the inherited Boca code uses it (see `docs/ASSETS.md`). |

**The picture is not drawn in this project.** The script `scripts/make-card-backs.cjs` in the Boca Raton
project draws all three versions. To change a text or a size: change it there, run the script there, and
copy the new `palm_beach_digital_map_cards_back.webp` here as `public/assets/pb_map_cards_back.webp`.
Then update this file in both projects.

---

## 5. What changed in the Palm Beach game (17 Dec 2026)

- The sheet still has 5 backs in the same order and the same size, so no code changed for the backs:
  only the picture was replaced.
- The Waterfront backs lost "+4 Au" and kept only the diamond, now in a white field at the bottom centre.
- The Block back says "+3 Au" with a white "+5?" circle instead of "+3-8 Au".
- The Lagoon and Atlantic backs are unchanged.
- No rule changed. The cards pay exactly as before (Waterfront 1 diamond, Block 3 Au, and the nine
  Block Bonus Cards 5 Au more); only the backs describe it better.
- No text had to change: the Palm Beach rules page, the REWARDS sheet and the tutorial already said
  "1 Diamond" for Waterfront and "3 Au" for Block.
- It is shared art, so it applies to all three editions (Web, Steam Full, Steam Demo).

---

## 6. Pointing at a face-down card (digital games)

Decided by Lars on 17 Dec 2026, together with the new backs, so that the text on the back can be read.

- The card under the mouse grows to **120 %** of its size.
- **Nothing is drawn on or around it**: no gold tint over the card, no gold border, no shadow.
- The enlarged card lies **on top of** its neighbours, of the gold frame round the row, and of the
  Auction Map Card with its Property Cards.
- Only a card the player may choose now grows (a face-down card in the row being played).

Before this, the card grew to 106 % and got a gold frame and a dark shadow.

In Palm Beach this is in `index.css`, the rule `.pb-map-card.pb-clickable:hover` (`transform: scale(1.2)`
and `z-index: 30`). `js/pb/match.js` (`chooseCard`) puts the class `pb-clickable` on the cards the player
may choose. The other things on the board are on lower layers: the Luxury Cards 1 and 2, the Property
Cards 3, the row frame `#pb-row-frame` 10. The turning card of the flip animation is on layer 100.

**Different from Boca Raton:** Palm Beach does not mark the chosen card while the dice roll. When the
player clicks, the card goes back to its normal size and the dice are shown.

The gold frame round the row that is being played (`#pb-row-frame`) is a rule marker, not a highlight of
one card. It is unchanged.

The older Boca rule in `index.css` (`.card-reveal:hover::after` / `.target-lock-border::after`, a 40 %
gold tint) is still in the file, but belongs to the inherited Boca board, which is not shown in a Palm
Beach match or in the Palm Beach tutorial.

---

## 7. Still to do

The real print file (a separate job, outside both digital projects).
