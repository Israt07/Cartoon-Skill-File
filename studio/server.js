// Local server for the video tools.  Run in the repo folder:   node server.js
// Serves the files on http://localhost:8000 and lets the Character library page save characters.json and push to GitHub.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFile, spawnSync } = require('child_process');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 8000);
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4',
  '.md': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon'
};

// keep characters.js in sync with the studio + draw.js every time the server starts
try {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'build_characters.js')], { cwd: ROOT, encoding: 'utf8' });
  console.log((r.stdout || r.stderr || '').trim());
} catch (e) { console.log('Could not rebuild characters.js:', e.message); }

function send(res, code, body, type) {
  res.writeHead(code, { 'Content-Type': type || 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > limit) { reject(new Error('Body too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sameOrigin(req) {
  const o = req.headers.origin;
  if (!o) return true;
  return /^http:\/\/(localhost|127\.0\.0\.1|\[::1\]):\d+$/.test(o);
}

function git(args) {
  return new Promise((resolve) => {
    execFile('git', args, { cwd: ROOT, timeout: 120000 }, (err, stdout, stderr) => {
      resolve({ cmd: 'git ' + args.join(' '), code: err ? (err.code === undefined ? 1 : err.code) : 0, out: ((stdout || '') + (stderr || '')).trim() });
    });
  });
}

function validCharacters(c) {
  if (!c || typeof c !== 'object' || Array.isArray(c)) return 'characters must be an object';
  for (const k of Object.keys(c)) {
    if (!/^[a-z0-9_]+$/.test(k)) return 'Bad key "' + k + '" (use lowercase letters, digits and _)';
    const v = c[k];
    if (!v || typeof v !== 'object' || typeof v.desc !== 'string') return 'Character "' + k + '" needs a desc';
    if (v.name !== undefined && typeof v.name !== 'string') return 'Character "' + k + '" has a bad name';
    if (v.set !== undefined && (typeof v.set !== 'object' || v.set === null || Array.isArray(v.set))) return 'Character "' + k + '" has a bad set';
  }
  return null;
}

function listStories() {
  const dir = path.join(ROOT, 'stories');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((n) => fs.existsSync(path.join(dir, n, 'story.json'))).map((n) => {
    try { const j = JSON.parse(fs.readFileSync(path.join(dir, n, 'story.json'), 'utf8')); return { name: n, title: j.title || '', cast: j.cast || {} }; }
    catch (e) { return { name: n, title: '', cast: {} }; }
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const p = decodeURIComponent(url.pathname);

    if (p === '/api/ping') return send(res, 200, { ok: true, git: fs.existsSync(path.join(ROOT, '.git')) });
    if (p === '/api/stories') return send(res, 200, listStories());

    if (p === '/api/characters' && req.method === 'POST') {
      if (!sameOrigin(req) || !/^application\/json/.test(req.headers['content-type'] || '')) return send(res, 403, { ok: false, error: 'Not allowed' });
      const body = JSON.parse(await readBody(req, 2e6));
      const chars = body.characters;
      const bad = validCharacters(chars);
      if (bad) return send(res, 400, { ok: false, error: bad });
      const file = path.join(ROOT, 'characters.json');
      if (fs.existsSync(file)) fs.copyFileSync(file, file + '.bak');
      fs.writeFileSync(file, JSON.stringify(chars, null, 2) + '\n', 'utf8');
      // Save = also export transparent PNGs for the cartoon skill (remotion-app/public/assets/characters/ + ASSET-MAP-STUDIO.md)
      const ex = spawnSync(process.execPath, [path.join(ROOT, 'export_character_pngs.js')], { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
      const exported = ex.status === 0;
      if (!exported) console.log('PNG export failed:', (ex.stderr || ex.stdout || '').trim());
      return send(res, 200, { ok: true, count: Object.keys(chars).length, pngExported: exported });
    }

    if (p === '/api/push' && req.method === 'POST') {
      if (!sameOrigin(req) || !/^application\/json/.test(req.headers['content-type'] || '')) return send(res, 403, { ok: false, error: 'Not allowed' });
      const body = JSON.parse(await readBody(req, 1e5) || '{}');
      const msg = String(body.message || 'Update characters').slice(0, 120);
      const steps = [];
      steps.push(await git(['add', 'characters.json']));
      const commit = await git(['commit', '-m', msg, '--', 'characters.json']);
      steps.push(commit);
      const nothing = /nothing (added )?to commit|no changes added/i.test(commit.out);
      if (commit.code !== 0 && !nothing) return send(res, 200, { ok: false, steps });
      steps.push(await git(['push']));
      const last = steps[steps.length - 1];
      return send(res, 200, { ok: last.code === 0, nothingNew: nothing, steps });
    }

    // static files
    let rel = p === '/' ? '/characters.html' : p;
    const file = path.normalize(path.join(ROOT, rel));
    const inside = file === ROOT || file.startsWith(ROOT + path.sep);
    const hidden = path.relative(ROOT, file).split(path.sep).some((seg) => seg.startsWith('.'));
    if (!inside || hidden) return send(res, 403, 'Forbidden', 'text/plain');
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) return send(res, 404, 'Not found', 'text/plain');
    send(res, 200, fs.readFileSync(file), MIME[path.extname(file).toLowerCase()] || 'application/octet-stream');
  } catch (e) {
    send(res, 500, { ok: false, error: e.message });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('Server running:  http://localhost:' + PORT + '/');
  console.log('  Characters:    http://localhost:' + PORT + '/characters.html');
  console.log('  Play a story:  http://localhost:' + PORT + '/player.html?story=owl');
  console.log('(stop with Ctrl+C)');
});
