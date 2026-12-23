#!/usr/bin/env node
/* Serveur statique local, sans dépendance.
   Usage : node serve.cjs [port]   (ou variable d'environnement PORT) */
'use strict';
const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');

const ROOT = path.resolve(__dirname, 'site');
const PORT = Number(process.argv[2] || process.env.PORT || 4173);
const HOST = process.env.HOST || '127.0.0.1';
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
  '.woff': 'font/woff', '.txt': 'text/plain; charset=utf-8', '.csv': 'text/csv; charset=utf-8'
};

function send(res, status, text, extra) {
  res.writeHead(status, Object.assign({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' }, extra || {}));
  res.end(text);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return send(res, 405, '<!doctype html><meta charset="utf-8"><title>405</title><p>Méthode non autorisée.</p>', { Allow: 'GET, HEAD' });
  }
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch (e) { return send(res, 400, '<!doctype html><meta charset="utf-8"><title>400</title><p>Requête invalide.</p>'); }
  if (pathname.endsWith('/')) pathname += 'index.html';
  let file = path.resolve(ROOT, '.' + pathname);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return send(res, 403, '<!doctype html><meta charset="utf-8"><title>403</title><p>Accès refusé.</p>');
  fs.stat(file, (err, st) => {
    if (err) {
      if (!path.extname(file)) {
        const candidate = file + '.html';
        if (fs.existsSync(candidate)) file = candidate;
        else return send(res, 404, '<!doctype html><meta charset="utf-8"><title>Page introuvable</title><h1>Page introuvable</h1><p><a href="/">Retour à l’accueil</a></p>');
      } else {
        return send(res, 404, '<!doctype html><meta charset="utf-8"><title>Ressource introuvable</title><h1>Ressource introuvable</h1><p><a href="/">Retour à l’accueil</a></p>');
      }
    } else if (st.isDirectory()) {
      file = path.join(file, 'index.html');
      if (!fs.existsSync(file)) return send(res, 404, 'Page introuvable');
    }
    const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    const headers = { 'Content-Type': type, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' };
    if (req.method === 'HEAD') { res.writeHead(200, headers); return res.end(); }
    res.writeHead(200, headers);
    fs.createReadStream(file).on('error', () => res.destroy()).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log('PanAfricare — maquette locale disponible sur http://' + HOST + ':' + PORT + '/');
  console.log('Racine servie : ' + ROOT + '  ·  Ctrl+C pour arrêter.');
});
server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') console.error('Le port ' + PORT + ' est déjà utilisé. Essayez : node serve.cjs 4174');
  else console.error(e);
  process.exit(1);
});
