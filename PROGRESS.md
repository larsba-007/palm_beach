# Palm Beach digital: progress

## Plan
- See `PLAN.md`: version 1 hot seat (2-4 players, 5 characters, no tutorial), version 2 + tutorial, version 3 + AI. Steam later.
- **Current step: 1.7 done** (release check; `dist-web` built, not uploaded). Version 1 is waiting for Lars's play-test, pictures and upload.

## Done (before the first commit, 25 Nov 2026)
- Project folder set up at `/Users/lars/code/palm_beach`: the game code, `CLAUDE.md`, `PLAN.md`, `SUPPORT_POPUP.md`, the rules in `docs/palm_beach/`, the art sources in `assets_source/`.
- The code is a snapshot of the Boca branch `feature/web-version` (commit a756aef): the Web Party Edition plus both Steam editions. Left out: node_modules, builds, git history, `.env`, `.env.local`. The Apple and Steam values in `.env.example` were blanked.
- Lars's decisions recorded in `PLAN.md` (characters, open gold, draft modes, all cards closed, support popup, everyone-passes rule, GitHub backup).
- Art from the print files, no bleed: `map_cards_front.webp` (with +5, +2, +1 circles), `character_cards_print.webp` (10 Palm Beach cards), `diamond.webp`. `bonusIndices` in `js/ui.js` changed to the 9 printed +5 cards. All 10 test files passed after these changes (run with node, 25 Nov).
- `npm install` and `npm run dev:web` work (25 Nov, Claude Code). The copied Boca game runs; the new character cards and Map Card fronts show correctly. The board, card backs, Luxury/Property/Auction cards, titles and counters are still Boca.
- The printed rulebook PDF (`PalmBeach_Rulebook_v1.0.pdf`, 20 pages) was compared with `rules-palm-beach.md` on 25 Nov: **no rule differences found.** All initiative numbers are unique in every round.

## Lars's rule answers (25 Nov 2026, for the rules engine in step 1.1)
1. **Gold is open everywhere** in the web version.
2. **Diamonds never run out** in the Bank.
3. **The pile of 7 Luxury Cards** (for Diamond trades) never runs out.
4. **Diamond trade:** when a player gets the 4th Diamond (Mr. Flagler: 3rd), a popup shows: "You have 4 diamonds. Trade in for a Luxury Card." with an **OK** button. OK takes the Diamonds and gives the Luxury Card, with an animation. The trade is not optional.
5. **Failed roll:** the card stays face down and is tried again later, until it is flipped.
6. **Skip** flips Atlantic cards without rolling. He still gets landmark bonuses. Re-roll counters he gets from Luxury Cards can be used on Lagoon cards.
7. **Re-rolls are optional.** The player is asked only after a failed Lagoon or Atlantic roll, and only if they have a yellow counter. They can always say no.
8. **Re-roll counters from a Luxury Card** are added at once and work from the next roll.
9. **Everyone passes at the Property Auction:** the Auction Map Card is still flipped and stays on the map; the Property Cards are discarded, nobody gets one. Characters keep the gold they collected before the auction.
10. **Gold before the Property Auction** only for characters whose power says so, and only for their own property.
11. **Raises:** always at least +1 Au. Same bidding system as the Boca game.
12. **Pick 2 with only 5 characters:** unpicked cards go back to the pool (as in the Boca web version). Not in the later full version with 10 characters.
13. **Two characters with the same initiative number in a round is a bug** (tests check this).

