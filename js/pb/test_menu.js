// Palm Beach TEST menu: shortcuts for trying the game without playing every card (asked by Lars, 10 Dec 2026).
// It exists ONLY on the maker's own computer (localhost): on the live site the button is never created.
// The shortcuts play by the real rules: a simple stand-in player answers the game's questions at full speed
// and the animations are skipped, until the chosen moment is reached.

/** True on a local development address only. */
export function isLocalTestHost(hostname) {
    const h = String(hostname || '').toLowerCase();
    return h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h === '::1' || h.endsWith('.localhost');
}

export const TEST_ACTIONS = Object.freeze([
    { id: 'AUCTION', label: 'FINISH THIS ROUND', hint: 'plays on by itself to the next auction' },
    { id: 'ROUND_8', label: 'JUMP TO ROUND 8', hint: 'plays rounds by itself up to the last one' },
    { id: 'GAME_OVER', label: 'FINISH THE GAME', hint: 'plays the rest by itself, to GAME OVER' },
    { id: 'GOLD', label: '+50 Au TO EVERYONE', hint: 'for trying the auctions' }
]);

/** The stand-in player's answer to one question from the rules engine. */
export function testAnswer(request, game) {
    switch (request.type) {
        case 'CHOOSE_CARD': {
            const row = game.rows[request.round - 1];
            const prefer = ['WATERFRONT', 'LAGOON', 'ATLANTIC', 'BLOCK'];
            const options = request.options.map(id => row.find(c => c.id === id));
            return options.sort((a, b) => prefer.indexOf(a.type) - prefer.indexOf(b.type))[0].id;
        }
        case 'REROLL': return true;
        case 'BID': {
            const limit = request.kind === 'PROPERTY' ? request.maxBid : request.card.points * (3 + game.round);
            return request.minBid <= Math.min(limit, request.maxBid) ? { action: 'BID', amount: request.minBid } : { action: 'PASS' };
        }
        case 'CHOOSE_LUXURY_PEEK': return request.options.slice(0, request.count);
        default: return true;
    }
}

/** "+50 Au TO EVERYONE": the one shortcut that is not played by the rules. The match stats count it as collected gold. */
export function giveTestGold(game, stats, amount = 50) {
    game.players.forEach(p => { p.gold += amount; });
    if (stats) stats.players.forEach(s => { s.otherGold += amount; });
}

/** Does the fast-forward stop at this event? The end of the game always stops it. */
export function stopsFastForward(until, e) {
    if (e.type === 'GAME_OVER') return true;
    if (until === 'AUCTION') return e.type === 'AUCTION_START';
    if (until === 'ROUND_8') return e.type === 'ROUND_START' && e.round >= 8;
    return false;
}

export function closeTestMenu(doc = document) {
    doc.getElementById('pb-test-layer')?.remove();
}

export function removeTestButton(doc = document) {
    closeTestMenu(doc);
    const open = doc.getElementById('pb-test-btn');
    if (open) { open.classList.add('hidden'); open.onclick = null; }
}

/** Shows the TEST button in the settings popup (local computer only): the table itself stays clean for screenshots.
 *  A click closes the settings and opens the menu. */
export function ensureTestButton(onPick, doc = document, hostname = (typeof location !== 'undefined' ? location.hostname : '')) {
    removeTestButton(doc);
    const open = doc.getElementById('pb-test-btn');
    const wrapper = doc.getElementById('board-wrapper');
    if (!open || !wrapper || !isLocalTestHost(hostname)) return false;
    open.classList.remove('hidden');
    open.onclick = () => {
        closeTestMenu(doc);
        const settings = doc.getElementById('unified-settings-modal');
        if (settings && !settings.classList.contains('hidden')) doc.defaultView?.app?.toggleSettings?.();
        const layer = doc.createElement('div');
        layer.id = 'pb-test-layer';
        layer.onclick = (event) => { if (event.target === layer) closeTestMenu(doc); };
        const box = doc.createElement('div');
        box.id = 'pb-test';
        box.className = 'v2-panel';
        const title = doc.createElement('div');
        title.className = 'pb-test-title';
        title.textContent = 'TEST MENU · ONLY ON THIS COMPUTER';
        box.appendChild(title);
        TEST_ACTIONS.forEach((action, i) => {
            const b = doc.createElement('button');
            b.type = 'button';
            b.className = 'pb-test-action';
            b.dataset.action = action.id;
            b.style.top = `${170 + i * 150}px`;
            b.textContent = action.label;
            const hint = doc.createElement('span');
            hint.textContent = action.hint;
            b.appendChild(hint);
            b.onclick = () => { closeTestMenu(doc); onPick(action.id); };
            box.appendChild(b);
        });
        const close = doc.createElement('button');
        close.type = 'button';
        close.className = 'pb-test-close';
        close.textContent = 'CLOSE';
        close.onclick = () => closeTestMenu(doc);
        box.appendChild(close);
        layer.appendChild(box);
        wrapper.appendChild(layer);
    };
    return true;
}
