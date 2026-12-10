// Palm Beach match options chosen in the party menu (Lars, 10 Dec 2026).
// Gold on screen: by default the players' gold is shown while cards are flipped and hidden during auctions
// (in the board game gold is secret). Two tick boxes change that:
//   SHOW GOLD DURING AUCTIONS (off by default)  -> gold is always shown
//   NEVER SHOW GOLD (off by default)            -> gold is never shown
// Saved under its own Palm Beach key, so it never touches Boca Raton saves in the same browser.

const KEY = 'palm_beach_options_v1';
export const GOLD_MODES = Object.freeze({ PLAY: 'PLAY', ALWAYS: 'ALWAYS', NEVER: 'NEVER' });

const defaults = () => ({ goldInAuctions: false, neverShowGold: false });
let options = defaults();

function storage() {
    try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; }
}

export function loadOptions() {
    try {
        const saved = JSON.parse(storage()?.getItem(KEY) || 'null');
        options = { ...defaults(), ...(saved && typeof saved === 'object' ? { goldInAuctions: !!saved.goldInAuctions, neverShowGold: !!saved.neverShowGold } : {}) };
    } catch { options = defaults(); }
    return { ...options };
}

export function getOptions() { return { ...options }; }

/** Ticks or unticks one box. The two boxes exclude each other: ticking one unticks the other. */
export function setOption(name, on) {
    if (!(name in options)) throw new Error(`Unknown option: ${name}`);
    options[name] = !!on;
    if (on) options[name === 'goldInAuctions' ? 'neverShowGold' : 'goldInAuctions'] = false;
    try { storage()?.setItem(KEY, JSON.stringify(options)); } catch { /* private browsing: the choice lasts for this visit */ }
    return { ...options };
}

/** PLAY = shown while flipping only (default), ALWAYS = also during auctions, NEVER = never. */
export function goldModeOf(o = options) {
    if (o.neverShowGold) return GOLD_MODES.NEVER;
    return o.goldInAuctions ? GOLD_MODES.ALWAYS : GOLD_MODES.PLAY;
}

/** Is the players' gold on screen now? */
export function goldVisible(goldMode, inAuction) {
    return goldMode === GOLD_MODES.ALWAYS || (goldMode === GOLD_MODES.PLAY && !inAuction);
}
