// Wrapper added inside characters.js (see rebuild script). Uses the studio's own functions.
var OUTLINE_CSS = '<style>.ch-ol #all path:not(.nl),.ch-ol #all rect:not(.nl),.ch-ol #all ellipse:not(.nl),.ch-ol #all circle:not(.nl){stroke:#2b1b1b;stroke-width:2.5;stroke-linejoin:round}.ch-ol #all .eye ellipse{stroke-width:1.5}</style>';

// ---------------- Owl character (not drawn by the studio, so it lives here) ----------------
function isOwl(desc, set) { return !!(set && set.kind === 'owl') || /\bowl\b/i.test(desc || ''); }

function drawOwl(desc, pose, set, mood) {
  var d = String(desc || '').toLowerCase();
  var body = '#8a6a45', belly = '#d9c29a', eyes = '#f2b61e';
  if (/\bwhite\b/.test(d)) { body = '#e4ddcc'; belly = '#fbf8f0'; }
  else if (/\bgr[ae]y\b/.test(d)) { body = '#8e8e8e'; belly = '#d5d5d5'; }
  else if (/\bblack\b/.test(d)) { body = '#3b3b3b'; belly = '#8a8a8a'; }
  if (set) { if (set.body) body = set.body; if (set.belly) belly = set.belly; if (set.eyes) eyes = set.eyes; }
  var md = String(mood || '').toLowerCase() || d;
  var m = /angry|grumpy/.test(md) ? 'angry' : /cry|tear/.test(md) ? 'crying' : /\bsad|unhappy/.test(md) ? 'sad' : /surpris|shock/.test(md) ? 'surprised' : /serious|calm/.test(md) ? 'serious' : 'happy';
  var eyeScale = { angry: 0.8, sad: 0.85, crying: 0.85, surprised: 1.15 }[m] || 1;
  var wing = dk(body, 0.2), bd = dk(belly, 0.22);
  var brows = '';
  var bw = 'class="nl" fill="none" stroke="#2b1b1b" stroke-width="7" stroke-linecap="round"';
  if (m === 'angry') brows = '<path ' + bw + ' d="M142 222L188 240M258 222L212 240"/>';
  else if (m === 'sad' || m === 'crying') brows = '<path ' + bw + ' d="M144 238L188 222M256 238L212 222"/>';
  else if (m === 'serious') brows = '<path ' + bw + ' d="M144 226H188M256 226H212"/>';
  else if (m === 'surprised') brows = '<path ' + bw + ' d="M144 224Q166 204 188 222M256 224Q234 204 212 222"/>';
  var tears = m === 'crying' ? '<path class="nl" d="M160 274q-5 14 -1 24M240 274q5 14 1 24" stroke="#7cc7f0" stroke-width="4" fill="none" stroke-linecap="round"/>' : '';
  var eye = function (cx) {
    return '<g class="oeye"><circle cx="' + cx + '" cy="250" r="19" fill="' + eyes + '"/><circle cx="' + cx + '" cy="250" r="9" fill="#111" class="nl"/><circle cx="' + (cx + 5) + '" cy="244" r="4" fill="#fff" class="nl"/></g>';
  };
  var o = '<ellipse id="shadow" cx="200" cy="468" rx="75" ry="9" fill="rgba(0,0,0,.18)"/><g id="all">' +
    '<ellipse cx="172" cy="462" rx="22" ry="8" fill="#e8892b"/><ellipse cx="228" cy="462" rx="22" ry="8" fill="#e8892b"/>' +
    '<path class="nl" d="M158 462v6M172 462v7M186 462v6M214 462v6M228 462v7M242 462v6" stroke="#b86a1a" stroke-width="3" stroke-linecap="round" fill="none"/>' +
    '<ellipse cx="200" cy="366" rx="84" ry="88" fill="' + body + '"/>' +
    '<ellipse cx="200" cy="384" rx="54" ry="66" fill="' + belly + '"/>' +
    '<path class="nl" d="M184 354q8 8 16 0q8 8 16 0M176 380q8 8 16 0q8 8 16 0q8 8 16 0M184 406q8 8 16 0q8 8 16 0M192 430q8 8 16 0" fill="none" stroke="' + bd + '" stroke-width="3" stroke-linecap="round"/>' +
    '<g id="wingL" data-px="132" data-py="312"><ellipse cx="122" cy="372" rx="30" ry="78" fill="' + wing + '"/></g>' +
    '<g id="wingR" data-px="268" data-py="312"><ellipse cx="278" cy="372" rx="30" ry="78" fill="' + wing + '"/></g>' +
    '<g id="head" data-px="200" data-py="272">' +
    '<path d="M140 226L148 190L178 214Z" fill="' + body + '"/><path d="M260 226L252 190L222 214Z" fill="' + body + '"/>' +
    '<ellipse cx="200" cy="248" rx="74" ry="64" fill="' + body + '"/>' +
    '<circle cx="168" cy="250" r="36" fill="#f4ead2"/><circle cx="232" cy="250" r="36" fill="#f4ead2"/>' +
    eye(168) + eye(232) + brows + tears +
    '<path id="beakL" d="M191 284H209L200 297Z" fill="#cf7418"/><path id="beakU" d="M188 268H212L200 290Z" fill="#e8892b"/>' +
    '</g></g>';
  window.lastCharState = { kind: 'owl', body: body, belly: belly, eyes: eyes, mood: m, eyeScale: eyeScale, toon: true, sleeping: pose === 'sleep' };
  return '<svg class="ch-ol" xmlns="http://www.w3.org/2000/svg" viewBox="50 170 300 310">' + OUTLINE_CSS + o + '</svg>';
}

