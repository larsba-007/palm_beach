# The auction on screen (Palm Beach, and to do in Boca Raton)

*Designed by Lars, 10 and 15 December 2026. Done in the Palm Beach digital game.*
*This file can be read on its own, without the Palm Beach code. Written 17 December 2026.*

**To do in the Boca Raton digital game** (Gold Coast Gambits on Steam and the Web Party Edition): show its
Property Auctions the same way. Section 7, "For Boca Raton", says what is different there and what Lars
must decide. This file is about **how an auction looks and is clicked**. It changes no auction rule.

![The auction in Palm Beach](auction_view.jpg)

*The picture: a Luxury Auction in round 2 of a 2-player match. Player 2 holds the highest bid (3 Au).
It is Player 1's turn, so Player 1's buttons are lit.*

---

## 1. The idea

- **The board stays visible.** The auction takes the left side of the table, where the player panels
  are. Nothing covers the board, and there is no dark layer over the screen.
- **Every player has their own buttons**, under their own character card. Only the bidder whose turn it
  is has lit buttons. Nobody has to work out "who is the big card in the middle now?".
- **The card that is auctioned is shown large**, with the highest bid in big gold numbers on it.
- **Very little text.** One line says who holds the highest bid. Everything else is shown, not written.

---

## 2. What is on screen, from top to bottom

While an auction is open, the left side shows only this. The players' Diamonds, re-rolls and won cards
are taken away until the auction is over.

**For every player, in one column per player:**

| Part | What it shows |
|---|---|
| Name plate | The player's name. **Yellow** for the bidder whose turn it is. A star in front of the start player's name. |
| Character card | The player's character. A **gold outline** (6 px) round the card of the player who holds the highest bid. **Grey and dark** when the player has passed. The card still grows when the mouse is on it. |
| PRESTIGE | The player's Prestige Points, on the same dark blue plate as outside the auction. |
| Gold | The player's gold in gold-coloured numbers, for example "41 Au", with the small HIDE / SHOW button beside it. A player who has pressed HIDE shows "? Au". |
| Four buttons | **+1 Au**, **+3 Au**, **+5 Au** and **PASS**, one under the other. See section 3. |

**Under the columns, across the whole left side:**

| Part | What it shows |
|---|---|
| One line of text | "HIGHEST BID · PLAYER 2" (the name of the player who holds it). Before the first bid: "NO BID YET · THE LOWEST BID IS 1 Au". |
| The auctioned card | The card front, large, with a gold frame and a gold glow. |
| The highest bid | In the middle of the card: "3 Au" in large gold numbers with a dark outline. Not shown before the first bid. |

The line at the top of the table (round and phase) says "ROUND 2 OF 8 · LUXURY AUCTION" during the auction.

---

## 3. The buttons

- **+1 Au, +3 Au, +5 Au** raise the highest bid by that much. If the highest bid is 7 Au, the buttons
  bid 8, 10 and 12 Au. Before the first bid they bid 1, 3 and 5 Au. The labels are the same for the
  first bid and for a raise.
- **PASS**: the player is out of this auction.
- **The bidder whose turn it is:** the three bid buttons are yellow with dark text and a soft gold glow.
  PASS is white with a white frame. A click answers at once: there is no second "confirm" step.
- **A raise the bidder cannot afford** is dark and crossed out. You can never bid more gold than you have.
- **Everyone else:** all four buttons are dark and cannot be clicked. They are still shown, so each
  column looks the same and nothing jumps when the turn moves on.
- **A player who has passed:** the four buttons are replaced by the word **OUT**.

---

## 4. What happens, in order

