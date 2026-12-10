// Palm Beach: the numbers of a match for the GAME OVER screen (average roll, total gold, badges ...).
// Pure counting, no rules and no screen: the match tells this file what happened (the rules engine's events),
// and at the end finalStats() works out the lines. Asked by Lars 10 Dec 2026: "like the Boca Raton game".

/** Starts the counting. Call it when the match starts, before the first event. */
export function createMatchStats(game, now = Date.now()) {
    return {
        startedAt: now,
        players: game.players.map(p => ({
            playerId: p.id,
            startGold: p.gold,          // the 5 Au everyone starts with counts as collected gold
            startDiamonds: p.diamonds,
            rollSum: 0, rollCount: 0,   // every die roll, re-rolls included
            cardGold: 0, cardsFlipped: 0,
            otherGold: 0,               // gold from a character power before the Property Auction
            spent: 0,                   // gold paid in auctions
            diamonds: 0                 // Diamonds from flipped cards
        }))
    };
}

/** Counts one event from the rules engine (js/rules/engine.js). Events that carry no numbers are ignored. */
export function recordEvent(stats, e) {
    const p = stats.players.find(s => s.playerId === e.playerId);
    if (!p) return;
    switch (e.type) {
        case 'ROLL':
        case 'REROLL':
            p.rollSum += e.roll; p.rollCount += 1; break;
        case 'CARD_FLIPPED':
            p.cardsFlipped += 1;
            p.cardGold += e.reward?.gold || 0;
            p.diamonds += e.reward?.diamonds || 0;
            break;
        case 'CHARACTER_GOLD':
            p.otherGold += e.gold; break;
        case 'AUCTION_WON':
            p.spent += e.price; break;
        default:
    }
}

/** "1M 49S", or "1H 5M" from one hour. */
export function durationText(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    return hours >= 1 ? `${hours}H ${minutes}M` : `${minutes}M ${total % 60}S`;
}

const one = (n) => n.toFixed(1);

/**
 * The stat lines and badges of every player, keyed by player id.
 * Badges: RICH = most gold collected. LUCKY / BAD LUCK = highest / lowest average die roll
 * (only among players who rolled, and only when they differ).
 */
export function finalStats(stats, game, now = Date.now()) {
    const rows = stats.players.map(s => {
        const player = game.players.find(p => p.id === s.playerId);
        const luxury = player.luxuryCards || [];
        const luxuryPoints = luxury.reduce((sum, c) => sum + c.points, 0);
        const prestige = luxuryPoints + (player.property ? player.property.points : 0);
        return {
            playerId: s.playerId,
            avgRoll: s.rollCount ? s.rollSum / s.rollCount : null,
            totalGold: s.startGold + s.cardGold + s.otherGold,
            goldPerPrestige: prestige ? s.spent / prestige : null,
            goldPerCard: s.cardsFlipped ? s.cardGold / s.cardsFlipped : null,
            avgLuxury: luxury.length ? luxuryPoints / luxury.length : null,
            diamonds: s.startDiamonds + s.diamonds,
            propertyName: player.property ? player.property.name : null,
            propertyId: player.property ? player.property.id : null
        };
    });
    const maxGold = Math.max(...rows.map(r => r.totalGold));
    const rolled = rows.filter(r => r.avgRoll !== null).map(r => r.avgRoll);
    const [best, worst] = [Math.max(...rolled), Math.min(...rolled)];
    const luckDiffers = rolled.length > 1 && best - worst > 0.001;
    const byPlayer = {};
    for (const r of rows) {
        const badges = [];
        if (r.totalGold === maxGold && maxGold > 0) badges.push('RICH');
        if (luckDiffers && r.avgRoll !== null && Math.abs(r.avgRoll - best) < 0.001) badges.push('LUCKY');
        if (luckDiffers && r.avgRoll !== null && Math.abs(r.avgRoll - worst) < 0.001) badges.push('BAD LUCK');
        byPlayer[r.playerId] = {
            ...r,
            badges,
            lines: [
                ['AVG ROLL (LUCK):', r.avgRoll === null ? '–' : one(r.avgRoll)],
                ['TOTAL GOLD:', `${r.totalGold} AU`],
                ['GOLD/PRESTIGE:', r.goldPerPrestige === null ? '–' : `${one(r.goldPerPrestige)} AU`],
                ['GOLD/MAPCARD:', r.goldPerCard === null ? '–' : `${one(r.goldPerCard)} AU`],
                ['AVG LUXURY CARD:', r.avgLuxury === null ? '–' : `${one(r.avgLuxury)} PTS`],
                ['DIAMONDS:', String(r.diamonds)]
            ]
        };
    }
    return { duration: durationText(now - stats.startedAt), byPlayer };
}
