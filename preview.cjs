// Local-only static preview with the GitHub Pages repository prefix.
const fs = require('node:fs');
const {createServer} = require('node:http');
const types = {html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',png:'image/png',jpg:'image/jpeg',mp4:'video/mp4',webp:'image/webp',svg:'image/svg+xml'};
createServer((req,res) => {
  const path = new URL(req.url,'http://localhost').pathname.replace(/^\/(RawanAsiriPortfolio\/)?/, '') || 'index.html';
  if (!/^(index\.html|styles\.css|projects\.js|script\.js|assets\/(slides\/[a-z-]+\/)?[\w.-]+\.(jpg|png|mp4|webp|svg))$/.test(path)) {
    res.writeHead(404).end();
    return;
  }
  fs.readFile(__dirname + '/' + path,(err,data) => {
    if (err) return res.writeHead(404).end();
    const headers = {'Content-Type':types[path.split('.').pop()], 'Accept-Ranges':'bytes'};
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    if (range) {
      const start = Number(range[1]);
      const end = Math.min(Number(range[2] || data.length - 1), data.length - 1);
      if (start > end) return res.writeHead(416).end();
      headers['Content-Range'] = `bytes ${start}-${end}/${data.length}`;
      data = data.subarray(start, end + 1);
    }
    headers['Content-Length'] = data.length;
    res.writeHead(range ? 206 : 200, headers).end(data);
  });
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173/RawanAsiriPortfolio/'));
