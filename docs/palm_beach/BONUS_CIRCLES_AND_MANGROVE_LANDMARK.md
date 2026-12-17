# Bonus circles, Block Bonus Cards and landmarks (Palm Beach and Boca Raton)

*Decided by Lars, 17 December 2026. Done in the Palm Beach digital game the same day.*
*This file is the full, current list: it can be read on its own, without the Palm Beach code.*

**To do in the Boca Raton digital game** (Gold Coast Gambits on Steam and the Web Party Edition): bring its bonus and landmark cards in line with this file. See "For Boca Raton" at the end.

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
