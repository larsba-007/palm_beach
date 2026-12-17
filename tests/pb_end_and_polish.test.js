// Palm Beach step 1.6: final scoring screen, cheat sheet, the rules in the Compendium, leaving a match, sounds.
import fs from 'node:fs';
import { assert, R, check, newGame } from './pb_helpers.js';
import * as M from '../js/pb/messages.js';
import { palmBeachRules, palmBeachRulesHtml } from '../js/pb/rules_text.js';

console.log('Palm Beach: end of game and polish\n');

const lux = (name) => ({ ...R.LUXURY_CARDS.find(c => c.name === name) });

await check('Final scoring table: the winner first, then by Prestige Points; says how the game was decided', () => {
    const { game } = newGame(['ROXANA', 'FLAGLER', 'SKIP']);
    game.players[0].luxuryCards = [lux('Wine')];                       // 1
    game.players[1].luxuryCards = [lux('Rocket'), lux('Rings')];       // 5
    game.players[2].luxuryCards = [lux('Hotel')];                      // 3
    const t = M.finalScoreTable(R.finalScoring(game));
    assert.equal(t.title, 'P2 WINS');
    assert.equal(t.how, 'Most Prestige Points.');
    assert.deepEqual(t.rows.map(r => [r.place, r.name, r.prestige, r.isWinner]), [[1, 'P2', 5, true], [2, 'P3', 3, false], [3, 'P1', 1, false]]);
    assert.deepEqual(t.rows.map(r => [r.luxuryPoints, r.propertyPoints]), [[5, 0], [3, 0], [1, 0]]);
});

await check('Final scoring table: each tiebreaker step is explained in words', () => {
    const { game } = newGame(['ROXANA', 'FLAGLER', 'SKIP']);
    game.players[0].luxuryCards = [lux('Rocket'), lux('Hotel')];       // 6, 50 Au
    game.players[0].gold = 50;
    game.players[1].luxuryCards = [lux('Submarine')];                  // 3 + 3 = 6, holds the property (Gulf Stream)
    game.players[1].property = { ...R.PROPERTY_CARDS[1] };
    let t = M.finalScoreTable(R.finalScoring(game));
    assert.equal(t.title, 'P2 WINS');
    assert.match(t.how, /the tied player holding the Property Card wins/);
    assert.deepEqual(t.rows.map(r => r.name), ['P2', 'P1', 'P3'], 'the winner is listed first even with less gold');

    game.players[1].property = null;                                    // now 6 against 3: no tie
    game.players[1].luxuryCards.push(lux('Superyacht'));                // 6 against 6, no property
    game.players[1].gold = 9;
    t = M.finalScoreTable(R.finalScoring(game));
    assert.equal(t.title, 'P1 WINS');
    assert.match(t.how, /most gold left wins/);

    game.players[1].gold = 50;
    t = M.finalScoreTable(R.finalScoring(game));
    assert.equal(t.title, 'P1 & P2 SHARE THE VICTORY');
    assert.match(t.how, /the victory is shared/);
    assert.deepEqual(t.rows.map(r => r.place), [1, 1, 3]);
});

await check('Cheat sheet: the Palm Beach reward table, with numbers taken from the rules engine', () => {
    const sheet = M.cheatSheet();
    assert.deepEqual(sheet.table, [
        ['LAGOON', 'Roll 4–6', '8 Au'],
        ['ATLANTIC', 'Roll 3–6', '6 Au'],
        ['WATERFRONT', 'No roll', '1 Diamond'],
        ['BLOCK', 'No roll', '3 Au']
    ]);
    const text = sheet.lines.join(' ');
    assert.match(text, /\+5 \(red\), \+2 or \+1 \(orange\) Au extra/);
    assert.match(text, /4 Diamonds \(Mr\. Flagler 3\)/);
    assert.match(text, /lowest bid 1 Au, raise by at least 1 Au, never bid more than you have/);
    assert.match(text, /a tie goes to the Property Card, then to the most gold/);
    assert.ok(!/4 Au|row or column|Extra Turn|15 Au/.test(JSON.stringify(sheet)), 'no Boca Raton rule on the Palm Beach cheat sheet');
});

