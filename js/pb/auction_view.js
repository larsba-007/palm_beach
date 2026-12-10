// Palm Beach table: the auction, on the left side of the table (Lars, 10 Dec 2026).
// While a card is auctioned the left side shows only the names and character cards (js/pb/panels.js),
// and this file draws the rest under them:
//   under every character card: that player's gold (if the match shows it) and the bid buttons
//                               +1 Au, +3 Au, +5 Au and PASS. Only the bidder whose turn it is has lit buttons.
//   under the buttons:          the auction's name, the card's name, the highest bid and whose turn it is
//   under that:                 the card that is auctioned, large.
// The rules of the auction are in js/rules/auction.js; this file only shows and asks.
// It is written as one separate part so the same auction can be moved to Boca Raton later.
// Everything is placed with absolute pixels inside the scaled table (3840 x 2160 canvas).

import { LUXURY_CARD_SPRITE_URL, PROPERTY_SPRITE_URL } from '../data.js';
import { luxuryFrontSprite, propertyFrontSprite } from './layout.js';
import { auctionTitle, cardLine, highBidLine, bidTurnText, bidChoices } from './messages.js';
import { renderPalmBeachPanels, setPanelView, goldButton, goldText, goldHidden } from './panels.js';

// Sizes, in table pixels. The panel's own sizes (card, name) come from panelLayout() in layout.js.
export const AUCTION_LAYOUT = Object.freeze({
    goldTopGap: 12, goldHeight: 50, toggleWidth: 62,
    buttonHeight: 84, buttonGap: 10,
    infoGap: 28, titleHeight: 60, cardLineHeight: 46, amountHeight: 64, turnHeight: 46,
    cardGap: 14, cardSize: 800, hostWidth: 1117, hostBottom: 2128
});

/** Where the auction's parts lie under the character cards (used by the drawing and by the tests). */
export function auctionPlaces(L, showGold, A = AUCTION_LAYOUT) {
    const goldTop = L.cardTop + L.cardHeight + A.goldTopGap;
    const buttonsTop = showGold ? goldTop + A.goldHeight + 6 : goldTop + 4;
    const buttonsHeight = 4 * A.buttonHeight + 3 * A.buttonGap;
    const infoTop = L.top + buttonsTop + buttonsHeight + A.infoGap;            // in the host (#left-panel-cards)
    const cardTop = infoTop + A.titleHeight + A.cardLineHeight + A.amountHeight + A.turnHeight + A.cardGap;
    const cardSize = Math.min(A.cardSize, A.hostBottom - cardTop);
    return { goldTop, buttonsTop, buttonsHeight, infoTop, cardTop, cardSize, cardLeft: Math.round((A.hostWidth - cardSize) / 2) };
}

let current = null;     // the auction on screen: { kind, card, request, resolve }

function el(doc, className, text) {
    const e = doc.createElement('div');
    e.className = className;
    if (text !== undefined) e.textContent = text;
    return e;
}
function at(e, left, top, width, height) {
    e.style.position = 'absolute';
    e.style.left = `${left}px`;
    e.style.top = `${top}px`;
    if (width !== undefined) e.style.width = `${width}px`;
    if (height !== undefined) e.style.height = `${height}px`;
    return e;
}

