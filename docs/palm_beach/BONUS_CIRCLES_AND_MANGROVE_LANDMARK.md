# Bonus circle colours and the new +2 landmark (for Palm Beach and Boca Raton)

*Decided by Lars, 17 December 2026. Done in the Palm Beach digital game the same day. **To do in the Boca Raton digital game** (Gold Coast Gambits and the Web Party Edition): the same two changes. This file is the instruction for that work.*

## 1. Bonus circle colours

The circles in the upper right corner of the Map Cards have the same colours as the printed board game. The number in the circle stays white.

| Circle | On which cards | Hex | RGB | CMYK |
|---|---|---|---|---|
| **Landmark +1 / +2** | the landmark cards | `#DC7314` | 220 / 115 / 20 | 0 / 60 / 100 / 12 |
| **Block +5** | the 9 Block Bonus Cards | `#96141E` | 150 / 20 / 30 | 0 / 100 / 89 / 42 |

Before this the circles were yellow (`#FCCB06`), which is too weak behind a white number.

## 2. New landmark: Boca Raton Mangroves (+2 Au)

One more Map Card is a landmark with a +2 circle (orange, as above).

| | |
|---|---|
| **Card** | Waterfront, Lagoon side: the square of mangroves in the water with a small white dock below it |
| **Picture** | no. 41 in `public/assets/map_cards_front.webp` (row 5, column 1, counted from 0; each card is 250 × 250 px) |
| **Bonus** | +2 Au, paid when the card is flipped |
| **Name** | Boca Raton Mangroves |
| **Location** | Boca Raton |
| **Text** | Between the canal homes of north Boca Raton, squares of mangrove forest still stand along the Intracoastal Waterway. Protected by Florida law, they shelter wading birds and young fish and shield the shore from storm waves. |

The place is on the west side of the Intracoastal Waterway in north Boca Raton, east of Sand Pine Park (Newcastle Street). "Boca Raton Mangroves" is our own name for it; no official name was found.

**New counts:** 13 landmarks: 9 with +2 Au (1 Lagoon, 2 Waterfront on the Lagoon side, 5 Block, 1 Atlantic) and 4 with +1 Au (Waterfront on the Atlantic side). The 9 Block Bonus Cards (+5) are unchanged.

**Not done yet:** the printed card and the printed rulebooks (they still say 8 landmark cards with +2), and the Compendium.

## How it was done in Palm Beach (same steps for Boca Raton)

1. **Circle on the mangrove card:** `scripts/add-landmark-circle.cjs` copies the +2 circle from the Flagler Museum card (picture no. 49) to the same corner of picture no. 41.
2. **Colours:** `scripts/recolor-bonus-circles.cjs` finds the yellow circle on each of the 22 bonus cards and repaints it (9 red, 13 orange), keeping the white number.
   Both scripts change `public/assets/map_cards_front.webp` in place and are run once: `npx electron scripts/<name>.cjs`. Run step 1 before step 2.
3. **Bonus value:** picture no. 41 gets +2 (in Palm Beach: `PRINTED_BONUS` in `js/rules/data.js`).
4. **Landmark story:** a new entry in `js/landmarks.js` with `row: 5, col: 1`, `bonusType: "PLUS_TWO_AU"`, and the name, location and text above.
5. **Texts:** "yellow circle" is no longer right. Palm Beach now says "a circle" (red for +5, orange for +2 and +1), and "13 landmarks" instead of 12.
6. **Tests:** the counts of +2 cards (9) and landmarks (13).

**Check in Boca Raton before starting:** that its `map_cards_front.webp` has the same card in the same position and yellow circles in the same places, and which cards its digital game counts as bonus cards (the Boca digital game once used a different list than the printed game: see `PLAN.md`, "Art").