await check('Compendium rules are the Palm Beach rules, with no Boca Raton rule left', () => {
    const sections = palmBeachRules();
    assert.deepEqual(sections.map(s => s.heading), ['OBJECTIVE', 'A ROUND', 'MAP CARDS', 'DIAMONDS', 'RE-ROLLS', 'AUCTIONS', 'THE PROPERTY AUCTION', 'WINNING']);
    const text = JSON.stringify(sections);
    for (const must of ['Everyone starts with 5 Au', '8 rounds', 'lowest number starts the round', 'Roll 4–6. 8 Au', 'Roll 3–6. 6 Au', 'no roll. 1 Diamond', 'no roll. 3 Au',
        '4 Diamonds (Mr. Flagler: 3)', 'Rounds 4 and 6 have two cards', 'lowest bid is 1 Au', 'never bid more gold than you have', 'Mar-a-Lago (4 points)', 'Spanish River Park (5)', 'worth 3–5 Prestige Points']) {
        assert.ok(text.includes(must), `the rules say: ${must}`);
    }
    for (const boca of [/15 Au PILE/i, /buy the top card/i, /row and column/i, /Extra Turn/i, /WATERFRONT \(4 Au\)/i, /Visitor/i, /final Waterfront card/i]) {
        assert.ok(!boca.test(text), `Boca rule found: ${boca}`);
    }
    const html = palmBeachRulesHtml();
    assert.ok(html.includes('PROPERTY AUCTION') && !/<script/i.test(html));
    const ui = fs.readFileSync('js/ui.js', 'utf8');
    assert.match(ui, /tabName === 'RULES'\) \{[\s\S]{0,300}content = palmBeachRulesHtml\(\);/);
    assert.ok(!ui.includes('15 Au PILE'), 'the Boca rules text is gone from the Compendium');
});