1. *(Palm Beach only: the round's Luxury Card is turned face up beside its row, then a pause of 0.7 s.)*
2. The auction sound plays and the left side changes to the auction view.
3. The bidder whose turn it is clicks a button.
   - **A bid:** the bid sound plays. The big number on the card **counts up** from the old bid to the
     new one in 0.6 s. The gold outline moves to the new highest bidder's character card. The text line changes.
   - **A pass:** the fold sound plays. The player's card turns grey and their buttons become OUT.
   - **A pass forced by the rules** (the player cannot afford the lowest bid): a short message says so (1.5 s).
4. The lit buttons move to the next bidder (0.25 s after the bid or pass).
5. **Somebody wins:** a message, "PLAYER 2 WINS THE HORSE FOR 12 Au" (1.7 s). The auction view closes,
   the won card is shown and goes to the winner's panel, and the normal player panels come back.
6. **Nobody bid:** a message (2 s), the auction view closes, and the normal player panels come back.

The pauses and messages follow the ANIMATION SPEED setting. The count on the card always takes 0.6 s.

---

## 5. Measurements

All in table pixels on the 3840 × 2160 canvas. The left side (`#left-panel-cards`) is 1118 px wide and
starts 16 px from the top and the left edge of the table.

**The columns** (`panelLayout` in `js/pb/layout.js`):

| | 1 to 4 players | 5 players |
|---|---|---|
| Column width | 265 | 214 |
| Space between columns | 19 | 12 |
| Name plate | 60 high (text 30 px, weight 900) | the same |
| Character card | 265 × 454, starts 70 under the top of the column | 214 × 367 |

**Under each character card** (`AUCTION_LAYOUT` and `auctionPlaces` in `js/pb/auction_view.js`):

| Part | Size | Place |
|---|---|---|
| PRESTIGE plate | column width × 62, corners 8 px, colour `#26385C`; label 32 px, number 58 px, both white, weight 900 | 10 under the character card |
| Gold | 50 high, 40 px, weight 900, colour `#F3C80D`, centred | 8 under the PRESTIGE plate |
| HIDE / SHOW button | 62 × 34, text 18 px | right end of the gold line |
| Each of the four buttons | column width × 84, corners 18 px, text 38 px, weight 900 | 6 under the gold line, 10 between buttons |
| OUT | 44 px, weight 900, white at 45 % | in place of the buttons |

**Under the columns:**

| Part | Size | Place |
|---|---|---|
| Text line | 64 high, 44 px, weight 900, white, centred on the 1117 px width | 28 under the buttons |
| Auctioned card | **800 × 800** (smaller only if it would pass 2128 px from the top of the table), corners 16 px, 3 px frame `#F3C80D`, glow `0 0 60px rgba(243,200,13,0.45)` and shadow `0 25px 60px rgba(0,0,0,0.5)` | 14 under the text line, centred |
| The bid on the card | text height = 26 % of the card's size (208 px on an 800 px card), weight 900, `#F3C80D`, dark outline 14 px `#0f172a`, numbers of equal width so the count does not wobble | centre of the card |

**Colours:** gold `#F3C80D` (lit buttons, gold frame, the bid), lighter gold `#ffd92e` (lit button under the
mouse), dark text `#0f172a`, dark blue `#26385C`. Font: Overpass.

**Dark buttons:** background white at 8 %, frame white at 25 %, text white at 40 %.

---

## 6. Where the code is in Palm Beach

| File | What it does |
|---|---|
| `js/pb/auction_view.js` | **The whole auction view**: `openAuction`, `updateAuction`, `askBid`, `closeAuction`, the counting number (`countingValue`), the sizes (`AUCTION_LAYOUT`, `auctionPlaces`). Written as one separate part, so it can be moved to Boca Raton. |
| `js/pb/panels.js` | The player columns. `setPanelView({ auction: true, afterRender })` makes it draw only names and character cards, then lets the auction view draw the rest. Also the HIDE / SHOW gold button. |
| `js/pb/layout.js` | `panelLayout`: the column sizes. |
| `js/pb/messages.js` | The words: `bidChoices` (the three buttons and which are switched off), `highBidLabel`, `auctionWonText`, `auctionUnsoldText`, `forcedPassText`. `RAISE_STEPS` = 1, 3, 5. |
| `js/pb/match.js` | When each step happens (the cases `AUCTION_START`... `AUCTION_UNSOLD`), the sounds and the pauses. |
| `index.css` | The look: the block that starts with "Palm Beach auction, on the left side under the character cards" (classes `.pb-auction-...`, `.pb-bid-...`, `.pb-panel-out`, `.pb-panel-highest`) and the block for `.pb-gold-toggle`. |
| `js/rules/auction.js` | The Palm Beach auction **rules**. Not part of the view. |
| `tests/pb_auction_view.test.js` | Tests of the buttons, the words, the places and the counting number. |

---

## 7. For Boca Raton

**Only the view moves.** Boca Raton keeps its own auction rules, its own bonuses and character powers in
auctions, its own computer players and its own sounds.

### 7.1 What Boca Raton has today

As in the copy Palm Beach started from (Boca branch `feature/web-version`, 22 Oct 2026; it may have
changed since): during an auction a dark layer covers the whole screen (`#central-auction-ui` in
`index.html`). In the middle is one large character card for the bidder whose turn it is, and to the right
of it one box with four buttons: RAISE +1, RAISE +3, RAISE +5 (green) and FOLD (red). The code is
`updateAuctionUI`, `setupAuctionVisuals` and `animateAuctionWin` in `js/ui.js`, `js/auction.js`, and
`app.handleAuctionAction` in `js/main.js`.

### 7.2 What is different in Boca Raton

| Subject | Palm Beach | Boca Raton |
|---|---|---|
| What is auctioned | A Luxury Card every round, one Property Card at the end | Only the two Property Cards. The large card always shows a Property Card. |
| Who bids | Only people at the same screen | People and computer players (not in the Web Party Edition). A computer player's column acts like a person's: lit buttons, the chosen button shown as pressed (7.3). |
| Players | 1 to 5 (two column widths) | 2 to 4: only the 265 px column is needed. |
| The player panels | Palm Beach's own (`js/pb/panels.js`) | Boca's own panels, with Extra Turns and other counters. The auction view must hide and bring back **Boca's** panel parts. |
| The game's flow | The rules engine asks a question and waits for the answer (`askBid` returns a promise) | Button clicks call `app.handleAuctionAction`. Keep Boca's flow; connect the new buttons to it. |
| Tutorial and Gambits | Has its own tutorial | Lessons and Gambits that point at the old auction buttons must point at the new ones. |
| Words | BID buttons "+1 Au", PASS | In October "RAISE +1" and "FOLD". To be the Palm Beach words (7.3). |

### 7.3 Lars's decisions (17 Dec 2026)

1. **Words on the buttons: as in Palm Beach.** "+1 Au", "+3 Au", "+5 Au" and **PASS**. Not "RAISE" and
   not "FOLD": both rulebooks say "pass". The same goes for every other text in the auction ("OUT",
   "HIGHEST BID · NAME", "NO BID YET · THE LOWEST BID IS 1 Au").
2. **Gold: as in Palm Beach.** The gold line "41 Au" in gold colour with the small HIDE / SHOW button
   beside it.
3. **A computer player bids like a real player.** When it is its turn:
   - its name plate turns yellow and its four buttons light up, exactly as for a person;
   - after a short thinking pause, the button it chooses is **shown as pressed** and stays so for a
     moment, so everybody sees what it chose. The turn does not move on at once;
   - then the same as for a person: the sound, the number on the card counts up (or the card turns grey
     and the buttons become OUT), the gold outline moves, and the next bidder's buttons light up.

   **Nothing on the screen can be clicked while a computer player bids**: not its buttons, not the other
   players' buttons, not the board. (The settings button may stay.)
   **A computer player can only choose one of the four buttons**: +1 Au, +3 Au, +5 Au or PASS. Never
   any other amount. If Boca's computer players can raise by another amount today, change them so they
   only use these four choices, and tell Lars what was changed.
4. **During the auction: only PRESTIGE and gold under each character card.** The counters (Powers,
   Re-rolls, Extra Turns) and the won cards disappear, so no power and no re-roll can be used during an
   auction. When the auction is over, everything comes back as it was. The same as in Palm Beach.
   The gold some characters collect before an auction (Roxana, Ms. Post, Carina) is a rule, not part of
   this view: it is paid before the auction view opens, as today.
5. **All three editions:** Steam Full, Steam Demo and the Web Party Edition.

### 7.4 What to check in Boca Raton

- An auction with 2, 3 and 4 players: nothing overlaps, the large card stays inside the table.
- A long player name in the name plate and in the "HIGHEST BID" line (it is cut with "..." in Palm Beach).
- Gold of 100 Au or more.
- A bid the player cannot afford is switched off; a player who cannot afford the lowest bid.
- A computer player bidding, passing and winning.
- Both auctions (top and bottom) and each Property Card.
- The tutorial and every Gambit that teaches or uses an auction.
- Saving and loading in the middle of an auction, if Boca allows that.
- ANIMATION SPEED at every setting, including INSTANT.
- Boca's own checks (`npm run check`).
