// Palm Beach table: where everything lies (PLAN.md, "Table layout", Lars's decisions 25 Nov 2026).
// Pure numbers, no screen code, so the layout can be tested without a browser.
// All positions are pixels on the fixed 3840 x 2160 canvas (absolute layout rule, DESIGN_RECIPE.md).

export const CARD = 250;                    // every Map, Luxury and Property Card is 250 x 250 on the table
export const BOARD_WIDTH = 9 * CARD;        // 2250
export const BOARD_HEIGHT = 8 * CARD;       // 2000

// Rows 7 and 8 have 5 cards: Lagoon, Waterfront, Block ... Waterfront, Atlantic.
// The four missing Blocks (columns 3-6) leave room for the Auction Map Card.
const SHORT_ROW_COLUMNS = [0, 1, 2, 7, 8];

/** Position of a Map Card inside the board (the board's top-left corner is 0, 0). */
export function mapCardPosition(card, rowLength) {
    const column = rowLength === 5 ? SHORT_ROW_COLUMNS[card.position] : card.position;
    return { left: column * CARD, top: (card.row - 1) * CARD, column };
}

/** The Auction Map Card: at the end of rows 7 and 8, in the space of the four missing Block cards (1000 x 500). */
export const AUCTION_MAP = Object.freeze({ left: 3 * CARD, top: 6 * CARD, width: 4 * CARD, height: 2 * CARD });

/** The 3 Property Cards lie on the Auction Map Card, side by side. Positions inside the board. */
export function propertyCardPosition(index) {
    const gap = 25;
    const first = AUCTION_MAP.left + (AUCTION_MAP.width - (3 * CARD + 2 * gap)) / 2;       // centred: 100 px from the card's edge
    return { left: first + index * (CARD + gap), top: AUCTION_MAP.top + 100 };
}

// Luxury Cards: one face-down card to the right of each row, in the right sidebar (430 px wide).
// Rows 4 and 6 have two cards stacked: the lower card shows a little to the right of the top card,
// and the top card carries the number 2.
export const LUXURY_COLUMN = Object.freeze({ left: 78, boardTop: 160, stackOffset: 26 });

/**
 * Position of a Luxury Card inside the right sidebar.
 * @param {number} round      1-8
 * @param {number} indexInRow 0 = the card auctioned first (on top), 1 = the second card (underneath)
 */
export function luxuryCardPosition(round, indexInRow) {
    return {
        left: LUXURY_COLUMN.left + indexInRow * LUXURY_COLUMN.stackOffset,
        top: LUXURY_COLUMN.boardTop + (round - 1) * CARD,
        zIndex: indexInRow === 0 ? 2 : 1
    };
}

// ---- Where each picture sits in its sprite sheet (background-position in pixels) ----------------

/** Map Card front: public/assets/map_cards_front.webp, 8 x 8 cards of 250 px. */
export function mapFrontSprite(spriteIndex) {
    return { x: -(spriteIndex % 8) * CARD, y: -Math.floor(spriteIndex / 8) * CARD, size: '2000px 2000px' };
}

/** Map Card back: public/assets/pb_map_cards_back.webp, 5 backs in a row. */
const BACK_ORDER = ['LAGOON', 'WF_LAGOON', 'BLOCK', 'WF_ATLANTIC', 'ATLANTIC'];
export function mapBackSprite(deck) {
    const index = BACK_ORDER.indexOf(deck);
    if (index < 0) throw new Error(`Unknown card back: ${deck}`);
    return { x: -index * CARD, y: 0, size: '1250px 250px' };
}

/** Luxury Card front: public/assets/luxury_cards_front.webp, 3 columns (1, 2, 3 points) of 250 px cards. */
export function luxuryFrontSprite(spriteIndex) {
    let col = 0, row = spriteIndex;
    if (spriteIndex > 11) { col = 2; row = spriteIndex - 12; } else if (spriteIndex > 4) { col = 1; row = spriteIndex - 5; }
    return { x: -col * CARD, y: -row * CARD, size: '750px 1750px' };
}

/** Property Card front: public/assets/property_cards_front.webp: Spanish River, Gulf Stream, Mar-a-Lago. */
const PROPERTY_ORDER = ['SPANISH_RIVER', 'GULF_STREAM', 'MAR_A_LAGO'];
export function propertyFrontSprite(propertyId) {
    return { x: -PROPERTY_ORDER.indexOf(propertyId) * CARD, y: 0, size: '750px 250px' };
}

/** Auction Map Card front: public/assets/auction_cards_front.webp: Mar-a-Lago, Gulf Stream, Spanish River (1000 x 500 each). */
const AUCTION_MAP_ORDER = ['MAR_A_LAGO', 'GULF_STREAM', 'SPANISH_RIVER'];
export function auctionMapFrontSprite(propertyId) {
    return { x: 0, y: -AUCTION_MAP_ORDER.indexOf(propertyId) * 500, size: '1000px 1500px' };
}

/** The order the 3 Property Cards lie in on the table: highest first (IV, III, II). */
export const PROPERTY_TABLE_ORDER = Object.freeze(['MAR_A_LAGO', 'GULF_STREAM', 'SPANISH_RIVER']);