await check('Compendium: Boca-only tabs are hidden, and the Block Bonus text matches Palm Beach', () => {
    const css = fs.readFileSync('index.css', 'utf8');
    assert.match(css, /#comp-tab-BOTS,\s*#comp-tab-PROFILE,\s*#comp-tab-LORE,\s*#setting-bot-turn-speed\s*\{\s*display:\s*none\s*!important/);
    const html = fs.readFileSync('index.html', 'utf8');
    assert.ok(html.includes('9 Block Bonus Cards</strong> among the 32 Block cards'));
    assert.ok(!html.includes('BONUS CARD COUNTS'), 'the Boca column counts are gone');
});

await check('Final screen and leaving: PLAY AGAIN and PARTY MENU, RESIGN returns to the menu, nothing is left on screen', () => {
    const end = fs.readFileSync('js/pb/end_screen.js', 'utf8');
    assert.match(end, /'PLAY AGAIN'[\s\S]{0,120}done\('AGAIN'\)/);
    assert.match(end, /'PARTY MENU'[\s\S]{0,120}done\('MENU'\)/);
    assert.ok(!/\.gold\s*[+\-]=|prestige\s*[+\-]=/.test(end), 'the screen only shows the scores');
    const match = fs.readFileSync('js/pb/match.js', 'utf8');
    assert.match(match, /case 'GAME_OVER': \{[\s\S]{0,800}await showFinalScreen\(game, \{ stats: finalStats\(stats, game\) \}\);\s*if \(isCurrent\(\)\) onFinished\(choice\);/);
    for (const cleaned of ['hideDice()', 'closeAuction()', 'closeFinalScreen()', 'closeCheatSheet()', 'frameRow(null)', "setStatus('', '')"]) {
        assert.ok(match.slice(match.indexOf('export function leavePalmBeachMatch')).includes(cleaned), `leaving a match runs ${cleaned}`);
    }
    const game = fs.readFileSync('js/game.js', 'utf8');
    assert.match(game, /export function confirmResign\(\) \{[\s\S]{0,260}if \(state\.pb\) \{[\s\S]{0,200}leavePalmBeachTable\(false\);\s*return;/);
    assert.match(game, /export function leavePalmBeachTable\(playAgain = false\) \{\s*if \(state\.pb && state\.pb\.closeTutorial\) state\.pb\.closeTutorial\(\);\s*leavePalmBeachMatch\(\);\s*state\.pb = null;/);
    assert.match(game, /onFinished: \(choice\) => \{[\s\S]{0,200}leavePalmBeachTable\(choice === 'AGAIN'\)/);
});

await check('After GAME OVER, PLAY AGAIN or PARTY MENU first shows the board game popup (web edition); closing it goes on', () => {
    const game = fs.readFileSync('js/game.js', 'utf8');
    assert.match(game, /const goOn = \(\) => \{ if \(state\.pb === thisMatch\) leavePalmBeachTable\(choice === 'AGAIN'\); \};/);
    assert.match(game, /if \(window\.GameConfig && window\.GameConfig\.isWeb && window\.app && window\.app\.showSupportModal\) window\.app\.showSupportModal\(goOn\);\s*else goOn\(\);/, 'the Steam editions go straight on');
    const main = fs.readFileSync('js/main.js', 'utf8');
    assert.match(main, /if \(!GameConfig\.isWeb \|\| !modal \|\| !list\) \{ if \(then\) then\(\); return; \}/, 'if the popup cannot be shown the player is never stuck');
    assert.match(main, /const then = app\._supportAfterClose;\s*app\._supportAfterClose = null;\s*if \(then\) then\(\);/, 'closing the popup goes on, once');
    // The quiet "Liked it?" link under GAME OVER is gone (Lars, 16 Dec 2026).
    const end = fs.readFileSync('js/pb/end_screen.js', 'utf8');
    assert.ok(!/boardGameLink|showSupportModal|pb-final-link/.test(end));
    assert.ok(!fs.readFileSync('index.css', 'utf8').includes('.pb-final-link'));
    assert.ok(!fs.readFileSync('js/support_links.js', 'utf8').includes('gameOverLink'));
});

await check('Sounds: round start, turn change, dice, flip, gold, bids, pass, win and the winner song', () => {
    const match = fs.readFileSync('js/pb/match.js', 'utf8');
    const effects = fs.readFileSync('js/pb/effects.js', 'utf8');
    const data = fs.readFileSync('js/data.js', 'utf8');
    const code = match + effects;
    for (const sound of ['the_gong', 'turn_switch', 'flip', 'bonus_card', 'gold_small', 'gold_large', 'auction_alert', 'bid', 'fold', 'win', 'winner_song']) {
        assert.ok(code.includes(`'${sound}'`), `${sound} is played`);
        assert.ok(new RegExp(`\\b${sound}:`).test(data), `${sound} exists in js/data.js`);
    }
    assert.ok(effects.includes('startDiceLoop') && effects.includes('stopDiceLoop'));
});

await check('Privacy: the font is hosted with the game, and the page fetches nothing from other servers by itself', () => {
    const html = fs.readFileSync('index.html', 'utf8');
    const css = fs.readFileSync('index.css', 'utf8');
    const noComments = (text) => text.replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
    assert.ok(!/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(noComments(html) + noComments(css)), 'no Google Fonts address is left');
    assert.ok(!/<script[^>]+type="importmap"/.test(html), 'no import map with remote addresses');
    assert.ok(!/<(script|link|img)[^>]+(src|href)="https?:\/\//.test(noComments(html)), 'no script, stylesheet or picture is loaded from another server');
    assert.equal([...css.matchAll(/@font-face\s*\{[^}]*font-family:\s*'Overpass'/g)].length, 2);
    assert.ok(css.includes('font-weight: 200 900;'), 'one variable font covers every weight the game uses (200, 400, 700, 900)');
    for (const file of ['overpass-latin.woff2', 'overpass-latin-ext.woff2']) {
        assert.ok(css.includes(`url('/assets/fonts/${file}')`), `${file} is used`);
        const bytes = fs.readFileSync(`public/assets/fonts/${file}`);
        assert.equal(bytes.toString('ascii', 0, 4), 'wOF2', `${file} is a WOFF2 font`);
        assert.ok(bytes.length > 20000 && bytes.length < 200000);
    }
});

await check('Match stats: rolls, gold, cards and Diamonds are counted from what happened; the lines are worked out at the end', async () => {
    const S = await import('../js/pb/stats.js');
    const { game } = newGame(['ROXANA', 'FLAGLER', 'SKIP']);
    const stats = S.createMatchStats(game, 1000);
    // P1 rolls 2 then re-rolls 6 on a Lagoon (8 Au), flips a Block (3 Au), wins a 2-point card for 9 Au.
    S.recordEvent(stats, { type: 'ROLL', playerId: 0, roll: 2 });
    S.recordEvent(stats, { type: 'REROLL', playerId: 0, roll: 6 });
    S.recordEvent(stats, { type: 'CARD_FLIPPED', playerId: 0, reward: { gold: 8, diamonds: 0 } });
    S.recordEvent(stats, { type: 'CARD_FLIPPED', playerId: 0, reward: { gold: 3, diamonds: 0 } });
    S.recordEvent(stats, { type: 'AUCTION_WON', playerId: 0, price: 9 });
    game.players[0].luxuryCards = [lux('Sports Car')];
    // P2 rolls a 3 and misses, flips a Waterfront (1 Diamond), collects 10 Au from a power.
    S.recordEvent(stats, { type: 'ROLL', playerId: 1, roll: 3 });
    S.recordEvent(stats, { type: 'FLIP_FAILED', playerId: 1, roll: 3 });
    S.recordEvent(stats, { type: 'CARD_FLIPPED', playerId: 1, reward: { gold: 0, diamonds: 1 } });
    S.recordEvent(stats, { type: 'CHARACTER_GOLD', playerId: 1, gold: 10 });
    game.players[1].property = R.PROPERTY_CARDS.find(c => c.id === 'SPANISH_RIVER');
    // P3 never rolls. Events without a player (ROUND_START) change nothing.
    S.recordEvent(stats, { type: 'ROUND_START', round: 1 });

    const end = S.finalStats(stats, game, 1000 + 109000);
    assert.equal(end.duration, '1M 49S');
    assert.deepEqual(end.byPlayer[0].lines, [
        ['AVG ROLL (LUCK):', '4.0'], ['TOTAL GOLD:', '16 AU'], ['GOLD/PRESTIGE:', '4.5 AU'],
        ['GOLD/MAPCARD:', '5.5 AU'], ['AVG LUXURY CARD:', '2.0 PTS'], ['DIAMONDS:', '0']]);
    assert.deepEqual(end.byPlayer[1].lines, [
        ['AVG ROLL (LUCK):', '3.0'], ['TOTAL GOLD:', '15 AU'], ['GOLD/PRESTIGE:', '0.0 AU'],
        ['GOLD/MAPCARD:', '0.0 AU'], ['AVG LUXURY CARD:', '–'], ['DIAMONDS:', '1']]);
    assert.equal(end.byPlayer[1].propertyName, 'Spanish River Park');
    assert.deepEqual(end.byPlayer[2].lines.map(l => l[1]), ['–', '5 AU', '–', '–', '–', '0'], 'nothing happened: dashes, never a division by zero');
    // Badges: most gold collected is RICH; highest and lowest average roll are LUCKY and BAD LUCK; no rolls, no luck badge.
    assert.deepEqual([0, 1, 2].map(id => end.byPlayer[id].badges), [['RICH', 'LUCKY'], ['BAD LUCK'], []]);
    assert.equal(S.durationText(3900000), '1H 5M');
});

await check('Match stats: nobody is LUCKY or BAD LUCK when all average rolls are equal, or only one player rolled', async () => {
    const S = await import('../js/pb/stats.js');
    const { game } = newGame(['ROXANA', 'FLAGLER']);
    let stats = S.createMatchStats(game, 0);
    S.recordEvent(stats, { type: 'ROLL', playerId: 0, roll: 4 });
    S.recordEvent(stats, { type: 'ROLL', playerId: 1, roll: 4 });
    assert.deepEqual(Object.values(S.finalStats(stats, game, 0).byPlayer).map(p => p.badges), [['RICH'], ['RICH']], 'equal gold: both are RICH');
    stats = S.createMatchStats(game, 0);
    S.recordEvent(stats, { type: 'ROLL', playerId: 0, roll: 6 });
    assert.ok(Object.values(S.finalStats(stats, game, 0).byPlayer).every(p => !p.badges.includes('LUCKY') && !p.badges.includes('BAD LUCK')));
});

await check('GAME OVER screen: a column per player with scores, stats and badges; the match counts every event', () => {
    const end = fs.readFileSync('js/pb/end_screen.js', 'utf8');
    for (const text of ["'GAME OVER'", 'GAME DURATION: ', "'PRESTIGE:'", "'PROPERTY:'", "'GOLD (END):'"]) assert.ok(end.includes(text), text);
    const match = fs.readFileSync('js/pb/match.js', 'utf8');
    assert.match(match, /const stats = createMatchStats\(game\);/);
    assert.match(match, /async function emit\(e\) \{\s*if \(!isCurrent\(\)\) return stopped\(\);\s*recordEvent\(stats, e\);/);
    assert.ok(!fs.readFileSync('js/pb/stats.js', 'utf8').includes('document'), 'the counting file never touches the screen');
});

console.log('\nAll end-of-game and polish checks passed.');
