// Renders every character in characters.json into transparent PNGs (one per pose) for the cartoon skill.
//   node export_character_pngs.js            -> all characters
//   node export_character_pngs.js rakib      -> one character
// Output: ../remotion-app/public/assets/characters/<key>-<pose>.png  +  ../ASSET-MAP-STUDIO.md  (auto-generated map the AI reads)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = __dirname;
const OUT = path.join(ROOT, '..', 'remotion-app', 'public', 'assets', 'characters');
const MAP = path.join(ROOT, '..', 'ASSET-MAP-STUDIO.md');
const TRACK = path.join(OUT, '.studio-generated.json');
const POSES = [
  ['stand', 'দাঁড়ানো — সাধারণ সিন'],
  ['sit', 'চেয়ার/বেঞ্চে বসা'],
  ['mat', 'মাটিতে/পিড়িতে বসা'],
];
const MOODS = ['sad', 'angry', 'surprised', 'crying']; // extra stand variants (face swap, same character)

function slug(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').replace(/_+/g, '_'); }

(async () => {
  const only = process.argv[2];
  const lib = JSON.parse(fs.readFileSync(path.join(ROOT, 'characters.json'), 'utf8'));
  const keys = Object.keys(lib).filter((k) => !only || k === only);
  if (!keys.length) { console.error('No such character: ' + only); process.exit(1); }
  fs.mkdirSync(OUT, { recursive: true });
  let tracked = {};
  try { tracked = JSON.parse(fs.readFileSync(TRACK, 'utf8')); } catch (e) {}

  // Build the character code first so the PNGs always match the latest studio
  require('child_process').spawnSync(process.execPath, [path.join(ROOT, 'build_characters.js')], { cwd: ROOT });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 600, height: 960 }, deviceScaleFactor: 2 });
  await page.setContent('<html><body style="margin:0;background:transparent"><div id="c" style="width:600px;height:960px"></div></body></html>');
  await page.addScriptTag({ path: path.join(ROOT, 'characters.js') });

  const written = {};
  for (const key of keys) {
    const ch = lib[key];
    const jobs = POSES.map(([p]) => [p, p, '']).concat(MOODS.map((m) => ['stand-' + m, 'stand', m]));
    written[key] = [];
    for (const [suffix, pose, mood] of jobs) {
      const svg = await page.evaluate(([d, po, s, m]) => window.drawCharacter(d, po, s, m), [ch.desc, pose, ch.set || null, mood]);
      await page.evaluate((h) => {
        document.getElementById('c').innerHTML = h;
        const s = document.querySelector('#c svg');
        // crop tightly around the drawn figure (+ small margin) so PNGs have no dead space
        const b = s.getBBox(), m = 8, vw = b.width + 2 * m, vh = b.height + 2 * m;
        s.setAttribute('viewBox', (b.x - m) + ' ' + (b.y - m) + ' ' + vw + ' ' + vh);
        const sc = Math.min(560 / vw, 920 / vh);
        s.style.width = (vw * sc) + 'px'; s.style.height = (vh * sc) + 'px';
      }, svg);
      let base = slug(ch.name || key) || key;
      let name = base + '-' + suffix + '.png';
      // never overwrite the hand-made starter art (son-stand.png etc.)
      if (fs.existsSync(path.join(OUT, name)) && !tracked[name]) name = base + '-studio-' + suffix + '.png';
      await page.locator('#c svg').screenshot({ path: path.join(OUT, name), omitBackground: true });
      tracked[name] = true;
      written[key].push([name, suffix]);
    }
    console.log('exported ' + key + ' (' + written[key].length + ' PNGs)');
  }
  await browser.close();
  fs.writeFileSync(TRACK, JSON.stringify(tracked, null, 1));

  // Regenerate the AI-readable map for ALL characters (not just the ones exported this run)
  const all = Object.keys(lib);
  let md = '# Studio characters — Character Studio থেকে সেভ করা ক্যারেক্টার\n\n' +
    '> এই ফাইলটা `studio/export_character_pngs.js` নিজে বানায় — হাতে এডিট করবে না। Character Studio-তে Save করলেই আপডেট হয়।\n' +
    '> সব ছবি transparent PNG, `assets/characters/`-এ। আসল সোর্স: `studio/characters.json`।\n\n' +
    '| key | নাম | বর্ণনা (desc) | ছবি |\n|---|---|---|---|\n';
  for (const k of all) {
    const keyBase = slug(lib[k].name || k) || k;
    const files = Object.keys(tracked).filter((f) => f.startsWith(keyBase + '-') && !/^(son|father|mother|chacha|child)-/.test(f) || f.startsWith(keyBase + '-studio-'));
    md += '| ' + k + ' | ' + (lib[k].name || '') + ' | ' + lib[k].desc + ' | ' + (files.sort().join(', ') || '(এখনো export হয়নি)') + ' |\n';
  }
  md += '\n## পোজ\n' + POSES.map(([p, t]) => '- `' + p + '` — ' + t).join('\n') +
    '\n- `stand-sad`, `stand-angry`, `stand-surprised`, `stand-crying` — একই ক্যারেক্টারের মুখের এক্সপ্রেশন (নতুন মুখ নয়)\n';
  fs.writeFileSync(MAP, md);
  console.log('Map written: ASSET-MAP-STUDIO.md');
})().catch((e) => { console.error(e); process.exit(1); });