function animateOwl(root, st, anim, t, talking) {
  var qq = function (id) { return root.querySelector('#' + id); };
  var all = qq('all'); if (!all) return;
  var a = anim || 'idle', p, j = 0;
  var bob = Math.sin(t * 2) * 2, tilt = Math.sin(t * 1.3) * 3, wl = 3 + Math.sin(t * 2) * 1.5, wr = wl, hop = 0, beak = 0;
  if (a === 'wave') wr = 58 + Math.sin(t * 9) * 10;
  if (a === 'walk') { p = Math.sin(t * 6); bob = -Math.abs(Math.cos(t * 6)) * 8; wl = 12 + p * 10; wr = 12 - p * 10; tilt = p * 4; }
  if (a === 'dance') { p = Math.sin(t * 5); bob = -Math.abs(p) * 12; wl = 40 + Math.sin(t * 10) * 25; wr = 40 - Math.cos(t * 10) * 25; tilt = p * 8; }
  if (a === 'jump') { j = Math.abs(Math.sin(t * 3)); hop = -j * 70; wl = wr = 20 + j * 60; }
  if (a === 'talk') { tilt = Math.sin(t * 3) * 4; wr = 10 + Math.sin(t * 3) * 8; }
  if (talking) beak = Math.abs(Math.sin(t * 9)) * 9;
  all.setAttribute('transform', 'translate(0 ' + (bob + hop) + ')');
  rot(qq('wingL'), wl);
  rot(qq('wingR'), -wr);
  rot(qq('head'), tilt);
  var k = (st.sleeping ? 0.1 : ((t % 3.2) < 0.14 ? 0.1 : 1)) * (st.eyeScale || 1);
  root.querySelectorAll('.oeye').forEach(function (e) { e.setAttribute('transform', 'translate(0 250) scale(1 ' + k + ') translate(0 -250)'); });
  var bl = qq('beakL'); if (bl) bl.setAttribute('transform', 'translate(0 ' + beak + ')');
  var shd = qq('shadow'); if (shd) shd.setAttribute('rx', 75 * (1 - j * 0.4));
}

// desc: text description; pose: stand|sit|mat|sleep; set: optional exact overrides (colors, outfit...) saved in the library;
// mood: optional expression for this shot (happy, sad, angry, surprised, serious, crying)
window.drawCharacter = function (desc, pose, set, mood) {
  if (isOwl(desc, set)) return drawOwl(desc, pose, set, mood);
  var p = parse(desc || '');
  S = Object.assign({}, DEF, { anim: 'idle' }, p);
  if (set) Object.keys(set).forEach(function (k) { S[k] = set[k]; });
  if (mood) {
    var mp = parse(String(mood));
    if (mp.expr) S.expr = mp.expr; else if (/happy/i.test(mood)) S.expr = 'happy';
  }
  S.scene = 'plain';
  if (pose === 'stand') { S.sitting = false; S.mat = false; S.sleeping = false; }
  if (pose === 'sit')   { S.sitting = true;  S.mat = false;  S.sleeping = false; }
  if (pose === 'mat')   { S.mat = true;      S.sitting = false; S.sleeping = false; }
  if (pose === 'sleep') { S.sleeping = true; S.sitting = false; S.mat = false; }

  svg.innerHTML = build();
  rot(q('arm0'), 4);
  rot(q('arm1'), -4);
  rot(q('head'), 0);
  window.lastCharState = Object.assign({}, S);

  var cls = S.toon ? ' class="ch-ol"' : '';
  var css = OUTLINE_CSS;
  return '<svg' + cls + ' xmlns="http://www.w3.org/2000/svg" viewBox="50 10 300 480">' + css + svg.innerHTML + '</svg>';
};

