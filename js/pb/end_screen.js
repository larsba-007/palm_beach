// Palm Beach table: the final scoring screen and the cheat sheet (step 1.6).
// Placed with absolute pixels inside the scaled table (3840 x 2160 canvas). No rules here: the scores
// come from js/rules/scoring.js and the reward numbers from js/rules/data.js.

import { CHARACTER_SPRITE_PRINT_URL } from '../data.js';
import { getCharacter } from '../rules/data.js';
import { characterSprite } from './layout.js';
import { finalScoreTable, cheatSheet } from './messages.js';

function el(doc, className, text) {
    const e = doc.createElement('div');
    e.className = className;
    if (text !== undefined) e.textContent = String(text);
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
function button(doc, label, className, onclick) {
    const b = doc.createElement('button');
    b.type = 'button';
    b.className = className;
    b.textContent = label;
    b.onclick = onclick;
    return b;
}

// The GAME OVER screen is laid out like the Boca Raton one (Lars, 10 Dec 2026): one column per player in
// finishing order, with the large character card, the scores, the match stats and the badges.
const COLUMN = 520;                 // one player's column
const COLUMN_GAP = 60;
const CARD_W = 397, CARD_H = 680;   // the character card (700 x 1200 in the print file)
// Short names: the full ones ("Gulf Stream Golf Course") do not fit on the PROPERTY line.
const PROPERTY_SHORT = { MAR_A_LAGO: 'MAR-A-LAGO', GULF_STREAM: 'GULF STREAM', SPANISH_RIVER: 'SPANISH RIVER' };
const BADGE_CLASS = { 'RICH': 'pb-end-badge-good', 'LUCKY': 'pb-end-badge-good', 'BAD LUCK': 'pb-end-badge-bad' };

/**
 * Shows the final scoring. Returns a Promise with what the players chose: 'AGAIN' or 'MENU'.
 * @param {{boardGameLink?: string, buttons?: boolean, stats?: object}} [options]
 *   boardGameLink: text of the quiet link to the board game popup (web edition only)
 *   stats: the match numbers from finalStats() in js/pb/stats.js (duration, stat lines and badges)
 */
export function showFinalScreen(game, { boardGameLink = '', buttons = true, stats = null } = {}, doc = document) {
    const wrapper = doc.getElementById('board-wrapper');
    if (!wrapper) return Promise.resolve('MENU');
    doc.getElementById('pb-final-layer')?.remove();
    const table = finalScoreTable(game.result);
    const count = table.rows.length;

    const layer = el(doc, '');
    layer.id = 'pb-final-layer';
    layer.appendChild(at(el(doc, 'pb-end-title', 'GAME OVER'), 0, 50, 3840, 140));
    if (stats) layer.appendChild(at(el(doc, 'pb-end-duration', `GAME DURATION: ${stats.duration}`), 0, 200, 3840, 50));

    // buttons: false = the scores only (the tutorial ends the game with its own bubble).
    const statLines = stats ? 6 : 0;
    const statsHeight = stats ? 40 + statLines * 32 : 0;
    const badgesTop = 150 + 150 + CARD_H + 16 + 150 + (stats ? 16 + statsHeight : 0) + 20;
    const buttonsTop = badgesTop + 80;
    const height = buttons ? buttonsTop + 130 + 70 : badgesTop + 90;
    const width = Math.max(1900, count * COLUMN + (count - 1) * COLUMN_GAP + 240);
    const box = at(el(doc, 'v2-panel'), Math.round((3840 - width) / 2), 290, width, height);
    box.id = 'pb-final';

    box.appendChild(at(el(doc, 'pb-end-winner', table.title), 0, 36, width, 60));
    box.appendChild(at(el(doc, 'pb-end-how', table.how), 0, 96, width, 44));

    const firstLeft = Math.round((width - (count * COLUMN + (count - 1) * COLUMN_GAP)) / 2);
    table.rows.forEach((row, i) => {
        const left = firstLeft + i * (COLUMN + COLUMN_GAP);
        const column = at(el(doc, `pb-end-column${row.isWinner ? ' pb-end-is-winner' : ''}`), left, 150, COLUMN, badgesTop - 150 + 60);
        column.dataset.playerId = String(row.playerId);
        box.appendChild(column);

        column.appendChild(at(el(doc, 'pb-end-rank', `${row.isWinner ? '🏆 ' : ''}#${row.place}`), 0, 0, COLUMN, 76));
        column.appendChild(at(el(doc, 'pb-end-name', row.name), 0, 80, COLUMN, 50));

        const card = at(el(doc, 'pb-end-card'), Math.round((COLUMN - CARD_W) / 2), 150, CARD_W, CARD_H);
        const sprite = characterSprite(getCharacter(row.characterId).slot, CARD_W, CARD_H);
        card.style.backgroundImage = `url('${CHARACTER_SPRITE_PRINT_URL}')`;
        card.style.backgroundSize = sprite.size;
        card.style.backgroundPosition = `${sprite.x}px ${sprite.y}px`;
        column.appendChild(card);

        const mine = stats ? stats.byPlayer[row.playerId] : null;
        const property = mine && mine.propertyId ? (PROPERTY_SHORT[mine.propertyId] || mine.propertyName.toUpperCase()) : (row.hasProperty ? 'YES' : 'NO');
        const scores = at(el(doc, 'pb-end-box'), 0, 150 + CARD_H + 16, COLUMN, 150);
        [['PRESTIGE:', row.prestige, 'pb-end-prestige'], ['PROPERTY:', property, ''], ['GOLD (END):', row.gold, '']].forEach(([label, value, extra], n) => {
            scores.appendChild(at(el(doc, 'pb-end-score-label', label), 20, 18 + n * 38, 300, 38));
            scores.appendChild(at(el(doc, `pb-end-score-value ${extra}`, value), 190, 18 + n * 38, COLUMN - 210, 38));
        });
        column.appendChild(scores);

        if (mine) {
            const box2 = at(el(doc, 'pb-end-box'), 0, 150 + CARD_H + 16 + 150 + 16, COLUMN, statsHeight);
            mine.lines.forEach(([label, value], n) => {
                box2.appendChild(at(el(doc, 'pb-end-stat-label', label), 20, 20 + n * 32, 330, 32));
                box2.appendChild(at(el(doc, 'pb-end-stat-value', value), 300, 20 + n * 32, COLUMN - 320, 32));
            });
            column.appendChild(box2);

            const badges = el(doc, 'pb-end-badges');
            at(badges, 0, badgesTop - 150, COLUMN, 44);
            mine.badges.forEach(name => badges.appendChild(el(doc, `pb-end-badge ${BADGE_CLASS[name] || ''}`, name)));
            column.appendChild(badges);
        }
    });

    layer.appendChild(box);
    wrapper.appendChild(layer);

    if (!buttons) return new Promise(() => {});
    return new Promise(resolve => {
        const done = (value) => { layer.remove(); resolve(value); };
        const mid = Math.round(width / 2);
        box.appendChild(at(button(doc, 'PLAY AGAIN', 'pb-dialog-btn pb-dialog-btn-primary pb-final-btn', () => done('AGAIN')), mid - 640, buttonsTop, 600, 130));
        box.appendChild(at(button(doc, 'PARTY MENU', 'pb-dialog-btn pb-final-btn', () => done('MENU')), mid + 40, buttonsTop, 600, 130));
        if (boardGameLink) {
            // A quiet link (not a button) that opens the board game popup. The popup never opens by itself.
            const open = () => { if (typeof window !== 'undefined' && window.app?.showSupportModal) window.app.showSupportModal(); };
            layer.appendChild(at(button(doc, boardGameLink, 'pb-final-link', open), 1320, 290 + height + 24, 1200, 70));
        }
    });
}

export function closeFinalScreen(doc = document) {
    doc.getElementById('pb-final-layer')?.remove();
}

/** Opens the cheat sheet: the reward table and the short rules. Closes on CLOSE or a click outside. */
export function showCheatSheet(doc = document) {
    const wrapper = doc.getElementById('board-wrapper');
    if (!wrapper) return;
    closeCheatSheet(doc);
    const sheet = cheatSheet();
    const layer = el(doc, '');
    layer.id = 'pb-cheat-layer';
    layer.onclick = (event) => { if (event.target === layer) closeCheatSheet(doc); };
    const height = 250 + sheet.table.length * 110 + sheet.lines.length * 130 + 200;
    const box = at(el(doc, 'v2-panel'), 1225, Math.round((2160 - height) / 2), 2100, height);
    box.id = 'pb-cheat';
    box.appendChild(at(el(doc, 'pb-final-title', sheet.title), 0, 60, 2100));
    sheet.table.forEach(([type, roll, reward], i) => {
        const top = 220 + i * 110;
        box.appendChild(at(el(doc, 'pb-cheat-row'), 80, top, 1940, 96));
        box.appendChild(at(el(doc, 'pb-cheat-type', type), 120, top, 700, 96));
        box.appendChild(at(el(doc, 'pb-cheat-roll', roll), 820, top, 560, 96));
        box.appendChild(at(el(doc, 'pb-cheat-reward', reward), 1380, top, 600, 96));
    });
    sheet.lines.forEach((line, i) => {
        box.appendChild(at(el(doc, 'pb-cheat-line', line), 100, 250 + sheet.table.length * 110 + i * 130, 1900, 120));
    });
    box.appendChild(at(button(doc, 'CLOSE', 'pb-dialog-btn pb-final-btn', () => closeCheatSheet(doc)), 800, height - 180, 500, 120));
    layer.appendChild(box);
    wrapper.appendChild(layer);
}

export function closeCheatSheet(doc = document) {
    doc.getElementById('pb-cheat-layer')?.remove();
}

/** The "? REWARDS" button in the top-right corner of the table, under COMPENDIUM. */
export function ensureCheatSheetButton(doc = document) {
    const sidebar = doc.getElementById('right-sidebar');
    if (!sidebar || doc.getElementById('pb-rules-btn')) return;
    const b = button(doc, '? REWARDS', '', () => showCheatSheet(doc));
    b.id = 'pb-rules-btn';
    sidebar.appendChild(b);
}
