// Palm Beach pictures used by the files in js/pb/.
// They are named HERE, directly in js/, and not in js/pb/: the game's script ends up one folder below
// index.html (assets/index-xxxx.js), so "../assets/" is the path that works everywhere, also when the
// game is hosted in a subfolder (itch.io). From js/pb/ the path was "../../assets/", which pointed one
// level ABOVE the game folder and gave 404 there (found 10 Dec 2026).
export const PB_MAP_BACK_URL = new URL(/* @vite-ignore */ '../assets/pb_map_cards_back.webp', import.meta.url).href;
export const DIAMOND_URL = new URL(/* @vite-ignore */ '../assets/diamond.webp', import.meta.url).href;
