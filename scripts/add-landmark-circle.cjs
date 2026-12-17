// One-off picture edit (Lars, 17 Dec 2026): the mangrove card (Waterfront, Lagoon side; picture no. 41 in
// map_cards_front.webp) becomes a +2 Au landmark in the digital game. Copies the yellow +2 circle from the
// Flagler Museum card right below it (picture no. 49) to the same corner. The original is in git history.
// Edits the file in place: do NOT run it twice. Usage: npx electron scripts/add-landmark-circle.cjs
const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'public', 'assets', 'map_cards_front.webp');
app.dock?.hide();
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, webPreferences: { offscreen: true } });
  await win.loadURL('about:blank');
  const out = await win.webContents.executeJavaScript(`(async () => {
    const img = new Image(); img.src = 'data:image/webp;base64,${fs.readFileSync(file).toString('base64')}'; await img.decode();
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
    // Find the yellow circle on the Flagler card (tile at x 250, y 1500).
    const d = ctx.getImageData(250, 1500, 250, 250).data; let x0 = 999, x1 = -1, y0 = 999, y1 = -1; let R = 0, G = 0, B = 0, n = 0;
    for (let y = 0; y < 125; y++) for (let x = 125; x < 250; x++) { const i = (y * 250 + x) * 4;
      if (d[i] > 225 && d[i + 1] > 170 && d[i + 1] < 225 && d[i + 2] < 70) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); R += d[i]; G += d[i + 1]; B += d[i + 2]; n++; } }
    const cx = (x0 + x1 + 1) / 2, cy = (y0 + y1 + 1) / 2, r = (x1 - x0 + 1 + y1 - y0 + 1) / 4;
    const src = document.createElement('canvas'); src.width = 250; src.height = 250; src.getContext('2d').drawImage(c, 250, 1500, 250, 250, 0, 0, 250, 250);
    // A clean circle in the same yellow, then the inside of the printed circle (the "+2") on top.
    const tx = 250, ty = 1250;
    ctx.fillStyle = 'rgb(' + Math.round(R / n) + ',' + Math.round(G / n) + ',' + Math.round(B / n) + ')';
    ctx.beginPath(); ctx.arc(tx + cx, ty + cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(tx + cx, ty + cy, r - 2.5, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(src, tx, ty); ctx.restore();
    return { info: { cx, cy, r, n }, data: c.toDataURL('image/webp', 0.95) };
  })()`);
  fs.writeFileSync(file, Buffer.from(out.data.split(',')[1], 'base64'));
  console.log('Mangrove card: +2 circle added.', JSON.stringify(out.info));
  app.quit();
});
