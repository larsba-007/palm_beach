// One-off picture edit (Lars, 15 Dec 2026): Spanish River Park goes from II to V in the digital game.
// Repaints the Roman numeral on the Property Card (property_cards_front.webp) and in the title of the
// Auction Map Card (auction_cards_front.webp). The originals are in git history (before this commit).
// The Mac has no ImageMagick, so this uses the Chromium inside Electron, like png-to-webp.cjs.
// Usage: npx electron scripts/edit-property-numeral.cjs
const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const path = require('path');
const assets = path.join(__dirname, '..', 'public', 'assets');
const b64 = (f) => fs.readFileSync(path.join(assets, f)).toString('base64');

app.dock?.hide();
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, webPreferences: { offscreen: true } });
  await win.loadURL('about:blank');
  const out = await win.webContents.executeJavaScript(`(async () => {
    const font = new FontFace('Overpass', 'url(data:font/woff2;base64,${b64('fonts/overpass-latin.woff2')})', { weight: '200 900' });
    await font.load(); document.fonts.add(font);
    const open = async (data) => { const img = new Image(); img.src = 'data:image/webp;base64,' + data; await img.decode();
      const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
      const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0); return { c, ctx }; };

    // Property Card, first tile (Spanish River Park): the white box in the corner, numeral in black.
    const p = await open('${b64('property_cards_front.webp')}');
    p.ctx.fillStyle = '#ffffff'; p.ctx.fillRect(194, 194, 52, 52);
    p.ctx.fillStyle = '#000000'; p.ctx.font = '400 41px Overpass'; p.ctx.textAlign = 'center'; p.ctx.textBaseline = 'alphabetic';
    p.ctx.fillText('V', 220, 232);

    // Auction Map Card, third tile: "SPANISH RIVER PARK II" -> "... V". The old numeral is covered with the
    // background right beside it (same rows), then the new one is written in the title's white.
    const a = await open('${b64('auction_cards_front.webp')}');
    a.ctx.drawImage(a.c, 290, 1012, 30, 32, 256, 1012, 30, 32);
    a.ctx.fillStyle = '#f2f2ee'; a.ctx.font = '300 27.5px Overpass'; a.ctx.textAlign = 'left'; a.ctx.textBaseline = 'alphabetic';
    a.ctx.fillText('V', 263, 1037);
    return { property: p.c.toDataURL('image/webp', 0.95), auction: a.c.toDataURL('image/webp', 0.95) };
  })()`);
  fs.writeFileSync(path.join(assets, 'property_cards_front.webp'), Buffer.from(out.property.split(',')[1], 'base64'));
  fs.writeFileSync(path.join(assets, 'auction_cards_front.webp'), Buffer.from(out.auction.split(',')[1], 'base64'));
  console.log('Spanish River Park: numeral repainted on both pictures.');
  app.quit();
});
