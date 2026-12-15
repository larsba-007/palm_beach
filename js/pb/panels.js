// Palm Beach player panels: one per player on the left side of the table (step 1.3).
// Shows what the rules engine's game says: character card, Diamonds under the card, gold (open in the web
// version: Lars's decision), Prestige Points, re-rolls and the cards the player has won.

import { CHARACTER_SPRITE_PRINT_URL, LUXURY_CARD_SPRITE_URL, PROPERTY_SPRITE_URL } from '../data.js';
import { getCharacter } from '../rules/data.js';
import { diamondTradeCost } from '../rules/diamonds.js';
import { prestigeOf } from '../rules/scoring.js';
import { panelLayout, characterSprite, scaleSprite, luxuryFrontSprite, propertyFrontSprite } from './layout.js';

import { DIAMOND_URL } from '../pb_assets.js';
export { DIAMOND_URL };

// How the panels are drawn right now. During an auction (Lars, 10 Dec 2026) the left side is cleared except for
// the names and character cards, and the auction is drawn under them by js/pb/auction_view.js (afterRender).
const view = { goldButtons: true, auction: false, afterRender: null };

// Gold on screen (Lars, 10 Dec 2026): every player has a small HIDE button next to their gold. A click hides
// that player's gold ("?") and the button turns to SHOW. The choice lasts for the match, also through auctions.
const hiddenGold = new Set();
export const goldHidden = (playerId) => hiddenGold.has(playerId);
export function toggleGoldHidden(playerId) {
    if (!hiddenGold.delete(playerId)) hiddenGold.add(playerId);
    return hiddenGold.has(playerId);
}
export function resetGoldHidden() { hiddenGold.clear(); }
/** The gold as written on screen: the number, or "?" when that player has pressed HIDE. */
export const goldText = (player) => (hiddenGold.has(player.id) ? '?' : `${player.gold}`);

/** The HIDE / SHOW button of one player (null where the view has no such buttons: the tutorial). */
export function goldButton(game, player, doc) {
    if (!view.goldButtons) return null;
    const b = doc.createElement('button');
    b.type = 'button';
    b.className = 'pb-gold-toggle';
    b.id = `pb-gold-toggle-${player.id}`;
    b.textContent = hiddenGold.has(player.id) ? 'SHOW' : 'HIDE';
    b.title = hiddenGold.has(player.id) ? `Show ${player.name}'s gold` : `Hide ${player.name}'s gold`;
    b.onclick = () => { toggleGoldHidden(player.id); renderPalmBeachPanels(game, doc); };
    return b;
}
export function setPanelView(patch) { Object.assign(view, patch); }
export function getPanelView() { return { ...view }; }

function box(doc, className, { left = 0, top = 0, width, height }, text) {
    const el = doc.createElement('div');
    el.className = className;
    el.style.position = 'absolute';
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
    if (width !== undefined) el.style.width = `${width}px`;
    if (height !== undefined) el.style.height = `${height}px`;
    if (text !== undefined) el.textContent = String(text);
    return el;
}

function paint(el, url, sprite) {
    el.style.backgroundImage = `url('${url}')`;
    el.style.backgroundRepeat = 'no-repeat';
    el.style.backgroundSize = sprite.size;
    el.style.backgroundPosition = `${sprite.x}px ${sprite.y}px`;
}

/** What one panel shows, as plain values (used by the drawing below and by the tests). */
export function panelFacts(game, player) {
    const character = getCharacter(player.characterId);
    return {
        playerId: player.id,
        name: player.name,
        characterName: character.name,
        slot: character.slot,
        gold: player.gold,
        prestige: prestigeOf(player),
        rerolls: player.rerolls,
        diamonds: player.diamonds,
        diamondSlots: diamondTradeCost(player),      // 4, Mr. Flagler 3: the trade happens when all are filled
        isCurrent: game.currentPlayer === player.id,
        isStartPlayer: game.startPlayer === player.id,
        won: [
            ...(player.property ? [{ kind: 'PROPERTY', id: player.property.id, name: player.property.name, points: player.property.points }] : []),
            ...player.luxuryCards.map(c => ({ kind: 'LUXURY', id: c.id, name: c.name, points: c.points, spriteIndex: c.spriteIndex }))
        ]
    };
}

