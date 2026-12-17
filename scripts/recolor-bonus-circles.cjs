// One-off picture edit (Lars, 17 Dec 2026): the bonus circles on the Map Cards get the board game's colours.
//   Landmark +1 / +2: #DC7314 (CMYK 0/60/100/12)      Block +5: #96141E (CMYK 0/100/89/42)
// The numbers stay white. Edits public/assets/map_cards_front.webp in place; it stops if a card has no yellow
// circle left, so it cannot be run twice by mistake. The yellow original is in git history.
// Usage: npx electron scripts/recolor-bonus-circles.cjs
const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'public', 'assets', 'map_cards_front.webp');
const LANDMARK = [220, 115, 20], BLOCK = [150, 20, 30];
const CARDS = { 2: BLOCK, 5: BLOCK, 10: BLOCK, 19: BLOCK, 27: BLOCK, 45: BLOCK, 52: BLOCK, 60: BLOCK, 61: BLOCK };
for (const i of [15, 16, 21, 34, 41, 44, 49, 51, 59, 6, 38, 54, 62]) CARDS[i] = LANDMARK;
app.dock?.hide();
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, webPreferences: { offscreen: true } });
  await win.loadURL('about:blank');
  const out = await win.webContents.executeJavaScript(`(async () => {
    const CARDS = ${JSON.stringify(CARDS)};
    const img = new Image(); img.src = 'data:image/webp;base64,${fs.readFileSync(file).toString('base64')}'; await img.decode();
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
    const info = [];
    for (const [index, colour] of Object.entries(CARDS)) {
      const tx = (index % 8) * 250, ty = Math.floor(index / 8) * 250;
      const old = ctx.getImageData(tx, ty, 250, 250).data;
      let x0 = 999, x1 = -1, y0 = 999, y1 = -1, n = 0;
      for (let y = 0; y < 125; y++) for (let x = 125; x < 250; x++) { const i = (y * 250 + x) * 4;
        if (old[i] > 225 && old[i + 1] > 170 && old[i + 1] < 225 && old[i + 2] < 70) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); n++; } }
      if (n < 800) return { error: 'No yellow circle on picture no. ' + index + ' (already recoloured?)' };
      const cx = (x0 + x1 + 1) / 2, cy = (y0 + y1 + 1) / 2, r = (x1 - x0 + 1 + y1 - y0 + 1) / 4;
      info.push(index + ':' + cx + ',' + cy + ',' + r);
      // A clean circle in the new colour (covers the yellow edge), then the white number put back on top.
      ctx.fillStyle = 'rgb(' + colour.join(',') + ')';
      ctx.beginPath(); ctx.arc(tx + cx, ty + cy, r + 0.6, 0, Math.PI * 2); ctx.fill();
      const now = ctx.getImageData(tx, ty, 250, 250);
      for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) {
        if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) > r - 2.5) continue;
        const i = (y * 250 + x) * 4; const white = Math.min(1, Math.max(0, (old[i + 2] - 30) / 215));     // yellow has no blue, white has all of it
        for (let k = 0; k < 3; k++) now.data[i + k] = Math.round(colour[k] * (1 - white) + 255 * white);
      }
      ctx.putImageData(now, tx, ty);
    }
    return { info, data: c.toDataURL('image/webp', 0.95) };
  })()`);
  if (out.error) { console.error(out.error); app.exit(1); return; }
  fs.writeFileSync(file, Buffer.from(out.data.split(',')[1], 'base64'));
  console.log('Recoloured ' + out.info.length + ' circles.', out.info.join(' '));
  app.quit();
});
