// Serves dist-web/ under a SUBFOLDER (http://localhost:4174/game/), the way itch.io hosts a web game.
// Everything outside /game/ answers 404, so a picture that is asked for one level too high shows up as an error.
// Run: node scripts/serve-subfolder.cjs   (after npm run build:web)
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'dist-web');
const PREFIX = '/game/';
const PORT = Number(process.env.PORT) || 4174;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png',
    '.ico': 'image/x-icon', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.aac': 'audio/aac', '.woff2': 'font/woff2', '.json': 'application/json' };

http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    const inside = url.startsWith(PREFIX);
    const file = inside ? path.join(ROOT, url.slice(PREFIX.length) || 'index.html') : null;
    if (!file || !file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        console.log(`404 ${url}`);
        res.writeHead(404); res.end('Not found'); return;
    }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`Palm Beach in a subfolder: http://localhost:${PORT}${PREFIX}`));
