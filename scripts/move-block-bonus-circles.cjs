// One-off picture edit (Lars, 17 Dec 2026): three +5 circles sat on the wrong cards in the print files.
// The printed board game has them on W8, B3 and B4 (pictures no. 58, 11, 12), not on W2, B7 and B18 (no. 10, 27, 61).
// Adds the red +5 circle to the three right cards and paints over it on the three wrong ones. There is no
// picture of those three cards without a circle, so the corner under it is redrawn by hand in the card's own
// colours: good enough for the screen; replace with the real art when Lars has it.
// Edits public/assets/map_cards_front.webp in place: do NOT run it twice. Usage: npx electron scripts/move-block-bonus-circles.cjs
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
    const before = document.createElement('canvas'); before.width = c.width; before.height = c.height; before.getContext('2d').drawImage(img, 0, 0);
    const origin = (i) => [(i % 8) * 250, Math.floor(i / 8) * 250];
    const CX = 211, CY = 39.5, R = 24.75;
    const pick = (i, x, y) => { const [tx, ty] = origin(i); const d = before.getContext('2d').getImageData(tx + x, ty + y, 1, 1).data; return 'rgb(' + d[0] + ',' + d[1] + ',' + d[2] + ')'; };
    // Paint inside the old circle only (a little wider, to cover its edge). draw(x, y) are card coordinates.
    const patch = (i, draw) => { const [tx, ty] = origin(i); ctx.save(); ctx.beginPath(); ctx.arc(tx + CX, ty + CY, R + 3.5, 0, Math.PI * 2); ctx.clip(); ctx.translate(tx, ty); draw(); ctx.restore(); };
    const poly = (colour, pts) => { ctx.fillStyle = colour; ctx.beginPath(); pts.forEach(([x, y], k) => k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill(); };

    // W2 (no. 10): water, the end of the jetty, the bank above it, and the road (copied from further down the same card).
    patch(10, () => {
      poly(pick(10, 150, 80), [[178, 8], [242, 8], [242, 72], [178, 72]]);                       // water
      poly(pick(10, 170, 12), [[178, 8], [205, 8], [205, 36], [196, 39], [188, 33], [178, 36]]);  // the green bank
      poly(pick(10, 150, 44), [[176, 41], [205, 41], [205, 48], [176, 48]]);                        // the jetty
      poly('#f4f4f2', [[178, 50], [192, 50], [195, 53], [192, 56], [178, 56]]);                     // the small boat
      const [tx, ty] = origin(10); ctx.drawImage(before, tx + 203, ty + 80, 40, 66, 203, 6, 40, 66);   // sea wall and road
    });
    // B7 (no. 27): dark green ground with the corner of the lawn.
    patch(27, () => {
      poly(pick(27, 243, 40), [[178, 8], [242, 8], [242, 72], [178, 72]]);
      poly(pick(27, 140, 45), [[178, 31], [196, 31], [199, 44], [190, 58], [178, 64]]);
    });
    // B18 (no. 61): woodland.
    patch(61, () => {
      poly(pick(61, 15, 60), [[178, 8], [242, 8], [242, 72], [178, 72]]);
      poly(pick(61, 25, 40), [[190, 26], [206, 20], [224, 28], [228, 44], [212, 54], [198, 50]]);
    });

    // The +5 circle for W8, B3 and B4, copied from the yellow-roofed card (no. 19).
    const [sx, sy] = origin(19);
    for (const i of [58, 11, 12]) { const [tx, ty] = origin(i);
      ctx.fillStyle = 'rgb(150,20,30)'; ctx.beginPath(); ctx.arc(tx + CX, ty + CY, R + 0.6, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(tx + CX, ty + CY, R - 2.5, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(before, sx, sy, 250, 250, tx, ty, 250, 250); ctx.restore(); }
    return c.toDataURL('image/webp', 0.95);
  })()`);
  fs.writeFileSync(file, Buffer.from(out.split(',')[1], 'base64'));
  console.log('Moved three +5 circles: off no. 10, 27, 61; on to no. 58, 11, 12.');
  app.quit();
});
