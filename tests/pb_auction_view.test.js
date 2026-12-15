// Palm Beach step 1.5: the auctions on screen. The auction rules are tested in pb_auctions_and_scoring.test.js;
// here: the bid buttons, the words in the auction window, and a whole game played through those buttons.
import fs from 'node:fs';
import { assert, R, check, newGame } from './pb_helpers.js';
import * as M from '../js/pb/messages.js';

console.log('Palm Beach: auctions on screen\n');

await check('Bid buttons use the Boca system: raise the highest bid by 1, 3 or 5 Au', () => {
    assert.deepEqual([...M.RAISE_STEPS], [1, 3, 5]);
    // Nobody has bid yet: the buttons are opening bids of 1, 3 and 5 Au.
    const first = M.bidChoices({ highBid: 0, highBidder: null, minBid: 1, maxBid: 20 });
    assert.deepEqual(first.map(c => [c.label, c.amount, c.enabled]), [['+1 Au', 1, true], ['+3 Au', 3, true], ['+5 Au', 5, true]]);
    // The highest bid is 7: the buttons bid 8, 10 and 12.
    const raise = M.bidChoices({ highBid: 7, highBidder: 2, minBid: 8, maxBid: 20 });
    assert.deepEqual(raise.map(c => [c.label, c.amount, c.hint]), [['+1 Au', 8, '8 Au'], ['+3 Au', 10, '10 Au'], ['+5 Au', 12, '12 Au']]);
    // Lars, 10 Dec 2026: the same simple labels for the first bid and for a raise.
    assert.ok(raise.every(c => c.amount >= 8), 'every raise is at least 1 Au more');
});

await check('A raise the player cannot afford is switched off: you can never bid more gold than you have', () => {
    const choices = M.bidChoices({ highBid: 7, highBidder: 2, minBid: 8, maxBid: 10 });
    assert.deepEqual(choices.map(c => c.enabled), [true, true, false]);
    const poor = M.bidChoices({ highBid: 0, highBidder: null, minBid: 1, maxBid: 2 });
    assert.deepEqual(poor.map(c => c.enabled), [true, false, false]);
    // Every amount a button offers is accepted by the rules, for any state of an auction.
    for (let gold = 1; gold <= 12; gold++) {
        for (let high = 0; high < gold; high++) {
            const auction = R.createAuction([0, 1]);
            if (high > 0) { R.placeBid(auction, 0, high, 99); } else { auction.turn = 1; }
            const request = { highBid: auction.highBid, highBidder: auction.highBidder, minBid: R.minimumBid(auction), maxBid: gold };
            for (const c of M.bidChoices(request).filter(x => x.enabled)) {
                const copy = structuredClone(auction);
                assert.doesNotThrow(() => R.placeBid(copy, 1, c.amount, gold), `gold ${gold}, highest ${high}, button ${c.label}`);
            }
        }
    }
});