// The studio's own animation maths (idle, wave, walk, dance, jump, talk), applied to one character's <svg>.
window.animateCharacter = function (root, st, anim, t, talking) {
  if (st && st.kind === 'owl') return animateOwl(root, st, anim, t, talking);
  var qq = function (id) { return root.querySelector('#' + id); };
  var all = qq('all');
  if (!all) return;
  var a = anim || 'idle';
  if (st.sleeping) a = 'idle';
  if (talking && a === 'idle') a = 'talk';
  var mat = st.mat && !st.sleeping, sit = st.sitting && !st.sleeping && !st.mat, still = sit || mat;
  if (still && (a === 'walk' || a === 'jump' || a === 'dance')) a = 'idle';

  var bob = Math.sin(t * 2) * 2, sway = 0, lA = 4 + Math.sin(t * 2) * 3, rA = -lA, lL = 0, rL = 0, jump = 0, m = 1, sh = 1, p, j;
  if (a === 'wave') rA = -150 + Math.sin(t * 9) * 18;
  if (a === 'walk') { p = Math.sin(t * 6); lL = p * 26; rL = -p * 26; lA = -p * 30 + 4; rA = -p * 30 - 4; bob = -Math.abs(Math.cos(t * 6)) * 5; }
  if (a === 'dance') { p = Math.sin(t * 5); bob = -Math.abs(p) * 10; sway = p * 6; lA = 130 + Math.sin(t * 10) * 25; rA = -130 - Math.cos(t * 10) * 25; lL = p * 14; rL = -p * 14; }
  if (a === 'jump') { j = Math.abs(Math.sin(t * 3)); jump = -j * 70; lA = 140 * j; rA = -140 * j; lL = j * 15; rL = -j * 15; sh = 1 - j * 0.4; }

  var k = (t % 3.5) < 0.15 ? 0.1 : 1;
  all.setAttribute('transform', 'translate(0 ' + (bob + (still ? 0 : jump)) + ') rotate(' + sway + ' 200 460)');
  rot(qq('arm0'), lA);
  rot(qq('arm1'), rA);
  var lk = ['saree', 'lungi', 'fatua', 'frock'].indexOf(st.outfit) > -1 ? 0.45 : 1;
  rot(qq('leg0'), still ? 0 : lL * lk);
  rot(qq('leg1'), still ? 0 : rL * lk);
  var head = qq('head');
  if (head) rot(head, head.dataset.nr ? 0 : Math.sin(t * 2) * 2 + sway * 0.5);
  root.querySelectorAll('.eye').forEach(function (e) { e.setAttribute('transform', 'translate(0 152) scale(1 ' + k + ') translate(0 -152)'); });
  // Talking mouth: closed line <-> open mouth, for every expression (the studio's angry/sad/neutral mouths are only lines)
  var mo = qq('mouth');
  if (mo) {
    if (mo._orig === undefined) mo._orig = mo.innerHTML;
    if (talking) {
      var o = Math.abs(Math.sin(t * 9)) * (0.65 + 0.35 * Math.abs(Math.sin(t * 3.7)));
      var lvl = Math.round(o * 3) / 3;
      var ry = 2 + lvl * 6;
      if (lvl === 0) {
        mo.innerHTML = '<path d="M191 180H209" stroke="#6b2a2a" stroke-width="3.5" stroke-linecap="round" fill="none"/>';
      } else {
        mo.innerHTML = '<ellipse cx="200" cy="181" rx="' + (7 + lvl * 3) + '" ry="' + ry + '" fill="#6b2a2a"/>' +
          (lvl > 0.5 ? '<ellipse class="nl" cx="200" cy="' + (181 + ry * 0.5) + '" rx="5" ry="2.5" fill="#d9697a"/>' : '');
      }
      mo._talk = true;
    } else if (mo._talk) {
      mo.innerHTML = mo._orig;
      mo._talk = false;
    }
    mo.removeAttribute('transform');
  }
  var shd = qq('shadow');
  if (shd) shd.setAttribute('rx', 70 * sh);
};

// Option lists for the library editor page
window.studioMeta = { SEL: SEL, LBL: LBL, CK: CK, DEF: DEF, COL: COL };
