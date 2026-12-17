# Prompt for the Boca Raton session: the Palm Beach auction view

Copy everything below the line into a Boca Raton session.

---

I want the Boca Raton digital game to show its Property Auctions the way the Palm Beach digital game
shows its auctions. Today an auction in Boca Raton covers the whole screen with a dark layer, one large
character card and one box of buttons. In Palm Beach the board stays visible and the auction is on the
left side of the table:

- every player keeps their character card, and has their own buttons (+1 Au, +3 Au, +5 Au, PASS) under it;
- only the bidder whose turn it is has lit buttons;
- the card that is auctioned is shown large under the players, with the highest bid in big gold numbers
  on it, counting up when somebody bids;
- one line of text says who holds the highest bid.

**Read first (read only, in the Palm Beach folder)**

- `/Users/lars/code/palm_beach/docs/palm_beach/AUCTION_VIEW.md`: the whole design, with measurements,
  colours and the order of events. Section 7 is written for Boca Raton.
- `/Users/lars/code/palm_beach/docs/palm_beach/auction_view.jpg`: a picture of the auction in Palm Beach.
- `/Users/lars/code/palm_beach/js/pb/auction_view.js`: the auction view. It is written as one separate
  part so it can be moved.
- `/Users/lars/code/palm_beach/js/pb/panels.js`, `js/pb/layout.js` (`panelLayout`), `js/pb/messages.js`
  (`bidChoices`, `highBidLabel`) and `js/pb/match.js` (the auction cases): what the view leans on.
- `/Users/lars/code/palm_beach/index.css`: the block that starts with "Palm Beach auction, on the left
  side under the character cards", and the block for `.pb-gold-toggle`.
- `/Users/lars/code/palm_beach/tests/pb_auction_view.test.js`: the tests.

For this job you may read and copy from the Palm Beach folder. Do not change anything in it.

## Before you build

1. Look at how Boca Raton shows an auction today (`#central-auction-ui` in `index.html`,
   `updateAuctionUI`, `setupAuctionVisuals` and `animateAuctionWin` in `js/ui.js`, `js/auction.js`,
   `app.handleAuctionAction` in `js/main.js`) and how the player panels on the left side are drawn.
   The description in `AUCTION_VIEW.md` section 7.1 is from October; tell me if it is no longer true.
2. My decisions are in `AUCTION_VIEW.md` section 7.3. Follow them. Ask me any question you find yourself.
3. Write a short plan and let me approve it before you change code.

## Where Boca Raton is today (my screenshot of 17 Dec 2026)

Boca Raton already has an auction on the left side, but it is not yet the Palm Beach one. Change this:

| Boca Raton today | Change to (as Palm Beach) |
|---|---|
| Bid buttons are **green**, the last button is red and says **FOLD** | Bid buttons **yellow** (`#F3C80D`) with dark text and a soft gold glow, the last button **PASS**, white with a white frame |
| Four lines of text over the card: "PROPERTY AUCTION", "SPANISH RIVER · 2 PRESTIGE", the highest bid in yellow, "PLAYER 1: RAISE OR FOLD" | **One line**, white: "HIGHEST BID · PLAYER 2", or "NO BID YET · THE LOWEST BID IS 1 Au". Nothing else. |
| The highest bid is written in the text | The highest bid is on the **card**, in large gold numbers that count up |
| The large card has no gold frame | Gold frame (3 px) and gold glow |
| Gold is written "GOLD 36" in a small line | "36 Au" in large gold numbers, centred, with the **HIDE / SHOW** button |
| The words "raise" and "fold" | "pass" everywhere; no "raise" on screen |

Check also what I cannot see in one picture: the gold outline round the highest bidder's character
card, the grey card and the word OUT for a player who has passed, and the crossed-out button for a
raise the bidder cannot afford.

## What to build

- The auction view on the left side of the table, as in the Palm Beach picture and in `AUCTION_VIEW.md`
  sections 2 to 5: name plate, character card, PRESTIGE, gold with HIDE / SHOW, the four buttons, the
  "HIGHEST BID" line, the large card with the counting number.
- Under each character card only PRESTIGE and gold stay during the auction. The counters (Powers,
  Re-rolls, Extra Turns) and the won cards disappear, and come back exactly as they were afterwards.
- Yellow name plate for the bidder whose turn it is, gold outline round the highest bidder's character
  card, grey card and the word OUT for a player who has passed.
- A raise the bidder cannot afford is dark and crossed out.
- **A computer player bids like a real player** (`AUCTION_VIEW.md` 7.3, point 3): its buttons light up,
  after a short pause the button it chooses is shown as pressed for a moment, then the number counts
  up and the turn moves on. Nothing on the screen can be clicked while a computer player bids.
- **A computer player can only choose one of the four buttons** (+1 Au, +3 Au, +5 Au, PASS), never any
  other amount. Check how the computer players bid today. If they can raise by another amount, change
  them to use only these four choices, and tell me what you changed.
- No power and no re-roll can be used during an auction. The gold some characters collect before an
  auction is paid before the auction view opens, as today.
- No dark layer over the screen. The board stays visible during the whole auction.
- In all three editions: Steam Full, Steam Demo and the Web Party Edition.
- Everything is placed with absolute pixels on the 3840 × 2160 canvas, as in the rest of the game.
- Keep the view in its own file, as in Palm Beach, so both games keep the same part.

## Rules

- **No game rule changes.** Boca Raton keeps its auction rules, its bonuses and character powers, its
  computer players' bidding and its sounds. Only what the players see and click changes.
- Keep Boca's own flow for bids (`app.handleAuctionAction` or what it is today); connect the new
  buttons to it. Do not bring over the Palm Beach rules engine.
- The tutorial and every Gambit that teaches or uses an auction must still work. If a lesson points at
  the old buttons, point it at the new ones and tell me which lessons you changed.
- Do not delete the old auction screen before the new one works. Tell me what is left of it afterwards.
- Do not publish or upload anything (Steam, Netlify). I do that myself.

## Documentation

- Copy `AUCTION_VIEW.md` and `auction_view.jpg` into the Boca Raton docs, so both projects describe the
  auction the same way.
- In the copy, rewrite section 6 (where the code is) and section 7 (now: what is different in Boca
  Raton and what I decided), so they say what is true in Boca Raton. Add a picture of the auction in
  Boca Raton.

## Test and finish

1. Work on a new branch, not on main.
2. Test in the browser and go through the list in `AUCTION_VIEW.md` section 7.4: 2, 3 and 4 players,
   a long name, 100 Au or more, a bid the player cannot afford, a computer player bidding, passing and
   winning, both auctions and each Property Card, the tutorial and the Gambits with auctions, every
   ANIMATION SPEED setting.
3. Show me a picture of the new auction beside the Palm Beach picture.
4. Run the project's checks (`npm run check`), and commit when it works.
5. Tell me what you tested and what you did not test.