await check('The auction window says what is auctioned, the highest bid, who is in and whose turn it is', () => {
    const { game } = newGame(['ROXANA', 'FLAGLER', 'BRIGHT_SHELL']);
    game.round = 3;
    assert.equal(M.auctionTitle(game, 'LUXURY'), 'LUXURY AUCTION · ROUND 3');
    assert.equal(M.auctionTitle(game, 'PROPERTY'), 'PROPERTY AUCTION');
    assert.equal(M.cardLine({ name: 'Rocket', points: 3 }), 'ROCKET · 3 PRESTIGE POINTS');
    assert.equal(M.cardLine({ name: 'Wine', points: 1 }), 'WINE · 1 PRESTIGE POINT');

    const auction = R.createAuction([2, 0, 1]);            // Bright Shell starts, then clockwise
    assert.deepEqual(M.highBidText(game, auction), { amount: 'NO BID YET', who: 'The lowest bid is 1 Au' });
    R.placeBid(auction, 2, 3, 5);
    R.passBid(auction, 0);
    assert.deepEqual(M.highBidText(game, auction), { amount: '3 Au', who: 'Highest bid: P3' });
    assert.deepEqual(M.bidderStatuses(game, auction).map(b => [b.name, b.status, b.isTurn]), [['P3', 'HIGHEST', false], ['P1', 'PASSED', false], ['P2', 'IN', true]]);
    assert.equal(M.bidTurnText(game, { playerId: 1, maxBid: 5 }), 'P2: BID OR PASS. YOU HAVE 5 Au.');
    // With gold hidden during auctions the line does not give the bidder's gold away.
    assert.equal(M.bidTurnText(game, { playerId: 1, maxBid: 5 }, false), 'P2: BID OR PASS.');
    assert.equal(M.highBidLine(game, auction), 'HIGHEST BID: 3 Au · P3');
    assert.equal(M.highBidLine(game, R.createAuction([0, 1])), 'NO BID YET · THE LOWEST BID IS 1 Au');
    assert.equal(M.highBidLine(game, null), 'NO BID YET · THE LOWEST BID IS 1 Au');
    // Over the card only "HIGHEST BID" and the name: the amount is shown in big numbers on the card (Lars, 15 Dec 2026).
    assert.equal(M.highBidLabel(game, auction), 'HIGHEST BID · P3');
    assert.equal(M.highBidLabel(game, null), 'NO BID YET · THE LOWEST BID IS 1 Au');
});

await check('Messages for a won card, an unsold card, a forced pass and the end of the game', () => {
    const { game } = newGame(['ROXANA', 'FLAGLER']);
    assert.equal(M.auctionWonText(game, { kind: 'LUXURY', playerId: 1, card: { name: 'Rocket' }, price: 12 }), 'P2 WINS THE ROCKET FOR 12 Au');
    assert.equal(M.auctionWonText(game, { kind: 'PROPERTY', playerId: 0, card: { name: 'Mar-a-Lago' }, price: 40 }), 'P1 WINS MAR-A-LAGO FOR 40 Au');
    assert.equal(M.auctionUnsoldText({ kind: 'LUXURY', card: { name: 'Wine' } }), 'NOBODY BID. THE WINE IS REMOVED FROM THE GAME.');
    assert.equal(M.auctionUnsoldText({ kind: 'PROPERTY', card: { name: 'Spanish River Park' } }), 'NOBODY BID. NO ONE GETS SPANISH RIVER PARK.');
    assert.equal(M.forcedPassText(game, 0), 'P1 CANNOT AFFORD A HIGHER BID AND PASSES');
    const one = M.gameOverText({ winners: [1], decidedBy: 'PROPERTY', scores: [{ name: 'P1', prestige: 6, gold: 9 }, { name: 'P2', prestige: 6, gold: 0 }] });
    assert.equal(one.title, 'P2 WINS');
    assert.match(one.text, /P1: 6 Prestige Points, 9 Au.*P2: 6 Prestige Points, 0 Au.*tie, won by the Property Card/);
    const shared = M.gameOverText({ winners: [0, 1], decidedBy: 'SHARED', scores: [{ name: 'P1', prestige: 6, gold: 9 }, { name: 'P2', prestige: 6, gold: 9 }] });
    assert.equal(shared.title, 'P1 & P2 WIN');
});