## Version 1 characters (changed by Lars 25 Nov 2026, replaces decision 1 in PLAN.md)
**Roxana, Mr. Flagler, Bright Shell, Carina, Skip.** The other five are locked. (Ms. Post is out, Roxana is in. Edith and Kingston stay out: secret peeks don't work on a shared screen.) `PLAN.md` still lists the old five: Lars to update it, or tell Claude Code to.

## Step 1.0 (25 Nov 2026): done
- Git repository started. First commit `7da64a8` = the Boca web snapshot + Palm Beach art (the reference point for "how Boca did it").
- Renamed to Palm Beach: app name, browser tab title, the title at the top of the table (`palm_beach_logo.webp`), About text, Electron product names.
- Own save keys: `palmBeachWebSave`, `palmBeachSaveGame`, Electron folder `palm-beach-save`. Boca's old save migration is switched off, so Boca saves are never read.
- Boca's Steam App IDs (4307400, 4547980) and Steam store links marked `PLACEHOLDER` in the code. `js/steam_appid.txt` still holds 4307400 (the file can only hold a number).
- Docs rewritten for Palm Beach: `README.md`, `docs/ARCHITECTURE.md`, `WEB_EDITION.md`, `DEVELOPMENT.md`, `TESTING_EDITIONS.md`, `STEAM_VERSIONS.md`, `ASSETS.md`, `GIT_WORKFLOW.md`, `GAME_RULES.md` (now a pointer to the Palm Beach rules). The Boca originals are in `_to_delete/boca_docs/`.
- `npm run check`: ALL 15 CHECKS PASSED. Its fourth check now confirms the Steam and Electron files are still in the project (Boca compared them with its `main` branch, which means nothing here).
- New tool `scripts/png-to-webp.cjs` (this Mac has no cwebp).
- Moved to `_to_delete/`: two empty stray files from the project root, and a nameless `.webp` from `public/assets/`.
- **GitHub backup:** the private repository `larsba-007/palm_beach` on github.com, branch `main`. Push after every step with `git push`.
- **Not changed: the splash picture.** Its title ("Boca Raton and Palm Beach / Gold Coast Gambits") is part of the picture.
- `CLAUDE.md` still mentions `docs/CLAUDE_BOCA_INHERITED.md` and says the docs are not rewritten yet. Lars to update, or tell Claude Code to.

## Step 1.1 (25 Nov 2026): done
The Palm Beach rules engine, with no screen code, in `js/rules/`:

| File | What it holds |
|---|---|
| `data.js` | The 64 Map Cards and their bonus circles, 17 Luxury Cards, 3 Property Cards, the 10 characters (powers, counters, initiative), the numbers (5 Au, 8 rounds, 4 Diamonds) |
| `rng.js` | Shuffling and the die. A game can be replayed exactly from its seed. |
| `setup.js` | Laying out a new game |
| `initiative.js` | Who starts each round, turn order |
| `flipping.js` | Die rolls, rewards, bonus circles, character powers, re-rolls |
| `diamonds.js` | The Automatic Diamond Trade, Luxury Cards with re-rolls |
| `auction.js` | One auction: bid, raise, pass |
| `scoring.js` | Prestige Points and the tiebreaker |
| `engine.js` | The whole game: 8 rounds, auctions, Property Auction, scoring. Every decision goes through one "ask the player" point. |

- **Tests:** 59 named checks in four files (`tests/pb_*.test.js`), each tied to a rule in the rulebook or to one of Lars's answers. A scripted 4-player game is printed round by round: `node tests/pb_full_game.test.js`. 1,000 more games (1–5 players, all 10 characters, all variations) are played and audited in the same file.
- `npm run check`: ALL 19 CHECKS PASSED.
- **Nothing on screen has changed.** The game in the browser still plays by Boca rules until steps 1.2–1.5 connect the screen to the new engine.
- All 10 characters and all three variations are in the engine (the tests need them); version 1 will only offer the five chosen characters and Lake Worth.
- Not built: the solo Automa (version 3).

### Choices made in step 1.1 (1–4 confirmed by Lars 25 Nov 2026; 5 explained, waiting for his OK)
1. **Re-roll only after a miss** (Lars's answer 7). The rulebook says "whenever you roll". So Roxana or Carina cannot spend a re-roll on a successful roll to hunt for a 5–6 bonus.
2. **A player who cannot afford the next bid passes automatically**, without being asked.
3. **The last player left may still buy for 1 Au** when everyone before them passed.
4. **Nobody may skip a turn** in the flipping phase: you must choose a face-down card in the row.
5. **Clockwise = the order of the seats** in the party menu (player 1, 2, 3, 4).

## Step 1.2 (25 Nov 2026): done
The Palm Beach table is on screen. Start a match from the party menu to see it. Nothing is clickable yet.

- **Board:** rows 1–6 with 9 cards, rows 7–8 with 5 cards (Lagoon, Waterfront, Block ... Waterfront, Atlantic), all face down. The cards are dealt by the rules engine, so every match has a new layout.
- **Auction Map Card:** at the end of rows 7 and 8, face down, with the **3 Property Cards on it, side by side, face up** (Mar-a-Lago IV, Gulf Stream III, Spanish River II).
- **Luxury Cards:** one face-down card to the right of each row. Rows 4 and 6 have two stacked: the lower card shows a little to the right, and the top card carries the number 2.
- **Not drawn:** the Bank's Diamonds and the pile of 7 Luxury Cards for Diamond trades. They are in the game.
- **Title:** PALM BEACH at the top.
- **Card backs:** new file `pb_map_cards_back.webp` from the print art, with its own back for Waterfront on the Atlantic side (Boca showed "Waterfront Lagoon" on both sides).
- **Moved:** RESIGN and the settings wheel are now in the bottom-left corner, because the Luxury Cards fill the right side from top to bottom. COMPENDIUM stays top right.
- **Switched off on the Palm Beach table:** Boca's two mid-board auctions, the three Luxury piles with prices, the campaign OBJECTIVE button.
- New code: `js/pb/layout.js` (positions, pure and tested) and `js/pb/table.js` (drawing). 11 new checks in `tests/pb_table_layout.test.js`. `npm run check`: ALL 20 CHECKS PASSED.
- Checked in the browser at 1920 × 1080 and 1366 × 768.

### Still Boca on screen after step 1.2 (fixed in step 1.3)
- The player panels top left: Boca counters (Extra Turns), Boca starting values, no Diamonds.
- The characters you can pick: still the Boca demo slots (Edith, Ms. Post, Bright Shell, Carina, Skip), not the five chosen for version 1.
- The Boca tutorial button still starts the Boca tutorial with the Boca board.

### Choices made in step 1.2 that Lars should look at
1. The 3 Property Cards lie **face up** on the Auction Map Card (everyone knows which three exist).
2. Luxury Cards are the same size as the Map Cards (250 px), so they touch each other down the right side.
3. RESIGN and the settings wheel moved to the bottom-left corner.
4. The Waterfront card backs still show "+4 Au" beside the Diamond, as printed (the rulebook explains it).

## Step 1.3 (25 Nov 2026): done
The party menu deals Palm Beach characters and the player panels show the Palm Beach game.

- **Five open characters:** Roxana, Mr. Flagler, Bright Shell, Carina, Skip. The other five show "FULL GAME" and cannot be picked. Random, Pick 2 and Open Draft all use these five.
- **Character texts** (`js/characters.js`) are Palm Beach now. The rules (power, counters, Diamonds, initiative) are read from the rules engine, so they exist in one place only. Leja and Silviano are gone; Edith and Skip are in their slots.
- **Player panels** (left side), one per player in seating order: name, character card, **Diamonds under the card**, gold (open), Prestige Points, re-rolls, and the cards won (Property Card first).
  - Diamonds: one place per Diamond needed for the trade (4, Mr. Flagler 3); the player's own are bright, the rest faint.
  - The character card grows when the pointer is on it, so the power and the initiative numbers can be read.
  - No Extra Turns, no Powers counter (none of the five has a red counter).
- **Seating:** seats follow the order of the names in the party menu. The menu now says "in the order you sit, clockwise". Fixed a bug found on the way: the draft shuffled the players and that became the seat order.
- **Tutorial button hidden** on the party menu (version 1 has no tutorial; Boca's lessons teach Boca rules).
- New code: `js/pb/panels.js`, panel positions in `js/pb/layout.js`. 8 new checks in `tests/pb_characters_and_panels.test.js`. `npm run check`: ALL 20 CHECKS PASSED.
- Checked in the browser: Random and Open Draft with 3 and 4 players, Pick 2 with 4 players, panels with gold, Diamonds and won cards filled in by hand.

### For Lars to look at after step 1.3
1. **Character stories** in `js/characters.js` are short drafts from `docs/palm_beach/compendium-lore-draft.md`, with the Boca-power sentences replaced. They show in the Compendium. Lars approves the texts.
2. The party menu has two buttons now (SUPPORT US, START MATCH) and an empty place where TUTORIAL was. To be tidied in step 1.6.
3. The party-menu background photo is still the Boca Raton board.
4. One Boca test was set aside (`_to_delete/boca_tests/`): it tested Eric's Boca power, which Palm Beach does not have.
5. The Compendium and the Boca campaign screens were not gone through; they still hold Boca texts in places (step 1.6).

## Step 1.4 (25 Nov 2026): done
The card flipping phase of all 8 rounds can be played, hot seat. The rules engine runs the game; the screen only asks and shows.

- **Start of a round:** a message names the round, the start player and the initiative number. The start player has a star, and the row being played has a gold frame.
- **Turns:** the player whose turn it is has a gold name bar, and the top line says "PLAYER 2: CHOOSE A CARD IN ROW 3". Only face-down cards in the current row can be clicked. Turns go clockwise.
- **Lagoon and Atlantic:** the die rolls on screen. On a miss the card stays face down with a message. Skip flips Atlantic cards with no die.
- **Re-roll:** after a miss, a player with a yellow counter is asked "Spend a re-roll and roll again?" with RE-ROLL and NO THANKS.
- **Rewards:** the card turns over, and "+8 Au" or a Diamond flies to the player's panel. Bonus circles are included. Landmark cards show the landmark's story beside the board (the Boca pop-up).
- **Diamond trade:** the popup "You have 4 diamonds. Trade in for a Luxury Card." with OK (3 for Mr. Flagler). Then the new Luxury Card appears large in the middle of the table and flies to the player's panel.
- **End of the row:** "ROW 3 IS COMPLETE", then the next round.
- **After round 8:** the Auction Map Card is flipped, the other two Property Cards are removed, characters collect their gold, and a simple box lists the points.
- New code: `js/pb/match.js` (connects engine and screen), `js/pb/effects.js` (dice, flips, flying rewards, popups), `js/pb/messages.js` (the words on screen). 8 new checks in `tests/pb_match_messages.test.js`. `npm run check`: ALL 21 CHECKS PASSED.
- Checked in the browser: a whole 3-player game played to the end by an automatic clicker with no errors (all 64 cards flipped, Diamond trades happened), and the re-roll and Diamond trade popups looked at by hand.

### Not in step 1.4 (on purpose)
- **No auctions yet** (added in step 1.5).
- **No final scoring screen** (step 1.6): only a simple box with the points.
- **A match is not saved.** Reloading the page or leaving the match ends it.

### For Lars to look at after step 1.4
1. The speed: messages stay about 1.5 seconds, the landmark pop-up closes by itself or on a click.
2. The landmark pop-up covers the Luxury Cards on the right while it is open.
3. The "new Luxury Card" moment: is it enough, or should it be bigger?

## Step 1.5 (25 Nov 2026): done
A complete game can be played from start to finish: 8 rounds of flipping, 10 Luxury Auctions, the Property Auction, a winner.

- **Luxury Auction after each row:** the round's Luxury Card is turned face up beside its row, then the auction window opens. In rounds 4 and 6 the two cards are auctioned one after the other; the start player opens both.
- **The auction window** shows the card large, its Prestige Points, the highest bid and who made it, and every player as IN, PASSED or BID n, with their gold.
- **Bidding uses the Boca system** (Lars's answer): buttons that raise the highest bid by 1, 3 or 5 Au, and PASS. The first bidder sees BID 1, BID 3, BID 5. A raise the player cannot afford is switched off.
- **Passing:** once you pass you are out of that auction. A player who cannot afford a higher bid passes automatically, with a message.
- **Winning:** the winner pays, the card appears large and flies to their panel; re-rolls on the card are added at once.
- **Nobody bids:** the Luxury Card is removed from the game, with a message.
- **Property Auction after round 8:** the Auction Map Card is flipped, the other two Property Cards are removed, characters collect their gold (with a message), then the property is auctioned the same way. If nobody bids, nobody gets it.
- **End:** a box names the winner, everyone's Prestige Points and gold, and how a tie was decided. (The proper final scoring screen is step 1.6.)
- New code: `js/pb/auction_view.js`; auction words in `js/pb/messages.js`. 7 new checks in `tests/pb_auction_view.test.js`, including 200 whole games bid only through the buttons. `npm run check`: ALL 22 CHECKS PASSED.
- Checked in the browser: one auction bid by hand (bids, a pass, a forced pass, the win), then a whole 3-player game played to the end by an automatic clicker with no errors. The Property Card was sold and a winner was named.

### For Lars to look at after step 1.5
1. **Raising by 1, 3 or 5** is the Boca system. A Property Auction with 60 Au on each side takes many clicks. Want a bigger step too (for example +10)?
2. After the end box, the table stays as it is. RESIGN (bottom left) goes back to the menu. A proper end screen with PLAY AGAIN is step 1.6.
3. Not tried by hand: games with 2, 4 and 5 players through the auctions (the tests cover them; the browser run was 3 players).

## Step 1.6 (25 Nov 2026): done
End of game and polish.

- **Final scoring screen:** the winner in the title, how the game was decided in words (most points, Property Card, most gold, or shared), and a table with every player's Luxury points, Property points, Prestige Points and gold left. Buttons **PLAY AGAIN** (same names, new draft) and **PARTY MENU**.
- **RESIGN** now ends the match and goes straight back to the party menu, with nothing left on screen. (It used to open Boca's game-over screen.)
- **Cheat sheet:** a "? REWARDS" button under COMPENDIUM opens the Palm Beach reward table and the short rules. The numbers come from the rules engine.
- **Round and phase indicator and whose turn** were already in place from steps 1.4–1.5 ("ROUND 3 OF 8 · LUXURY AUCTION").
- **Sounds:** gong at round start, a click when the turn changes, dice, card flip, gold, auction alert, bid, pass, win, and the winner song at the end.
- **Board game popup, new design** (`SUPPORT_POPUP.md`): the party-menu button says THE BOARD GAME, the popup heading is PLAY IT ON YOUR TABLE, Kickstarter is the larger first card with the only solid button, the VIP list is a plain text link under it, Steam is the smaller second card about Boca Raton. No 50 % badge. Tracking tag `utm_source=web_palm_beach`. A quiet link on the final scoring screen opens the same popup (web edition only); it never opens by itself.
- **Party menu:** two buttons, centred: THE BOARD GAME and START MATCH.
- **Compendium:** the RULES tab now holds the Palm Beach rules (`js/pb/rules_text.js`). The Boca-only tabs are hidden: Visitors (Boca's AI), Member Profile (Boca campaign statistics), Lore (an empty page). The Block Bonus text no longer talks about Boca's columns.
- **Small-window notice:** inherited from the Boca web edition, unchanged.
- New code: `js/pb/end_screen.js`, `js/pb/rules_text.js`. 8 new checks in `tests/pb_end_and_polish.test.js`; the popup and menu tests in `tests/web_edition.test.js` were rewritten for the new design. `npm run check`: ALL 23 CHECKS PASSED.
- Checked in the browser: the final screen (with a tie decided by the Property Card), the cheat sheet, the popup, the party menu, the Compendium rules, RESIGN back to the menu and starting a new match after it.

### For Lars to approve or supply after step 1.6
1. **Board game popup texts:** built with the proposals in `SUPPORT_POPUP.md`. Lars approves them; changes are made in `js/support_links.js` only.
2. **Character stories** in `js/characters.js` (drafts).
3. **Compendium rules text** in `js/pb/rules_text.js` (a summary of the rulebook, written by Claude).
4. **Photos still showing Boca Raton:** the splash picture (title in the picture), the party-menu background (`board_game.webp`, 2560 × 1440) and the popup banner (`board_game_support_us.webp`, 2560 × 900, under 500 KB).
5. **Compendium "Board game" page:** still the Boca text and photos, with one sentence changed to name Palm Beach.
6. Not done by hand: the PLAY AGAIN button at the end of a full game (the same code was run directly and worked).

## Step 1.7 (25 Nov 2026): release check done, `dist-web` built. NOT uploaded (Lars uploads).

### Checked and passed
- **`npm run check`:** ALL 23 CHECKS PASSED (20 test files, the three builds, the secret scan, Steam files in place).
- **Play-throughs in the browser** (development version, fastest speed setting, played to the end by an automatic clicker through the real buttons, no errors in any of them):

  | Players | Draft | Result |
  |---|---|---|
  | 2 | Random | Played to the final screen and back to the party menu |
  | 3 | Pick 2 | All 64 cards flipped, 3 Diamond trades, 1 unsold card, Gulf Stream sold, a winner named |
  | 4 | Open Draft | All 64 cards flipped, 4 Diamond trades, Mar-a-Lago sold, a winner named |

- **`dist-web` built** with `npm run build:web`: 51 MB, 80 files.
- **Secret scan of that exact `dist-web`:** no keys, passwords or Steam code.
- **The built version tried in the browser** (`npm run preview:web`): starts as the web edition, a match starts, cards flip, no file fails to load, the save key is `palmBeachWebSave`.
- **Remote addresses:** none is loaded by the page itself (the font is hosted with the game since the font change below). Kickstarter, Steam and backhansgames.com are links that open only on a click.

### Fixed during the check
- Removed the list of remote addresses for packages the game never loads (`@google/genai`, `vite`, `@tailwindcss/vite`, `electron`) from `index.html`.
- Hid the "Bot turn speed" setting (version 1 has no AI players).
- The die on screen now follows the "Dice speed" setting.

### NOT checked (Claude Code cannot)
- **Safari, Firefox, a real iPad or phone.** Only the built-in Chromium browser was used. Audio start, fullscreen and touch should be tried there.
- **A full game clicked by hand by people.** The play-throughs were automatic and at the fastest speed, so nobody has judged the pace or the feel.
- **5 players:** not offered in the web menu (2–4), so not played on screen; the rules tests cover it.
- **Licences** of the music, sounds and stock pictures inherited from Boca: there is no list in the project.

### Lars decides before uploading
1. **Three pictures still show Boca Raton:** the splash screen (the title "Boca Raton and Palm Beach / Gold Coast Gambits" is part of the picture), the party-menu background and the popup banner. Files and sizes: see step 1.6 above and `docs/ASSETS.md`.
2. **Texts written or proposed by Claude:** the popup texts (`js/support_links.js`), the Compendium rules (`js/pb/rules_text.js`), the character stories (`js/characters.js`).
3. ~~Google Fonts~~ **Done 25 Nov (Lars said yes):** the Overpass font is now hosted with the game (`public/assets/fonts/`, two files, 85 KB together; free to use under the SIL Open Font License). The page no longer fetches anything from another server by itself. Checked in the built version: the font loads from the game's own address and no outside address is contacted. `dist-web` was rebuilt and scanned again after this change.
4. **The Compendium "Board game" page** still has the Boca text and photos.
5. **The Steam link in the popup** goes to the Boca Raton (Gold Coast Gambits) store page, on purpose.

### How Lars uploads
1. `npm run check` (must end with ALL CHECKS PASSED).
2. `npm run build:web` (writes a fresh `dist-web/`).
3. Optional: `npm run play:web:build` to try exactly that build.
4. In Netlify, open the **Palm Beach** site → Deploys → drag the `dist-web` folder onto the drop area. Never the Boca Raton site.
5. Open the site and play a short game.

## After Lars's first play-test (25 Nov 2026): "It works fine"
Two things from Lars, both done:
1. **Won cards in true size, like Boca Raton.** A player's Luxury Cards and Property Card are now shown at 250 px (the same size as the cards on the table), one under the other in the player's panel. Up to 5 lie fully visible. **With more than 5 they overlap, as in Boca:** the first card lies on top and each later card shows its lower part, where the points are.
   - To make room, the four small controls moved to the **top-right corner**: COMPENDIUM, REWARDS and RESIGN under each other, with the settings wheel beside them. RESIGN and the wheel used to be bottom left.
2. **"Do players have to activate their power?" No.** All five version 1 characters have powers that work by themselves: Roxana and Carina get their bonus when they roll high enough, Mr. Flagler trades at 3 Diamonds, Bright Shell has low initiative numbers, Skip flips Atlantic cards without a roll. Only Kingston and Edith (locked in version 1) use a power at the start of the game.

`npm run check`: ALL 23 CHECKS PASSED. `dist-web` rebuilt after this change.

## Next
Version 1 is ready for Lars's own play-test and upload. After that: version 2 (tutorial), step 2.1: agree on the lessons.

## Open questions for Lars
- **Splash picture:** a new `splash.webp` (3840 × 2160, under 1 MB) that says Palm Beach, or the same photo without text.
- **Luxury, Property and Auction Map Card pictures** are Boca's files: are they the same as the printed Palm Beach cards? (See `docs/ASSETS.md`.)
- Support popup texts (`SUPPORT_POPUP.md`): approve before step 1.6.
- Photos: party-menu background and a Palm Beach banner for the popup (before step 1.6).
- The Netlify site for palmbeach.backhansgames.com (before step 1.7).
- Steam (later): its own Steam app, or part of Gold Coast Gambits?

## Version 2, step 2.1: the tutorial script (25 Nov 2026)

Lars decided: one short guided game (not text screens), the learner plays Bright Shell against a scripted Roxana, one "Board game rule" note per chapter.

- `TUTORIAL_SCRIPT.md`: Claude's proposal for every bubble text and click, in four chapters (Flip cards, The Luxury Auction, Diamonds, The ending). **Waiting for Lars's approval.** No tutorial code is written yet.
- Open: where the tutorial starts from (two choices on the start screen, or a button on the party menu). Claude recommends two choices on the start screen, with a small tutorial link kept on the party menu.
- Next after approval: step 2.2, the tutorial engine.

## Version 2, step 2.2: the tutorial engine (25 Nov 2026)

Lars approved `TUTORIAL_SCRIPT.md`. Built and checked:

- `js/pb/tutorial_engine.js` (no screen code): builds a lesson's fixed table, fixes the dice, and a "guide" that answers the rules engine's questions from the script. The real rules play the lesson; a script that asks for something the rules do not allow stops with an error.
- `js/pb/tutorial_lessons.js`: the lessons as data. **Chapters 1 and 2 are in** (needed to prove the engine). Chapters 3 and 4 come in step 2.3.
- `js/pb/tutorial_view.js`: the bubble, the pulsing ring around the thing it points at, and the click lock (only the asked-for card or button can be clicked).
- `js/pb/match.js` takes a guide and a part of the game to play; a normal match is unchanged. `js/rules/engine.js`: the start of a round is its own step (`startRound`), no rule changed.
- `tests/pb_tutorial.test.js`: 9 checks. Chapters 1 and 2 are played to the end and must end on the script's numbers; the bubble texts must equal `TUTORIAL_SCRIPT.md` word for word; broken scripts are caught.
- `npm run check`: ALL 24 CHECKS PASSED.
- Browser: both chapters played through with an automatic clicker that also tried wrong clicks (all blocked); RESIGN in the middle removes the bubble.

Good to know:
- **No button yet.** The TUTORIAL button is step 2.3. Until then a lesson starts only from the browser console: `startPalmBeachLesson('flip-cards')`.
- The learner is named "Bright Shell" on the table (not "You"), so the game's own messages read well ("BRIGHT SHELL WINS THE SPORTS CAR FOR 9 Au"). The bubbles say "you".
- Three steps for Roxana's bids (2.2b, 2.4b, 2.6b) have no row of their own in the script; they are the "Roxana raises / passes" of the row before.

Open for Lars:
- Where the tutorial starts from: A (two choices on the start screen, Claude's recommendation), B (button on the party menu) or C.
- Next: step 2.3 (chapters 3 and 4, the TUTORIAL button, PLAY A REAL GAME at the end, replay of single chapters).

## Version 2, step 2.3: the four chapters and the way in (25 Nov 2026)

Lars chose option A: two choices on the start screen.

- **Chapters 3 (Diamonds) and 4 (The ending)** are in `js/pb/tutorial_lessons.js`. All 45 steps of `TUTORIAL_SCRIPT.md` are built.
- **Start screen:** LEARN TO PLAY (5 minutes) and PLAY (2-4 players) replace the single START GAME button.
- **Party menu:** a TUTORIAL button opens a chapter list (`js/pb/tutorial_menu.js`). The tutorial starts at the chosen chapter and plays on to the end. The three buttons (THE BOARD GAME, START MATCH, TUTORIAL) now stand side by side with START MATCH in the middle.
- **The end:** the last bubble has two buttons, PLAY A REAL GAME (the party menu) and CHAPTERS (the party menu with the chapter list open). The script said "BACK TO MENU"; in the web edition that is the same place as PLAY A REAL GAME, so Claude made the second button CHAPTERS. `TUTORIAL_SCRIPT.md` is updated.
- Bubbles 4.10 and 4.11 come right after the Auction Map Card is flipped and after Roxana collects her gold, before the auction window opens.
- In the tutorial the final scoring screen has no PLAY AGAIN button.
- `tests/pb_tutorial.test.js`: 13 checks (all four chapters end on the script's numbers; every text equals the script). `npm run check`: ALL 24 CHECKS PASSED. (Correction, 26 Nov: the check does NOT rebuild `dist-web`; it builds into a temporary folder. `dist-web` was rebuilt by hand with `npm run build:web` in step 2.4.)
- Browser: played from LEARN TO PLAY through all four chapters with an automatic clicker (no errors), CHAPTERS opens the list, starting at chapter 3 from the list works, and a normal match starts and plays after the tutorial.

Not checked: a human playing it at reading speed (is 2.4 seconds enough for the bubbles shown while Roxana plays?), Safari/Firefox/iPad, sound during the tutorial.

Open for Lars:
- The start screen still shows the Boca picture ("Gold Coast Gambits"). Art needed: `public/assets/splash.webp`, 3840 x 2160, .webp.
- Next: step 2.4, release check and upload (as 1.7).

## After Lars's first try of the tutorial (25 Nov 2026)

Lars reported: (1) the first message was gone before he could read it, (2) the game froze at the re-roll popup.

- **The freeze was a real bug, and it was in version 1 too.** The die's see-through layer covers the whole window and lay over the re-roll popup, so the mouse could not reach RE-ROLL or NO THANKS. Fixed in `js/pb/effects.js` (the die layer never catches clicks). Any player with a re-roll counter who missed a roll would have been stuck, in a normal match as well.
- **Why Claude's checks missed it:** the automatic clicker pressed buttons directly, which works even when something lies on top. The check now clicks only what is really on top at that spot, like a mouse, and RE-ROLL was also clicked with a real mouse click.
- **No tutorial text goes away by itself any more.** Roxana's two bubbles (1.5 and 1.12) now wait for NEXT. The game's own short messages ("ROUND 1: BRIGHT SHELL STARTS (30)") stay twice as long during the tutorial.
- `tests/pb_tutorial.test.js`: 14 checks. `npm run check`: ALL 24 CHECKS PASSED.

## New start screen picture (26 Nov 2026)

- Lars played the tutorial once and found no bugs.
- `public/assets/splash.webp` is now Lars's photo of the Palm Beach board game on the table (`A6701627_BGG.jpg`, 3000 x 2003, 634 KB as .webp). The Boca picture is kept in `_to_delete/boca_art/splash_boca.webp`.
- The small version text on the start screen is dark now, so it can be read on the light photo.
- **Party menu background too** (Lars: "use it there too"): `public/assets/board_game.webp` is the same photo, cut to 2560 x 1440 (354 KB). The Boca photo is kept in `_to_delete/boca_art/board_game_boca.webp`. The photo has a white table, so a dark layer (68 %) lies over it; without it the menu's white texts could not be read. The strength is one number in `index.css` ("party menu background picture").
- Still Boca's: the popup banner (`public/assets/board_game_support_us.webp`, 2560 x 900).

## Version 2, step 2.4: release check (26 Nov 2026)

**`dist-web` is built and ready for Lars to upload** (51 MB, built 26 Nov with `npm run build:web`).

Important correction: `npm run check` does **not** rebuild `dist-web` (it builds into a temporary folder). Before this step `dist-web` was still the build of 25 Nov 20:49: without the tutorial and **with the re-roll freeze**. Always run `npm run build:web` before an upload.

Checked on the built version (`dist-web`, served locally), with a robot that clicks only what is really on top at each spot, as a mouse does:

| What | Result |
|---|---|
| `npm run check` | ALL 24 CHECKS PASSED |
| Tutorial from LEARN TO PLAY, all 41 bubbles, to PLAY A REAL GAME | Passed, no errors, nothing covered |
| Full match, 2 players, Random | 8 rounds, final scoring, back to the party menu. 1 re-roll taken, 1 refused, 3 Diamond trades |
| Full match, 3 players, Random | 8 rounds. 4 re-rolls taken, 5 refused, 3 Diamond trades |
| Full match, 4 players, Random | 8 rounds. 1 re-roll taken, 1 refused, 2 Diamond trades |
| Re-roll popup in a normal match (the version 1 freeze) | RE-ROLL and NO THANKS both clickable, 13 times in all |
| Outside addresses | The game loads nothing from outside (all 90 requests went to its own address). Outside addresses exist only as links the player can click: Kickstarter, backhansgames.com, Steam, a Google form, Discord |
| Tablet size, landscape (1024 x 768) | Start screen buttons and the tutorial bubble fit and can be clicked |
| JavaScript errors | None in any of the runs |

Notes:
- The landmark popup's CLOSE button lies under a click-anywhere layer. Clicking CLOSE still closes the popup (the layer does it), so players notice nothing.
- One false alarm during the check: with the browser tab in the background the table is not drawn to size. It is correct as soon as the tab is in front.

Not checked: Pick 2 and Open Draft with the mouse-style robot (they passed in step 1.7 and their code is unchanged), Safari, Firefox, a real iPad, phone size, sound, human reading speed beyond Lars's own play-through.

Still Boca's in the build: the popup banner picture, and the texts waiting for Lars's approval (popup, Compendium rules, character stories).

## Top line of the table tidied (5 Dec 2026, asked by Lars)

- Whose turn it is ("PLAYER 2: CHOOSE A CARD IN ROW 1") now stands on the **left, under the round text**, a little smaller (32 px) so the longest line fits before the title.
- The top-right corner is one line, level with the title: **? COMPENDIUM · ? REWARDS · RESIGN · settings wheel**. The wheel ends above the right edge of the Luxury Cards.
- Checked in the browser (tutorial table): all four controls can be clicked, nothing overlaps. `npm run check`: all 24 pass. `dist-web` rebuilt (5 Dec): **the Netlify site needs a new upload to show this.**

## More characters open (5 Dec 2026, asked by Lars: "unlock all characters and give them their powers")

- **Open now: 8 of 10.** Roxana, Addison, Mr. Flagler, Ms. Post, Eric, Bright Shell, Carina, Skip. Random, Pick 2 and Open Draft all use these eight.
- The three new ones needed no new rules code: their powers were already in the rules engine and tested. Addison: +5 Au on a 6 on Atlantic or Lagoon, 2 re-rolls. Ms. Post: 15 Au before the Mar-a-Lago auction, 1 re-roll. Eric: 10 Au instead of 5 for a Block Bonus Card.
- **Still locked: Kingston and Edith.** Their power is a secret look at the start (Auction Map Card; 5 Luxury Cards). The rules engine has it, but there is no screen for it yet, and on a shared screen everyone would see. **Open question for Lars:** how should the secret look work in hot seat? (Claude's proposal: a "the others look away" screen at the start of the match.)
- Checked in the browser: Open Draft shows eight open cards; a match with Ms. Post and Eric starts with the right counters. `npm run check`: all 24 pass. `dist-web` rebuilt.
- `PLAN.md` decision 1 still lists the first five characters: Lars to update, or tell Claude Code to.

## Kingston and Edith: "ONLY ACTIVE IN SOLO MODE" (5 Dec 2026, Lars's decision)

- Lars: in multiplayer (shared screen) Kingston and Edith cannot be used. They come with the **solo mode** against the bots (version 3).
- Their locked cards now say **ONLY ACTIVE IN SOLO MODE** instead of "FULL GAME": in Open Draft, on the enlarged card and in the Compendium (`js/ui.js`, `pbSoloOnly`).
- The question about a "look away" screen is closed: not needed.
- Checked in the browser (Open Draft). `npm run check`: all 24 pass. `dist-web` rebuilt.

## Hosting in a subfolder (itch.io) and RESIGN in the built version (10 Dec 2026)

- **Fault:** hosted in a subfolder, `assets/pb_map_cards_back.webp` and `assets/diamond.webp` were asked for one level above the game folder (404). They were named in `js/pb/` with `../../assets/`.
- **Fix:** both addresses moved to `js/pb_assets.js` with `../assets/`, like the other pictures. No other `../../assets/` or absolute `/assets/` paths are left in the build (the build makes the CSS and `index.html` ones relative). A new test guards this.
- **New tool:** `node scripts/serve-subfolder.cjs` hosts `dist-web` at http://localhost:4174/game/ and answers 404 outside it, like itch.io (preview name `palm-beach-web-subfolder`).
- **Second fault, built version only:** RESIGN sat half its width too far left, against REWARDS. The build dropped `translate: none`; it is now switched off through Tailwind's variable (`--tw-translate-x: 0`). Lesson: check layout changes in the BUILT version too, not only in dev.
- Checked in the subfolder build: face-down cards and Diamonds show, every request stays inside `/game/`. `npm run check`: all 24 pass. `dist-web` rebuilt: **Netlify and itch.io need a new upload.**

## GAME OVER screen with match stats, like Boca Raton (10 Dec 2026, asked and approved by Lars)

- **New look** (`js/pb/end_screen.js`): GAME OVER, GAME DURATION, then one column per player in finishing order: place (trophy and gold frame for the winner), name, the large character card, a box with PRESTIGE / PROPERTY / GOLD (END), a box with the stats, and badges. PLAY AGAIN and PARTY MENU below; the quiet board game link under the panel. The line that says how the game was decided (ties) is kept under the winner's name.
- **Stats** (`js/pb/stats.js`, pure counting from the rules engine's events, no rule change):
  - AVG ROLL (LUCK): average of every die roll, re-rolls included.
  - TOTAL GOLD: all gold collected, the 5 Au at the start included.
  - GOLD/PRESTIGE: gold paid in auctions, divided by Prestige Points.
  - GOLD/MAPCARD: gold from flipped cards, divided by cards flipped.
  - AVG LUXURY CARD: average points of the player's Luxury Cards.
  - DIAMONDS: Diamonds collected (new for Palm Beach).
  - A dash is shown where there is nothing to divide by (no rolls, no cards).
- **Lars's three choices:** PROPERTY instead of MAR-A-LAGO (shows MAR-A-LAGO, GULF STREAM or SPANISH RIVER, or NO); the DIAMONDS line; LUCKY and BAD LUCK go to the highest and lowest average die roll (not gold per map card as in Boca). RICH = most total gold.
- The tutorial's last chapter shows the same screen without buttons; its bubbles stand beside it.
- Checked in the browser (dev): a 4-player match played to the end with mouse-style clicks (151 clicks, none blocked), PLAY AGAIN clicked for real, and tutorial chapter 4 to step 4.15. `npm run check`: all 24 pass (3 new checks). `dist-web` rebuilt: **Netlify and itch.io need a new upload.**
- Not checked: 3 players, a shared victory and the built version on screen (the tests cover the numbers), Safari/Firefox/iPad.

## Auction on the left side, gold options and a TEST menu (10 Dec 2026, asked and approved by Lars)

**The auction** (`js/pb/auction_view.js`, written as one separate part so it can move to Boca Raton later):
- No more window over the board. During an auction the left side shows only the names and character cards, and under them:
  1. each player's gold (only if the match shows gold during auctions),
  2. each player's buttons **+1 Au, +3 Au, +5 Au, PASS**. Only the bidder whose turn it is has lit buttons; a raise they cannot afford is dark and crossed out; a player who has passed shows **OUT** and a grey card; the highest bidder's card has a gold frame,
  3. the texts: "LUXURY AUCTION · ROUND 1", the card's name and points, "HIGHEST BID: 7 Au · PLAYER 2" (or "NO BID YET · THE LOWEST BID IS 1 Au"), and whose turn it is,
  4. the auctioned card, large (800 px).
- The Property Auction uses the same layout.

**Lars's decisions (10 Dec 2026):**
- The button says **PASS**, not FOLD: the printed rulebook and the tutorial say "pass".
- With gold hidden, a raise a player cannot afford is still switched off (this shows the others a little).
- **Gold on screen** (`js/pb/options.js`, two tick boxes in the party menu, both off by default, saved under the key `palm_beach_options_v1`):
  - default: gold is shown while cards are flipped and **hidden during auctions**,
  - SHOW GOLD DURING AUCTIONS: always shown,
  - NEVER SHOW GOLD: never shown (the panel shows "?"). Ticking one unticks the other.
  - This replaces decision 2 in `PLAN.md` ("Gold is open in the web version"): Lars to update `PLAN.md`, or tell Claude Code to.
- The tutorial always shows gold, also during auctions. Its bubble texts are unchanged; `TUTORIAL_SCRIPT.md` names the new buttons.

**TEST menu** (`js/pb/test_menu.js`): a small orange TEST button in the top line, **only on localhost** (never created on Netlify or itch.io, never in the tutorial). FINISH THIS ROUND (plays on to the next auction), JUMP TO ROUND 8, FINISH THE GAME (to GAME OVER), +50 Au TO EVERYONE. The first three play by the real rules with a stand-in player, at full speed and without animations. The old Boca GOD MODE CONSOLE is still in the code but does nothing on the Palm Beach table.

**Checked in the browser:** dev: a 4-player auction with real clicks (bid, pass, OUT, win, panels come back), the party menu tick boxes, the TEST menu to GAME OVER, tutorial chapters 2, 3 and 4 played to the last bubble. Built version: the auction with the gold line on, and the GAME OVER screen. `npm run check`: all 24 pass (3 new checks). `dist-web` rebuilt: **Netlify and itch.io need a new upload.**
**Not checked:** 2, 3 and 5 players on screen (the layout test covers the positions), NEVER SHOW GOLD on screen, the Property Auction on screen with real clicks, Safari/Firefox/iPad.

## HIDE / SHOW button for gold; TEST moved into the settings popup (10 Dec 2026, asked by Lars)

- **Gold:** the two tick boxes in the party menu are gone (and `js/pb/options.js` with them). Instead every player has a small **HIDE** button next to their gold, both in the panel and in the auction. Pressed, that player's gold shows "?" and the button says **SHOW**. Claude Code's choices, for Lars to confirm: one button per player (not one for everybody); all gold is shown when a match starts; a hidden player's turn line in the auction leaves out "YOU HAVE x Au"; the tutorial has no HIDE buttons. This replaces the "Gold on screen" part of the section above.
- **TEST:** the orange TEST button is no longer in the top line. It is in the settings popup (cogwheel), left of LEAVE MATCH, still only on localhost and not in the tutorial. The table is clean for screenshots.
- Checked in the browser (dev): HIDE and SHOW in a 4-player match, hidden gold in an auction, TEST from the settings popup (+50 Au and FINISH THIS ROUND). Not checked: 2, 3 and 5 players on screen, Safari/Firefox/iPad.

## Prestige on top on a gold plate (10 Dec 2026, asked by Lars)

In the player panels Prestige is now the first line under the Diamonds, on a gold plate with a blue border (as in the Boca Raton game), then Gold and Re-rolls. The HIDE / SHOW button has moved a little to the right, so there is space between the word GOLD and the button. Checked in the browser (dev, 4 players). Not checked: 2, 3 and 5 players, the built version.

## Palm Beach has its own local addresses (10 Dec 2026, asked by Lars)

So Palm Beach and Boca Raton never collide on the same computer (Boca keeps the standard 5173 / 4173):
- http://localhost:5273/ : the working version (`npm run dev:web`)
- http://localhost:4273/ : the built version from `dist-web` (`npm run preview:web`)
- http://localhost:4274/game/ : the built version in a subfolder, like itch.io (`node scripts/serve-subfolder.cjs`)

The numbers are fixed: if one is taken, the command stops with a message instead of moving to another number. All three show the same web edition. Older notes in this file that say 5173, 4173 or 4174 mean these.

## Auction: Prestige stays on screen, the highest bid large on the card (15 Dec 2026, asked by Lars)

- Under every character card during an auction: **Prestige** (the gold plate), then the gold with HIDE / SHOW, then the bid buttons.
- The texts are now: auction name, card name, whose turn it is, and right over the card **"HIGHEST BID · PLAYER 2"** (or "NO BID YET · THE LOWEST BID IS 1 Au").
- The amount is shown in big gold numbers on a dark plate **in the middle of the card** ("25 Au"). It **counts up** from the old bid to the new one (0.6 seconds) when somebody bids. No number is shown before the first bid.
- With 4 or 5 players the auctioned card is a little smaller than before, because the Prestige line takes room.
- Checked in the browser (dev, 2 players): Prestige and gold under the cards, the label, the number counting 1 → 6. Not checked on screen: 3, 4 and 5 players, the Property Auction, the tutorial's auction chapters, the built version.

## Auction: only "HIGHEST BID" over the card; Prestige box like Boca Raton (15 Dec 2026, asked by Lars)

- The three texts over the auctioned card are removed ("LUXURY AUCTION · ROUND 1", the card's name and points, "PLAYER 2: BID OR PASS..."). Only "HIGHEST BID · PLAYER 2" is left (before the first bid: "NO BID YET · THE LOWEST BID IS 1 Au"). Whose turn it is shows in the lit buttons and the yellow name.
- The amount on the card stands on its own: no plate, no frame. Gold numbers with a dark outline so they read on light and dark pictures.
- The Prestige box has the size and colour of the Boca Raton game: dark blue, white text, 62 px high, large number. This replaces the gold plate of 10 Dec. (Sizes measured from Lars's Boca screenshot; the Boca project itself was not opened.)
- Checked in the browser (dev, 2 players). Not checked on screen: 3, 4 and 5 players, the Property Auction, the tutorial's auction chapters, the built version.

## Spanish River Park is worth V = 5 Prestige Points in the digital game (15 Dec 2026, Lars's rule decision)

**The digital game now differs from the printed rulebook on purpose.** Lars wants to playtest it digitally first; the physical rulebook is updated later if it works.

| Property Card | Printed rulebook | Digital game |
|---|---|---|
| Mar-a-Lago | IV = 4 | IV = 4 (unchanged) |
| Gulf Stream Golf Course | III = 3 | III = 3 (unchanged) |
| Spanish River Park | II = 2 | **V = 5** |

- Rules: `js/rules/data.js` (and the old Boca-style list in `js/data.js`). The on-screen rules text follows by itself ("worth 3–5 Prestige Points", "Spanish River Park (5)").
- Pictures: the numeral is repainted from II to V on the Property Card (`public/assets/property_cards_front.webp`) and in the title of the Auction Map Card (`public/assets/auction_cards_front.webp`), with `scripts/edit-property-numeral.cjs`. The originals are in git history (commit e907618 and earlier). **Do not run that script again: it edits the pictures in place.**
- Tutorial chapter 4: step 4.10 now says "worth 5 Prestige Points" and step 4.15 "You have 8 Prestige Points and Roxana has 4". `TUTORIAL_SCRIPT.md` updated the same way.
- NOT changed: `docs/palm_beach/rules-palm-beach.md` and the rulebook PDF (they still say II = 2), and the print files in `assets_source/`.
- Checked: the V on the Property Card on the table (dev). Not checked on screen: the flipped Auction Map Card for Spanish River in a real game, tutorial chapter 4, the built version.

## Board game popup after GAME OVER, new banner photo (16 Dec 2026, asked by Lars)

- **Flow:** on the GAME OVER screen, PLAY AGAIN or PARTY MENU first opens the board game popup (Kickstarter, Steam). Closing it (X, CLOSE or a click outside) goes on to the new game or the party menu. Web edition only; the Steam editions go straight on. This replaces the earlier rule "the popup never opens by itself" (`SUPPORT_POPUP.md` point 6 updated).
- **Removed:** the quiet line "Liked it? It's a real board game" under GAME OVER.
- **New banner:** Lars's photo A6701567.JPG (the box standing behind the Palm Beach board), cut to 2560 x 1100 and saved as `public/assets/board_game_support_us.webp` (155 KB). The banner in the popup is a little taller than before (2560:1100 instead of 2560:900). The old banner is in `_to_delete/old_art/`.
- The THE BOARD GAME button in the party menu opens the same popup as before.
- Checked in the browser (dev): PLAY AGAIN -> popup -> CLOSE -> new match; PARTY MENU -> popup -> X -> party menu; no "Liked it?" line. Not checked: the built version, a small or phone-sized window, the tutorial's own end screen (it has no such buttons).

## Map cards lie in map order: Block West and Block East have their own places (17 Dec 2026, bug reported by Lars)

**The fault:** all 32 Block cards were shuffled as one pile, so a Block West picture (lagoon shore) could lie anywhere among the five Block places and the face-up map looked scrambled. It had been dealt that way since step 1.1; no recent update changed it (Claude Code checked the history of `js/rules/setup.js`).

**Now, every row from left to right:** Lagoon, Waterfront (Lagoon side), **Block West**, Block, Block, Block, **Block East**, Waterfront (Atlantic side), Atlantic. Rows 7 and 8: Lagoon, Waterfront, **Block West**, Waterfront, Atlantic. The counts fit exactly: 8 Block West (6 rows + rows 7 and 8), 18 Block, 6 Block East. Each kind is shuffled on its own, so which card lies in which row still changes every game. All three count as "Block" for rewards and for Eric's power.

- Code: `BLOCK_SIDES`, `blockSideAt()` and `side` on each Map Card in `js/rules/data.js`; three Block piles in `js/rules/setup.js`. New test in `tests/pb_setup_and_data.test.js` (40 games, every row in map order).
- **Claude Code's reading, for Lars to confirm:** rows 7 and 8 get a Block West (the counts point to it). The card backs on screen still all say BLOCK. `docs/palm_beach/rules-palm-beach.md` says only "sort by the type on their backs" and does not mention Block West / East: Lars may want to add it.
- Checked in the browser (dev): a whole table face up after JUMP TO ROUND 8 reads as one map. Not checked: the built version.

## New landmark: Boca Raton Mangroves, +2 Au (17 Dec 2026, Lars)

The Waterfront (Lagoon side) card with the square of mangroves (picture no. 41 in `map_cards_front.webp`) is now a +2 Au landmark **in the digital game only**; the printed card has no circle yet. Landmarks: 13 (9 × +2, 4 × +1).

- Picture: +2 circle copied from the Flagler Museum card by `scripts/add-landmark-circle.cjs` (edits in place: do not run again; the original is in git history).
- Data: `PRINTED_BONUS[41] = 2` in `js/rules/data.js`; the story in `js/landmarks.js`; "13 landmarks" in the rules text; added to `docs/palm_beach/landmark-lore.md` (marked digital only).
- Text (written by Claude Code, **for Lars to approve**): "Between the canal homes of north Boca Raton, squares of mangrove forest still stand along the Intracoastal Waterway. Protected by Florida law, they shelter wading birds and young fish and shield the shore from storm waves." Name "Boca Raton Mangroves" is a working name: no official name was found for the place (east of Sand Pine Park, Newcastle Street).
- Not changed: `docs/palm_beach/rules-palm-beach.md` still says 8 landmark cards with +2 (the printed game).
- Checked in the browser (dev): circle on the card, landmark box with the text. Not checked: the built version.

## Bonus circles in the board game's colours (17 Dec 2026, Lars)

- Landmark +1/+2: `#DC7314` (CMYK 0/60/100/12). Block +5: `#96141E` (CMYK 0/100/89/42). White numbers. All 22 circles in `public/assets/map_cards_front.webp` repainted by `scripts/recolor-bonus-circles.cjs` (run once; it refuses a second run).
- Lars approved the Boca Raton Mangroves text.
- Texts changed, **for Lars to approve:** tutorial 1.11 "Some cards hide a circle with extra gold. Try this one."; help line "Circle on a card: +5 (red), +2 or +1 (orange) Au extra, paid when the card is flipped."; rules text "A circle on a card shows extra gold, paid when the card is flipped: a red circle with +5 Au on the 9 Block Bonus Cards, an orange circle with +2 Au or +1 Au on the 13 landmarks."
- **New file for the Boca Raton work:** `docs/palm_beach/BONUS_CIRCLES_AND_MANGROVE_LANDMARK.md` (colours, the new landmark, and the steps). Boca Raton itself is not touched from this project.
- Not changed: `docs/palm_beach/rules-palm-beach.md` still says "yellow circle" and 8 landmark cards with +2.
- Checked in the browser (dev): the table face up with red and orange circles. Not checked: the built version.

## Compendium: Block Bonus page shows the game's own 9 cards (17 Dec 2026, bug reported by Lars)

- **The fault:** the page had Boca Raton's old list (`[2,10] [3,11,19,27,35] [5,13]`), so 4 of its 9 cards had no circle and were not bonus cards in the game. Now it reads the 9 cards from `js/rules/data.js` (2 Block West, 5 Block, 2 Block East), so it cannot differ from the game again.
- Text changed, **for Lars to approve:** "There are 9 Block Bonus Cards among the 32 Block cards. They are shown here by the column they lie in: Block West cards in column 3, Block East cards in column 7 and the others in columns 4–6. Each one shows a red +5 circle when it is flipped."
- **OPEN, waiting for Lars:** his photo of the printed cards seems to show three other +5 cards than the game's picture file. Claude Code's reading of the photo (labels from the Block card sheet): printed = W1, W8, B3, B4, B5, B14, B17, E1, E6; game = W1, W2, B5, B7, B14, B17, B18, E1, E6. So W2/B7/B18 in the game against W8/B3/B4 on the photo. Nothing changed until Lars points out the right nine.
- Checked in the browser (dev): the three columns hold 2, 5 and 2 cards. Not looked at on screen: the page itself.

## The nine Block Bonus Cards follow the printed cards (17 Dec 2026, Lars)

- Lars confirmed from the printed cards: **W1, W8 | B3, B4, B5, B14, B17 | E1, E6** (picture no. 2, 58 | 11, 12, 19, 52, 60 | 5, 45). The print files had three circles on the wrong cards (no. 10, 27, 61 instead of 58, 11, 12). `PLAN.md` ("Art") still lists the old nine: Lars's file.
- Picture: `scripts/move-block-bonus-circles.cjs` (run once) adds the red +5 to the three right cards and paints over the three wrong ones. **There is no art without the circle**, so those three corners are redrawn by hand; on the long white building (B7) a slightly darker patch can be seen close up. **Art wanted from Lars:** the three cards without a circle (MAP_BLOCK_WEST_02, MAP_BLOCK_18, MAP_BLOCK_11 in the print file names), 1024 × 1024 PNG like the others.
- Data: `PRINTED_BONUS` in `js/rules/data.js`, `bonusIndices` in `js/ui.js`, test, and section 3 of `docs/palm_beach/BONUS_CIRCLES_AND_MANGROVE_LANDMARK.md`. The new Compendium text (see the section above) is still waiting for Lars's approval.
- Checked in the browser (dev): the Compendium page shows 2 + 5 + 2 cards, all with +5. Not checked: the built version.

## The Boca Raton instruction file holds the full lists (17 Dec 2026, Lars)

`docs/palm_beach/BONUS_CIRCLES_AND_MANGROVE_LANDMARK.md` rewritten so it can be read on its own: the two colours, all 9 Block Bonus Cards and all 13 landmarks (card number, row/column, name, location, full text), how card numbers work, what changed on 17 Dec, and the steps for Boca Raton. New picture beside it: `bonus_and_landmark_cards.jpg` (the 22 cards with their numbers). The lists were taken from the game's own data, not typed by hand.

## GAME PACING: the ANIMATION SPEED setting now changes the Palm Beach table (17 Dec 2026, bug reported by Lars)

- **The fault:** the slider worked and was saved, but the Palm Beach animations had fixed times: the flying gold and Diamonds always took 0.9 s, and the card flip waited almost as long at every setting. So moving the slider changed very little.
- **Now** (`js/pb/effects.js`) each animation follows Boca Raton's own timings (`window.getDelay` in `js/main.js`, unchanged), INSTANT / VERY FAST / SNAPPY / RELAXED:
  - card flip: none / 80 / 140 / 250 ms (at INSTANT the card is simply face up, as in Boca)
  - flying gold, Diamonds and the won card: 50 / 180 / 350 / 700 ms
  - messages and pauses: 10% / 45% / 70% / 100% of their time; **a message always stays at least 0.45 s** (Claude Code's choice, so it can be seen at INSTANT: tell me if it should be shorter)
  - the die settling on its number follows DICE SPEED (it was a fixed 0.45 s wait)
- The source for "how Boca did it" was the Boca code kept in this project's first commit. The Boca Raton folder was not opened.
- Checked in the browser (dev), a real 2-player match, time from the click on a card to the next player's turn: about 0.2 s at INSTANT, 0.8 s at SNAPPY, 3–4 s at RELAXED. `npm run check`: all 24 pass.
- Not checked: the auction and the Diamond trade at each setting by eye, the tutorial, the built version. **For Lars to judge:** SNAPPY (the standard) is now faster than before; if it feels too quick, RELAXED is close to the old pace.

## Landmark card: stays open, tick box "CLOSE AUTOMATICALLY", countdown (17 Dec 2026, Lars's decision)

- **Default:** the landmark card stays open until a player closes it (CLOSE, or a click anywhere). The old 12-second limit in `js/pb/effects.js` is gone.
- **On the card:** a tick box "CLOSE AUTOMATICALLY" above the CLOSE button. Ticked: the button counts down, "CLOSE (3)", and the card closes. The choice is saved for later matches. CLOSE still closes at once.
- **To read one card anyway:** untick the box before it closes (the count stops), or hold the mouse over the card (the count stops while it is there; on a touch screen, while a finger is held on the card). Or switch it off in SETTINGS.
- **The time follows ANIMATION SPEED:** INSTANT 1 s, VERY FAST 2 s, SNAPPY 3 s, RELAXED 5 s (Claude Code's numbers: Lars asked for a time per setting; tell me if they should change).
- **Settings popup:** "Close Landmark Card Automatically" (off as standard) replaces "Close Landmark Card Manually". The Short / Medium / Long buttons (0.7 / 1.4 / 3 s) are removed.
- Saved under a new name (`landmarkAutoClose`), so everyone gets the new standard, also players who have played before.
- Code: `showLandmarkDossier` in `js/ui.js`, `getLandmarkInfoDuration` and the settings in `js/main.js`, `js/state.js`, `index.html`. The built-in console self-test (`runSettingsTimingSelfTests()`) follows the new card: 10 of 10 pass.
- Checked in the browser (dev), with the card opened by script in a 2-player match: stays open; tick gives "CLOSE (3)"; untick stops it; the mouse over the card stops the count; closes 3 s after the mouse leaves; 1 s at INSTANT; the switch in SETTINGS follows the tick box. `npm run check`: all 24 pass.
- Not checked: a landmark flipped by hand in a real match, the tutorial (a landmark there now waits for a click), a real touch screen, the built version.

## Landmark popup: a white box that grows out of the flipped card (17 Dec 2026, Lars's design)

- **The Map Card grows to 130%** where it lies (centred on itself). At the edges of the board it is kept inside the board, so a card in row 8 grows upwards.
- **A white box with the story grows out of the card**, and goes back into the card on closing: under the card in rows 1–4, over it in rows 5–8. 1150 wide, as tall as its text (about 700–800). The table behind is not dimmed.
- **In the box, text only:** LANDMARK (gold `#C99A0A`), the name (Original Surfer, green `#3F5B36`), the location (green `#5F7A4A`, without the word "Location:"), the description (black), then the tick box and the CLOSE button on one line. No "+2 Au BONUS" line: the circle is on the card.
- **Frame:** dark green, raised (lighter on top, darker below, a solid lower edge), round corners, drop shadow. Green CLOSE button in the same style.
- **Font:** `public/assets/fonts/original-surfer-regular.ttf` (56 kB), copied from Lars's computer. Free to use (SIL Open Font License 1.1, by Astigmatic).
- The greens and the darker gold are Claude Code's choices (the palette's vegetation greens and the game's gold `#F3C80D` were weak on white): **for Lars to judge.**
- The grow-out time follows ANIMATION SPEED (about 0.3 s at SNAPPY). The game goes on as soon as the box starts to close.
- Ticking "CLOSE AUTOMATICALLY" starts the count at once, although the mouse is over the box just then; after that the mouse over the box stops the count as before.
- Code: `showLandmarkDossier` / `dismissLandmarkDossier` in `js/ui.js`, styles ".lm-..." in `index.css`, `showLandmark(card, cardEl)` in `js/pb/effects.js`.
- Checked in the browser (dev), popup opened by script on real cards of a 2-player match: rows 1, 2, 5 and 8, the right edge (column 9), a real mouse click on the tick box (counts 3 s, closes, nothing left behind) and on CLOSE. `npm run check`: all 24 pass.
- Not checked: a landmark flipped by hand in a real match, the tutorial, the auction-map area in rows 7–8 beside a popup, a real touch screen, the built version (the font file there).

## The landmark popup is written down for Boca Raton (17 Dec 2026, asked by Lars)

- Lars tried the popup: "works perfect".
- `docs/palm_beach/BONUS_CIRCLES_AND_MANGROVE_LANDMARK.md` has a new **section 8, "The landmark popup and its settings"**: what the player sees, the box, closing and the countdown, the settings panel, the font, the complete code (`js/ui.js`, `index.css`, `index.html`, `js/main.js`, `js/state.js`), and a list of what is different in Boca Raton and what to check there. Two pictures: `landmark_popup_under_the_card.jpg`, `landmark_popup_over_the_card.jpg`.
- Two small changes so the same code fits Boca's board: the click catcher is now a very large area (was the exact size of the Palm Beach table), and the popup finds the card by the cell's id when the caller does not pass the card. Checked in the browser (dev): popup under and over the card, a click point in two corners of the screen lands on the catcher. `npm run check`: all 24 pass.
- Boca Raton itself is not touched from this project; the code has only been run in Palm Beach.

## New Map Card backs and the 120 % card under the mouse (17 Dec 2026, Lars's design from Boca Raton)

- Branch `feature/map-card-backs-and-hover` (not merged into main yet).
- **Backs:** `public/assets/pb_map_cards_back.webp` replaced with the finished picture from the Boca Raton project. Waterfront shows only a diamond; Block shows "+3 Au" and a white "+5?" circle. Same size and order, so no code changed.
- **Card under the mouse:** grows to 120 %, with no gold frame, no tint and no shadow, on top of its neighbours, the row frame and the Auction Map Card (`.pb-map-card.pb-clickable:hover` in `index.css`). The gold row frame is unchanged.
- **Texts:** nothing to change. The Palm Beach rules page, REWARDS sheet and tutorial already say 1 Diamond and 3 Au. "+3-8 Au" and "4 Au" are only in inherited Boca code and Boca screens that a Palm Beach player cannot open (the old board in `js/ui.js`, the old tutorial texts, the unused RULEBOOK popup in `index.html`).
- **Docs:** `docs/palm_beach/MAP_CARD_BACKS.md` (copy from Boca Raton, sections 4 to 7 rewritten for Palm Beach) with `card_backs/map_card_backs_three_versions.jpg`; `docs/ASSETS.md` updated.
- Checked in the browser (dev, 2-player match): the backs in all columns; the enlarged card in the middle, at all four edges, beside the Luxury Cards and over the Auction Map Card; one Waterfront and one Block card flipped (the turning card shows the new back, 1 Diamond and 3 + 5 Au paid). `npm run check`: all 24 pass.
- Not checked: the tutorial, rows 7 to 8 in a real round 7 or 8 (the cards there were made clickable by script), a touch screen, the built version, the Steam editions on screen.
- **Open question for Lars:** `docs/palm_beach/rules-palm-beach.md` line 70 says "the card back shows +4 Au for Boca Raton and a Diamond for Palm Beach". True for the old printed back, no longer for the digital one. Rules files are Lars's to change.

## The auction view is written down for Boca Raton (17 Dec 2026, asked by Lars)

- Lars tried the new backs and the 120 % card on localhost: "looks great". He wants Boca Raton to show its auctions the Palm Beach way.
- New: `docs/palm_beach/AUCTION_VIEW.md` (what is on screen, the buttons, the order of events, measurements, where the code is, and section 7 "For Boca Raton" with five questions for Lars), the picture `auction_view.jpg` (cut from Lars's screenshot), and `AUCTION_VIEW_BOCA_PROMPT.md` (the prompt to give a Boca Raton session).
- No code changed. Boca Raton itself is not touched from this project.