/** Draws all player panels. Call again whenever the game changes. */
export function renderPalmBeachPanels(game, doc = document) {
    const host = doc.getElementById('left-panel-cards');
    if (!host) throw new Error('The game screen is missing: cannot draw the player panels.');
    host.innerHTML = '';
    host.classList.add('pb-panels');

    const L = panelLayout(game.players.length);
    for (const player of game.players) {
        const f = panelFacts(game, player);
        const panel = box(doc, 'pb-panel', { left: L.left(player.id), top: L.top, width: L.width });
        panel.id = `pb-panel-${player.id}`;
        panel.dataset.playerId = String(player.id);
        if (f.isCurrent) panel.classList.add('pb-panel-current');
        if (f.isStartPlayer) panel.classList.add('pb-panel-start');

        panel.appendChild(box(doc, 'pb-panel-name', { top: 0, width: L.width, height: L.nameHeight }, f.name));

        const card = box(doc, 'pb-panel-card', { top: L.cardTop, width: L.width, height: L.cardHeight });
        card.title = `${f.characterName}: ${getCharacter(player.characterId).ability}`;
        paint(card, CHARACTER_SPRITE_PRINT_URL, characterSprite(f.slot, L.width, L.cardHeight));
        panel.appendChild(card);

        // During an auction only the name and the character card stay; the auction view fills in the rest.
        if (view.auction) { host.appendChild(panel); continue; }

        // Diamonds, under the character card. One place per Diamond needed for the trade; the filled ones are the player's.
        const diamondWidth = 56;
        const diamondGap = Math.min(10, Math.floor((L.width - f.diamondSlots * diamondWidth) / Math.max(1, f.diamondSlots - 1)));
        const rowWidth = f.diamondSlots * diamondWidth + (f.diamondSlots - 1) * diamondGap;
        const diamonds = box(doc, 'pb-panel-diamonds', { top: L.diamondsTop, width: L.width, height: 64 });
        diamonds.dataset.diamonds = String(f.diamonds);
        diamonds.title = `${f.diamonds} of ${f.diamondSlots} Diamonds`;
        for (let i = 0; i < f.diamondSlots; i++) {
            const d = box(doc, i < f.diamonds ? 'pb-diamond pb-diamond-held' : 'pb-diamond', {
                left: Math.round((L.width - rowWidth) / 2) + i * (diamondWidth + diamondGap), top: 12, width: diamondWidth, height: 40
            });
            d.style.backgroundImage = `url('${DIAMOND_URL}')`;
            diamonds.appendChild(d);
        }
        panel.appendChild(diamonds);

        const stats = [
            // Prestige first, in a dark blue box with white text, the size and colour of the Boca Raton game (Lars, 15 Dec 2026).
            ['Prestige', `${f.prestige}`, 'pb-stat-prestige', 'prestige'],
            ['Gold', goldText(player), 'pb-stat-gold', 'gold'],
            ['Re-rolls', `${f.rerolls}`, 'pb-stat-rerolls', 'rerolls']
        ];
        stats.forEach(([label, value, className, key], row) => {
            const top = row === 0 ? L.statsTop : L.statsTop + L.prestigeRow + (row - 1) * L.statRow;
            const rowHeight = key === 'prestige' ? 62 : L.statRow;
            if (key === 'prestige') panel.appendChild(box(doc, 'pb-stat-plate', { top, width: L.width, height: rowHeight }));
            panel.appendChild(box(doc, `pb-stat-label pb-stat-label-${key}`, { top, width: L.width, height: rowHeight }, label));
            const v = box(doc, `pb-stat-value ${className}`, { top, width: L.width, height: rowHeight }, value);
            v.id = `pb-${key}-${player.id}`;
            panel.appendChild(v);
            if (key === 'gold') {
                const toggle = goldButton(game, player, doc);
                if (toggle && value.length >= 3) v.style.fontSize = '34px';      // 100 Au or more: smaller, so it stays clear of the button
                if (toggle) { Object.assign(toggle.style, { left: '104px', width: '48px', fontSize: '15px', top: `${top + 13}px` }); panel.appendChild(toggle); }
            }
        });

        // Cards won, in true size: the Property Card first, then Luxury Cards in the order they were won.
        // More than 5 overlap (see panelLayout in layout.js).
        f.won.forEach((card, n) => {
            const pos = L.wonCard(n, f.won.length);
            const el = box(doc, 'pb-won-card', { left: pos.left, top: pos.top, width: L.wonSize, height: L.wonSize });
            el.style.zIndex = String(pos.zIndex);
            el.title = `${card.name}: ${card.points} Prestige Point${card.points === 1 ? '' : 's'}`;
            el.dataset.cardId = card.id;
            if (card.kind === 'PROPERTY') paint(el, PROPERTY_SPRITE_URL, scaleSprite(propertyFrontSprite(card.id), L.wonSize));
            else paint(el, LUXURY_CARD_SPRITE_URL, scaleSprite(luxuryFrontSprite(card.spriteIndex), L.wonSize));
            panel.appendChild(el);
        });

        host.appendChild(panel);
    }
    if (view.auction && view.afterRender) view.afterRender(game, doc, L);
}

export function clearPalmBeachPanels(doc = document) {
    const host = doc.getElementById('left-panel-cards');
    if (host) host.classList.remove('pb-panels');
}