await check('200 whole games bid only through the buttons: every game ends properly and nobody ever overbids', async () => {
    let sold = 0, unsold = 0, properties = 0;
    for (let seed = 1; seed <= 200; seed++) {
        const dice = R.createRng(seed + 500);
        const players = 2 + (seed % 4);
        const characterIds = R.createRng(seed).shuffle(R.CHARACTERS.map(c => c.id)).slice(0, players);
        const { game, rng } = newGame(characterIds, { seed });
        const askPlayer = (request) => {
            if (request.type === 'CHOOSE_CARD') return request.options[dice.int(request.options.length)];
            if (request.type === 'REROLL') return true;
            if (request.type === 'CHOOSE_LUXURY_PEEK') return request.options.slice(0, request.count);
            if (request.type !== 'BID') return true;
            const buttons = M.bidChoices(request).filter(c => c.enabled);
            if (!buttons.length || dice.int(3) === 0) return { action: 'PASS' };
            return { action: 'BID', amount: buttons[dice.int(buttons.length)].amount };
        };
        const result = await R.playGame(game, askPlayer, { rng, emit: (e) => { if (e.type === 'BID') assert.ok(e.amount <= game.players[e.playerId].gold); } });
        assert.equal(game.phase, 'GAME_OVER');
        assert.ok(game.players.every(p => p.gold >= 0));
        assert.ok(result.winners.length >= 1);
        sold += game.players.reduce((n, p) => n + p.luxuryCards.filter(c => c.source === 'AUCTION').length, 0);
        unsold += game.unsoldLuxury.length;
        properties += game.players.some(p => p.property) ? 1 : 0;
        assert.equal(game.players.reduce((n, p) => n + p.luxuryCards.filter(c => c.source === 'AUCTION').length, 0) + game.unsoldLuxury.length, 10, 'ten Luxury Auctions');
    }
    assert.ok(sold > 1500 && properties > 150, 'most cards are sold when players use the buttons');
    console.log(`      (${sold} Luxury Cards sold, ${unsold} unsold, ${properties} of 200 Property Cards sold)`);
});

await check('The auction window is wired to the engine: it asks the bidder, and shows bids, passes, wins and unsold cards', () => {
    const match = fs.readFileSync('js/pb/match.js', 'utf8');
    assert.match(match, /case 'BID':[\s\S]{0,200}return askBid\(request, game\);/);
    for (const event of ['AUCTION_START', 'BID', 'PASS', 'AUCTION_WON', 'AUCTION_UNSOLD', 'AUCTION_MAP_FLIPPED', 'CHARACTER_GOLD']) {
        assert.ok(match.includes(`case '${event}'`), `shows ${event}`);
    }
    assert.ok(!/STEP 1\.5/i.test(match.replace(/\/\/.*$/gm, '')), 'no "comes in step 1.5" message is left on screen');
    const view = fs.readFileSync('js/pb/auction_view.js', 'utf8');
    assert.ok(!/\.gold\s*[+\-]=|placeBid|passBid/.test(view), 'the window decides nothing: paying and the bidding rules stay in the engine');
    assert.match(view, /btn\.disabled = !isTurn \|\| !choice\.enabled/, 'only the bidder whose turn it is has live buttons, and only for raises they can afford');
    const css = fs.readFileSync('index.css', 'utf8');
    for (const id of ['#pb-auction', '.pb-bid-btn', '.pb-bid-group-turn', '.pb-auction-gold', '.pb-bid-out']) assert.ok(css.includes(id), `${id} is styled`);
});

await check('The auction lies on the left side under the character cards: gold, buttons, texts, then the card; nothing overlaps or leaves the table', async () => {
    globalThis.window = globalThis.window || {};
    const { panelLayout } = await import('../js/pb/layout.js');
    const { auctionPlaces, AUCTION_LAYOUT: A } = await import('../js/pb/auction_view.js');
    for (const players of [2, 3, 4, 5]) {
        const L = panelLayout(players);
        for (const showGold of [true, false]) {
            const P = auctionPlaces(L, showGold);
            assert.ok(P.prestigeTop >= L.cardTop + L.cardHeight, 'the Prestige Points lie under the character card');
            assert.ok(P.goldTop >= P.prestigeTop + A.prestigeHeight, 'the gold lies under the Prestige Points');
            assert.ok(P.buttonsTop >= (showGold ? P.goldTop + A.goldHeight : L.cardTop + L.cardHeight), 'the buttons lie under the gold (or under the card when gold is hidden)');
            assert.ok(P.infoTop >= L.top + P.buttonsTop + P.buttonsHeight, 'the texts lie under the buttons');
            assert.ok(P.cardTop >= P.infoTop + A.titleHeight + A.cardLineHeight + A.amountHeight + A.turnHeight, 'the card lies under the texts');
            assert.ok(P.cardSize >= 600 && P.cardTop + P.cardSize <= A.hostBottom, `${players} players: the card fits above the bottom of the table`);
            assert.ok(P.cardLeft >= 0 && P.cardLeft + P.cardSize <= A.hostWidth);
        }
        assert.ok(auctionPlaces(L, false).buttonsTop < auctionPlaces(L, true).buttonsTop, 'without the gold line the buttons move up');
    }
    const view = fs.readFileSync('js/pb/auction_view.js', 'utf8');
    for (const label of ["'PASS'", "'OUT'"]) assert.ok(view.includes(label), label);
    assert.ok(!view.includes('FOLD'), 'the rulebook word is PASS');
    const panels = fs.readFileSync('js/pb/panels.js', 'utf8');
    assert.match(panels, /if \(view\.auction\) \{ host\.appendChild\(panel\); continue; \}/, 'during an auction the panels show only the name and the character card');
});