// ---- Player panels (left side of the table, 1150 px wide) ---------------------------------------
// One panel per player, side by side in seating order. From top to bottom: name, character card,
// Diamonds (under the character card: Lars's decision), gold / Prestige Points / re-rolls, cards won.

/** Sizes and positions of the player panels for this number of players. Positions inside the left sidebar. */
export function panelLayout(playerCount) {
    const wide = playerCount <= 4;
    const width = wide ? 265 : 214;
    const gap = wide ? 19 : 12;
    const cardHeight = Math.round(width * 1200 / 700);       // character cards are 700 x 1200
    const nameHeight = 60;
    const cardTop = nameHeight + 10;
    const diamondsTop = cardTop + cardHeight + 14;
    const statsTop = diamondsTop + 78;
    const statRow = 58;
    const prestigeRow = 70;                                    // the Prestige box is taller than the other lines, as in Boca Raton
    const wonTop = statsTop + prestigeRow + 2 * statRow + 16;
    // Cards won (Lars, 25 Nov 2026): shown in true size (250 px, like the cards on the table and like Boca Raton),
    // one under the other. Up to 5 lie fully visible; with more than 5 they overlap, as in Boca: the first card
    // lies on top and each later card shows its lower part.
    const wonSize = Math.min(CARD, width);                     // 250 px; a little smaller only in the narrow 5-player panels
    const wonGap = 8;
    const top = 16;
    const hostTop = 16;                                         // #left-panel-cards starts 16 px below the top of the table
    const wonRoom = 2160 - 16 - hostTop - top - wonTop;        // from the first won card down to 16 px above the bottom of the table
    return {
        width, gap, top, hostTop, nameHeight, cardTop, cardHeight, diamondsTop, statsTop, statRow, prestigeRow, wonTop, wonSize, wonGap, wonRoom,
        left: (seat) => seat * (width + gap),        // inside #left-panel-cards (1118 px wide, 16 px from the screen edge)
        /** Position of the n-th won card (0, 1, 2, ...) of "total" cards, inside the panel. */
        wonCard: (n, total) => {
            const full = wonSize + wonGap;
            const step = total <= 1 ? 0 : Math.min(full, (wonRoom - wonSize) / (total - 1));
            return { left: Math.round((width - wonSize) / 2), top: wonTop + Math.round(n * step), zIndex: total - n };
        }
    };
}

/** Character card picture: public/assets/character_cards_print.webp, 5 x 2 cards. Scaled to the panel width. */
export function characterSprite(slot, width, height) {
    return { x: -(slot % 5) * width, y: -Math.floor(slot / 5) * height, size: `${5 * width}px ${2 * height}px` };
}

/** Scales a 250 px sprite position down to a thumbnail of "size" px. */
export function scaleSprite(sprite, size) {
    const f = size / CARD;
    const [w, h] = sprite.size.split(' ').map(v => parseFloat(v) * f);
    return { x: sprite.x * f, y: sprite.y * f, size: `${w}px ${h}px` };
}

// ---- Tutorial (step 2.2): where the bubble stands -------------------------------------------------------

export const CANVAS = Object.freeze({ width: 3840, height: 2160 });

/**
 * Places the tutorial bubble beside the thing it points at, inside the table and without covering that thing.
 * The bubble stands below its target if there is room (else above, right, left); a tall target (a player panel) gets it to the right.
 * @param {{left: number, top: number, width: number, height: number}|null} target  in table pixels; null = nothing to point at
 * @param {{width: number, height: number}} size  the bubble's size
 * @param {string|null} [prefer]  'right', 'left', 'below' or 'above': tried first
 */
export function tutorBubblePosition(target, size, prefer = null) {
    const gap = 40;
    const edge = 20;
    const clamp = (v, max) => Math.round(Math.max(edge, Math.min(v, max - edge)));
    const maxLeft = CANVAS.width - size.width;
    const maxTop = CANVAS.height - size.height;
    if (!target) return { left: Math.round(maxLeft / 2), top: 420, side: 'none' };

    const midLeft = clamp(target.left + target.width / 2 - size.width / 2, maxLeft);
    const midTop = clamp(target.top + target.height / 2 - size.height / 2, maxTop);
    const places = {
        right: { left: target.left + target.width + gap, top: midTop },
        left: { left: target.left - gap - size.width, top: midTop },
        below: { left: midLeft, top: target.top + target.height + gap },
        above: { left: midLeft, top: target.top - gap - size.height }
    };
    const fits = (p) => p.left >= edge && p.left <= maxLeft - edge && p.top >= edge && p.top <= maxTop - edge;
    // Below is the first choice: a bubble beside a card would hide the other cards of the row being played.
    const tall = target.height > 2 * target.width;
    const order = tall ? ['right', 'left', 'below', 'above'] : ['below', 'above', 'right', 'left'];
    if (prefer && places[prefer]) order.unshift(prefer);       // a lesson step may ask for a side
    const side = order.find(s => fits(places[s]));
    if (!side) return { left: Math.round(maxLeft / 2), top: edge, side: 'none' };
    return { left: Math.round(places[side].left), top: Math.round(places[side].top), side };
}