/** Draws the auction under the freshly drawn panels. Called by renderPalmBeachPanels while an auction is open. */
function draw(game, doc, L) {
    if (!current) return;
    const A = AUCTION_LAYOUT;
    const host = doc.getElementById('left-panel-cards');
    const auction = game.auction?.state || null;
    const P = auctionPlaces(L, true);
    const request = current.request;
    const choices = request ? bidChoices(request) : bidChoices({ highBid: auction?.highBid || 0, highBidder: auction?.highBidder ?? null, minBid: 1, maxBid: 0 });

    for (const player of game.players) {
        const panel = doc.getElementById(`pb-panel-${player.id}`);
        if (!panel) continue;
        const isTurn = !!request && request.playerId === player.id;
        const isIn = !auction || auction.active.includes(player.id);
        const isHighest = !!auction && auction.highBidder === player.id;
        panel.classList.toggle('pb-panel-current', isTurn);
        panel.classList.toggle('pb-panel-highest', isHighest);
        panel.classList.toggle('pb-panel-out', !isIn);

        // The player's gold with its HIDE / SHOW button (no button in the tutorial: the gold line is centred there).
        const toggle = goldButton(game, player, doc);
        const gold = at(el(doc, 'pb-auction-gold', `${goldText(player)} Au`), 0, P.goldTop, toggle ? L.width - A.toggleWidth - 6 : L.width, A.goldHeight);
        gold.id = `pb-gold-${player.id}`;
        panel.appendChild(gold);
        if (toggle) { at(toggle, L.width - A.toggleWidth, P.goldTop + 8); panel.appendChild(toggle); }

        const group = at(el(doc, `pb-bid-group${isTurn ? ' pb-bid-group-turn' : ''}`), 0, P.buttonsTop, L.width, P.buttonsHeight);
        if (isTurn) group.id = 'pb-auction-buttons';       // the one set of buttons that can be clicked
        if (!isIn) {
            group.appendChild(at(el(doc, 'pb-bid-out', 'OUT'), 0, 0, L.width, P.buttonsHeight));
        } else {
            const answer = (value) => { const done = current?.resolve; if (isTurn && done) done(value); };
            choices.forEach((choice, i) => {
                const btn = doc.createElement('button');
                btn.type = 'button';
                btn.className = 'pb-bid-btn';
                at(btn, 0, i * (A.buttonHeight + A.buttonGap), L.width, A.buttonHeight);
                btn.textContent = choice.label;
                btn.disabled = !isTurn || !choice.enabled;
                btn.dataset.amount = String(choice.amount);
                btn.onclick = () => answer({ action: 'BID', amount: choice.amount });
                group.appendChild(btn);
            });
            const pass = doc.createElement('button');
            pass.type = 'button';
            pass.className = 'pb-bid-btn pb-bid-btn-pass';
            at(pass, 0, 3 * (A.buttonHeight + A.buttonGap), L.width, A.buttonHeight);
            pass.textContent = 'PASS';
            pass.disabled = !isTurn;
            pass.dataset.action = 'PASS';
            pass.onclick = () => answer({ action: 'PASS' });
            group.appendChild(pass);
        }
        panel.appendChild(group);
    }

    // Under the buttons: the texts and the card.
    const box = at(el(doc, ''), 0, P.infoTop, A.hostWidth, P.cardTop + P.cardSize - P.infoTop);
    box.id = 'pb-auction';
    let top = 0;
    box.appendChild(at(el(doc, 'pb-auction-title', auctionTitle(game, current.kind)), 0, top, A.hostWidth, A.titleHeight)); top += A.titleHeight;
    box.appendChild(at(el(doc, 'pb-auction-cardline', cardLine(current.card)), 0, top, A.hostWidth, A.cardLineHeight)); top += A.cardLineHeight;
    const amount = at(el(doc, 'pb-auction-amount', highBidLine(game, auction)), 0, top, A.hostWidth, A.amountHeight); top += A.amountHeight;
    amount.id = 'pb-auction-amount';
    box.appendChild(amount);
    const turn = at(el(doc, 'pb-auction-turn', request ? bidTurnText(game, request, !goldHidden(request.playerId)) : ''), 0, top, A.hostWidth, A.turnHeight);
    turn.id = 'pb-auction-turn';
    box.appendChild(turn);

    const picture = at(el(doc, 'pb-auction-card'), P.cardLeft, P.cardTop - P.infoTop, P.cardSize, P.cardSize);
    picture.id = 'pb-auction-card';
    const f = P.cardSize / 250;
    const sprite = current.kind === 'PROPERTY' ? propertyFrontSprite(current.card.id) : luxuryFrontSprite(current.card.spriteIndex);
    const [w, h] = sprite.size.split(' ').map(v => parseFloat(v) * f);
    picture.style.backgroundImage = `url('${current.kind === 'PROPERTY' ? PROPERTY_SPRITE_URL : LUXURY_CARD_SPRITE_URL}')`;
    picture.style.backgroundSize = `${w}px ${h}px`;
    picture.style.backgroundPosition = `${sprite.x * f}px ${sprite.y * f}px`;
    box.appendChild(picture);
    host.appendChild(box);
}

/** Starts showing the auction of this card. */
export function openAuction(game, kind, card, doc = document) {
    current = { kind, card, request: null, resolve: null };
    setPanelView({ auction: true, afterRender: draw });
    renderPalmBeachPanels(game, doc);
}

/** Shows the auction as it stands now (after a bid or a pass). */
export function updateAuction(game, doc = document) {
    if (current) renderPalmBeachPanels(game, doc);
}

/**
 * Asks the bidder whose turn it is. Returns { action: 'BID', amount } or { action: 'PASS' }.
 * The buttons raise the highest bid by 1, 3 or 5 Au (the Boca system); a raise the player cannot afford is switched off.
 */
export function askBid(request, game, doc = document) {
    if (!current || !doc.getElementById('left-panel-cards')) return Promise.resolve({ action: 'PASS' });
    return new Promise(resolve => {
        current.request = request;
        current.resolve = (value) => {
            if (!current) return;
            current.request = null;
            current.resolve = null;
            renderPalmBeachPanels(game, doc);       // the buttons go dark until the next bidder is asked
            resolve(value);
        };
        renderPalmBeachPanels(game, doc);
    });
}

/** Ends the auction view. The panels show only names and character cards until they are drawn again. */
export function closeAuction(doc = document) {
    current = null;
    setPanelView({ auction: false, afterRender: null });
    doc.getElementById('pb-auction')?.remove();
    doc.querySelectorAll('.pb-bid-group, .pb-auction-gold').forEach(e => e.remove());
    doc.querySelectorAll('.pb-panel-highest, .pb-panel-out').forEach(e => e.classList.remove('pb-panel-highest', 'pb-panel-out'));
}

/** Is an auction on screen now? */
export function auctionIsOpen() { return !!current; }