await check('The highest bid is shown large on the card and counts up when somebody bids', async () => {
    const { countingValue, AUCTION_LAYOUT: A } = await import('../js/pb/auction_view.js');
    assert.equal(countingValue(4, 9, 0), 4, 'starts at the old bid');
    assert.equal(countingValue(4, 9, A.countMs), 9, 'ends at the new bid');
    assert.equal(countingValue(4, 9, 99999), 9);
    let last = 4;
    for (let ms = 0; ms <= A.countMs; ms += 20) { const v = countingValue(4, 9, ms); assert.ok(v >= last && v <= 9, 'only ever counts up'); last = v; }
    assert.equal(countingValue(0, 1, A.countMs / 2), 0);
    assert.equal(countingValue(7, 7, 10), 7);
    const view = fs.readFileSync('js/pb/auction_view.js', 'utf8');
    assert.ok(view.includes("number.id = 'pb-auction-bid'") && view.includes('picture.appendChild(number)'), 'the number lies on the card');
    assert.ok(view.includes("prestige.id = `pb-prestige-${player.id}`"), 'Prestige Points stay on screen during the auction');
    assert.ok(fs.readFileSync('index.css', 'utf8').includes('.pb-auction-bid {'));
});

await check('Gold on screen: every player has a HIDE button next to their gold; pressed, the gold shows "?" and the button says SHOW', async () => {
    const P = await import('../js/pb/panels.js');
    const { game } = newGame(['ROXANA', 'FLAGLER']);
    P.resetGoldHidden();
    assert.deepEqual(game.players.map(p => P.goldText(p)), ['5', '5'], 'a new match shows all gold');
    assert.equal(P.toggleGoldHidden(1), true);
    assert.deepEqual(game.players.map(p => P.goldText(p)), ['5', '?'], 'only that player\'s gold is hidden');
    assert.equal(P.goldHidden(1), true);
    assert.equal(P.toggleGoldHidden(1), false, 'the same button shows it again');
    assert.equal(P.goldText(game.players[1]), '5');
    P.toggleGoldHidden(0); P.resetGoldHidden();
    assert.equal(P.goldHidden(0), false);
    const panels = fs.readFileSync('js/pb/panels.js', 'utf8');
    assert.match(panels, /b\.textContent = hiddenGold\.has\(player\.id\) \? 'SHOW' : 'HIDE';/);
    assert.match(panels, /if \(!view\.goldButtons\) return null;/);
    const view = fs.readFileSync('js/pb/auction_view.js', 'utf8');
    assert.ok(view.includes('goldButton(game, player, doc)') && view.includes('`${goldText(player)} Au`'), 'the same button and the same hiding during an auction');
    assert.match(view, /bidTurnText\(game, request, !goldHidden\(request\.playerId\)\)/, 'the turn line does not give hidden gold away');
    assert.match(fs.readFileSync('js/game.js', 'utf8'), /resetGoldHidden\(\);\s*setPanelView\(\{ goldButtons: true/);
    assert.match(fs.readFileSync('js/pb/tutorial_view.js', 'utf8'), /setPanelView\(\{ goldButtons: false/, 'the tutorial always shows gold and has no HIDE buttons');
    // The tick boxes in the party menu are gone (Lars, 10 Dec 2026).
    assert.ok(!fs.existsSync('js/pb/options.js'));
    assert.ok(!/pb-opt-|SHOW GOLD DURING AUCTIONS|NEVER SHOW GOLD/.test(fs.readFileSync('index.html', 'utf8')));
    assert.ok(fs.readFileSync('index.css', 'utf8').includes('.pb-gold-toggle {'));
});

await check('TEST menu: only on the maker\'s own computer; the shortcuts play by the rules to the chosen moment', async () => {
    const T = await import('../js/pb/test_menu.js');
    for (const host of ['localhost', '127.0.0.1', '[::1]', 'palm.localhost']) assert.equal(T.isLocalTestHost(host), true, host);
    for (const host of ['palmbeach.backhansgames.com', 'backhans-games.itch.io', 'html-classic.itch.zone', 'localhost.evil.com', '']) assert.equal(T.isLocalTestHost(host), false, host);
    assert.deepEqual(T.TEST_ACTIONS.map(a => a.id), ['AUCTION', 'ROUND_8', 'GAME_OVER', 'GOLD']);
    assert.equal(T.stopsFastForward('AUCTION', { type: 'AUCTION_START' }), true);
    assert.equal(T.stopsFastForward('AUCTION', { type: 'ROUND_START', round: 3 }), false);
    assert.equal(T.stopsFastForward('ROUND_8', { type: 'ROUND_START', round: 7 }), false);
    assert.equal(T.stopsFastForward('ROUND_8', { type: 'ROUND_START', round: 8 }), true);
    assert.equal(T.stopsFastForward('GAME_OVER', { type: 'AUCTION_START' }), false);
    for (const until of ['AUCTION', 'ROUND_8', 'GAME_OVER']) assert.equal(T.stopsFastForward(until, { type: 'GAME_OVER' }), true, 'the end of the game always stops it');
    // The stand-in player finishes whole games by the real rules.
    for (let seed = 1; seed <= 20; seed++) {
        const { game, rng } = newGame(['ROXANA', 'FLAGLER', 'ERIC', 'POST'], { seed });
        const result = await R.playGame(game, T.testAnswer, { rng });
        assert.ok(result.winners.length >= 1 && game.phase === 'GAME_OVER');
    }
    const { game } = newGame(['ROXANA', 'FLAGLER']);
    T.giveTestGold(game, null);
    assert.deepEqual(game.players.map(p => p.gold), [55, 55]);
    const match = fs.readFileSync('js/pb/match.js', 'utf8');
    assert.match(match, /if \(!guide\) ensureTestButton\(runTestAction\);/, 'never in the tutorial');
    assert.match(fs.readFileSync('js/pb/test_menu.js', 'utf8'), /if \(!open \|\| !wrapper \|\| !isLocalTestHost\(hostname\)\) return false;\s*open\.classList\.remove\('hidden'\);/, 'the button stays hidden on any other address');
    // The button sits in the settings popup, hidden until then: the table stays clean for screenshots.
    const html = fs.readFileSync('index.html', 'utf8');
    assert.match(html, /<button id="pb-test-btn" class="hidden /);
    assert.ok(html.indexOf('id="pb-test-btn"') > html.indexOf('id="unified-settings-modal"') && html.indexOf('id="pb-test-btn"') < html.indexOf('id="settings-version-info"'));
    assert.ok(!/#pb-test-btn[^{}]*\{/.test(fs.readFileSync('index.css', 'utf8')), 'no TEST button in the top line');
});

await check('After the Property Auction only the auctioned Property Card is left on the table, and none once it is won', async () => {
    globalThis.window = globalThis.window || {};
    const T = await import('../js/pb/table.js');
    const source = fs.readFileSync('js/pb/table.js', 'utf8');
    assert.match(source, /\(owned \|\| game\.propertyUnsold\) \? \[\] : \[game\.property\.id\]/);
    assert.ok(typeof T.renderPalmBeachTable === 'function');
});

console.log('\nAll auction-on-screen checks passed.');
