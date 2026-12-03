(function(){
const C = { red: '#e53935', blue: '#1e88e5', green: '#43a047', yellow: '#fdd835', purple: '#9a78bd', olive: '#6b7f2a', maroon: '#8e2b3a', magenta: '#c2185b', pink: '#f06292', orange: '#fb8c00', black: '#1b1b1b', white: '#f5f5f5', brown: '#6d4c41', blonde: '#f2c94c', gray: '#9e9e9e', grey: '#9e9e9e', teal: '#00897b', navy: '#1a237e', silver: '#cfd8dc', gold: '#fbc02d' };
        const SK = { light: '#e0ac80', fair: '#e0ac80', medium: '#c68a5a', tan: '#c68a5a', brown: '#a8693f', dark: '#7a4a2a' };
        const SEL = { scene: ['village', 'bedroom', 'field', 'pond', 'night', 'room', 'door', 'plain'], age: ['child', 'adult', 'elder'], style: ['sleek', 'waist-length', 'short', 'bob', 'braids', 'ponytail', 'bun', 'bald'], outfit: ['shirt', 'kameez', 'saree', 'lungi', 'fatua', 'frock'], hat: ['none', 'pallu', 'topi', 'tokai', 'gamchha', 'hairband'], expr: ['happy', 'neutral', 'sad', 'crying', 'angry', 'surprised'], build: ['slim', 'normal', 'chunky'] };
        const LBL = { scene: 'Scene', age: 'Age', style: 'Hair style', outfit: 'Village outfit', hat: 'Headwear', expr: 'Expression', build: 'Build' };
        const COL = { skin: 'Skin', hair: 'Hair color', shirt: 'Saree / frock & head cover color', pants: 'Pants / saree border color', blouse: 'Blouse color', band: 'Hairband color', bg: 'Background' };
        const CK = { glasses: 'Glasses', beard: 'Beard', mustache: 'Mustache', bindi: 'Bindi', gamchha: 'Gamchha (shoulder)', kolshi: 'Kolshi (water pot)', toon: 'Cartoon outline style', sandals: 'Sandals', nosepin: 'Nose pin', phone: 'Smartphone', longbeard: 'Long beard', necklace: 'Necklace', earring: 'Earrings', sleeping: 'Sleeping on bed', sitting: 'Sitting on chair', mat: 'Sitting on mat', bangles: 'Bangles', hairflower: 'Hair flower', shoes: 'Shoes with bow', plainfrock: 'Plain frock (no design)' };
        const ANIMS = ['idle', 'wave', 'walk', 'dance', 'jump', 'talk'];
        const DEF = { skin: '#b57a4c', hair: '#1b1411', shirt: '#c94f4f', pants: '#2f6f8f', bg: '#e3ecd2', scene: 'village', age: 'adult', style: 'sleek', outfit: 'shirt', hat: 'none', expr: 'happy', build: 'normal', glasses: false, beard: false, mustache: false, bindi: false, gamchha: false, kolshi: false, toon: true, sandals: true, nosepin: false, phone: false, longbeard: false, necklace: false, earring: false, sleeping: false, sitting: false, mat: false, bangles: false, hairflower: false, shoes: false, plainfrock: false, blouse: '#e6b422', band: '#e53935' };
        let S = { ...DEF, anim: 'idle' };
        const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
        const dk = (h, a) => { const n = parseInt(h.slice(1), 16); return '#' + [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v * (1 - a)).toString(16).padStart(2, '0')).join('') };

        const lt = (h, a) => { const n = parseInt(h.slice(1), 16); return '#' + [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v + (255 - v) * a).toString(16).padStart(2, '0')).join('') };
        const isMat = () => S.mat && !S.sleeping, isSit = () => S.sitting && !S.sleeping && !S.mat, still = () => isSit() || isMat();
        function scene() { return sceneBase() + (isMat() ? '<path d="M96 408H304L346 468H54Z" fill="#d2a94e"/><path d="M82 428H318M70 446H330M110 412L84 466M150 410L136 468M200 410V468M250 410L264 468M290 410L316 468" stroke="#a47c2c" stroke-width="3" fill="none"/><path d="M96 408H304L346 468H54Z" fill="none" stroke="#8a5f1c" stroke-width="5" stroke-linejoin="round" class="nl"/>' : '') + (isSit() ? '<g transform="translate(0 16)"><rect x="124" y="250" width="14" height="198" rx="4" fill="#7a4a24"/><rect x="262" y="250" width="14" height="198" rx="4" fill="#7a4a24"/><rect x="120" y="240" width="160" height="18" rx="6" fill="#5e3718"/><rect x="150" y="262" width="10" height="120" fill="#6b3f1f"/><rect x="240" y="262" width="10" height="120" fill="#6b3f1f"/><rect x="138" y="296" width="124" height="12" fill="#6b3f1f"/><rect x="116" y="400" width="168" height="12" rx="5" fill="#8a5a2c"/><rect x="124" y="412" width="152" height="5" fill="#6b3f1f"/></g>' : '') }
        function sceneBase() {
            if (S.scene === 'door') return '<rect width="400" height="500" fill="#3a3a3f"/><rect x="70" y="90" width="260" height="330" fill="#e8a436" stroke="#2a2a2a" stroke-width="10"/><rect y="420" width="400" height="80" fill="#242427"/>';
            if (S.scene === 'bedroom' || S.sleeping) return `<defs><pattern id="net" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0L12 12M12 0L0 12" stroke="#e6dcf7" stroke-width="1"/></pattern></defs><rect width="400" height="500" fill="#b99b6c"/><rect y="420" width="400" height="80" fill="#8b6b45"/><path d="M90 0Q200 90 310 0Z" fill="#a98bd6"/><path d="M90 0Q200 90 310 0Z" fill="url(#net)"/><path d="M90 0L70 60M310 0L330 60" stroke="#8a6cb8" stroke-width="2" fill="none"/><rect x="96" y="388" width="12" height="36" fill="#4a2b12"/><rect x="300" y="388" width="12" height="36" fill="#4a2b12"/><rect x="92" y="372" width="224" height="10" fill="#5e3718"/><rect x="62" y="250" width="16" height="182" fill="#7a4a24"/><rect x="58" y="244" width="24" height="10" rx="3" fill="#5e3718"/><rect x="62" y="285" width="30" height="75" fill="#6b3f1f"/><rect x="320" y="330" width="16" height="102" fill="#7a4a24"/><rect x="316" y="324" width="24" height="9" rx="3" fill="#5e3718"/><rect x="324" y="346" width="14" height="30" fill="#6b3f1f"/><rect x="76" y="386" width="258" height="10" fill="#7a4a24"/><rect x="76" y="396" width="258" height="4" fill="#5e3718"/><rect x="76" y="346" width="258" height="42" rx="3" fill="#2a9aa8"/><rect x="76" y="338" width="258" height="14" rx="3" fill="#35b0bf"/><ellipse cx="128" cy="334" rx="32" ry="9" fill="#8fc7c9"/>` + (S.sleeping ? `<g fill="#fff" font-family="sans-serif" font-weight="700" opacity=".9"><text x="150" y="262" font-size="16">Z</text><text x="168" y="240" font-size="22">Z</text><text x="192" y="210" font-size="28">Z</text></g>` : '');
            if (S.scene === 'field') return `<defs><linearGradient id="sk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5ea"/><stop offset="1" stop-color="#f6efc9"/></linearGradient></defs><rect width="400" height="500" fill="url(#sk2)"/><circle cx="320" cy="90" r="30" fill="#ffd95a"/><ellipse cx="80" cy="120" rx="46" ry="12" fill="#fff" opacity=".8"/><ellipse cx="250" cy="70" rx="40" ry="10" fill="#fff" opacity=".8"/><g fill="#3f7a3a"><ellipse cx="60" cy="330" rx="50" ry="26"/><ellipse cx="330" cy="332" rx="56" ry="28"/></g><rect y="335" width="400" height="165" fill="#8fbf4a"/><path d="M0 365H400M0 395H400M0 425H400M0 455H400M0 485H400" stroke="#6fa03a" stroke-width="4"/>`;
            if (S.scene === 'pond') return `<defs><linearGradient id="sk3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd9ea"/><stop offset="1" stop-color="#eef2dc"/></linearGradient></defs><rect width="400" height="500" fill="url(#sk3)"/><g fill="#3f7a3a"><ellipse cx="50" cy="330" rx="60" ry="30"/><ellipse cx="350" cy="335" rx="64" ry="32"/></g><rect y="340" width="400" height="60" fill="#79b3c9"/><path d="M20 360H120M200 372H320M60 385H160" stroke="#a9d2e2" stroke-width="3"/><ellipse cx="300" cy="380" rx="16" ry="5" fill="#4f8a4a"/><ellipse cx="90" cy="370" rx="14" ry="4" fill="#4f8a4a"/><rect y="395" width="400" height="105" fill="#6f9f4c"/><path d="M175 395H225L310 500H110Z" fill="#b79866"/>`;
            if (S.scene === 'room') return `<rect width="400" height="500" fill="#e9d9bd"/><rect y="400" width="400" height="100" fill="#a8825a"/><rect x="230" y="110" width="110" height="140" fill="#bfe3f2" stroke="#6b4a2f" stroke-width="8"/><path d="M285 110V250M230 180H340" stroke="#6b4a2f" stroke-width="5"/><rect x="50" y="140" width="70" height="90" fill="#d9a441" opacity=".55"/><ellipse cx="200" cy="468" rx="130" ry="18" fill="#c0543a"/>`;
            if (S.scene !== 'village' && S.scene !== 'night') return '';
            const hut = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-40" y="-30" width="80" height="50" fill="#b98f6a"/><path d="M-56 -24L0 -80L56 -24Z" fill="#c9a24b"/><path d="M-56 -24H56" stroke="#8f6f2a" stroke-width="3"/><rect x="-9" y="-6" width="18" height="26" fill="#4a3426"/></g>`;
            const tree = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-6" y="-10" width="12" height="70" fill="#6b4a2f"/><circle cx="0" cy="-30" r="38" fill="#3f7a3a"/><circle cx="-28" cy="-10" r="26" fill="#4a8a42"/><circle cx="28" cy="-12" r="28" fill="#356b34"/></g>`;
            const ban = x => `<g transform="translate(${x} 410)" fill="#5f9a3e"><ellipse cx="-16" cy="-30" rx="9" ry="34" transform="rotate(-35)"/><ellipse cx="16" cy="-30" rx="9" ry="34" transform="rotate(35)"/><ellipse cx="0" cy="-36" rx="9" ry="38"/></g>`;
            return `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd9ea"/><stop offset="1" stop-color="#eef2dc"/></linearGradient></defs><rect width="400" height="500" fill="url(#sky)"/>${tree(350, 330, .8)}${tree(40, 320, .9)}${hut(320, 400, 1)}${hut(100, 395, .7)}<rect y="395" width="400" height="105" fill="#6f9f4c"/><path d="M175 395H225L310 500H110Z" fill="#b79866"/>${ban(375)}${ban(25)}<ellipse cx="262" cy="484" rx="34" ry="6" fill="#9ec3d6" opacity=".7"/><rect x="26" y="446" width="84" height="12" rx="3" fill="#8a8a86"/><rect x="62" y="350" width="11" height="96" fill="#2f2f2f"/><path d="M58 348L30 362L34 368L68 356Z" fill="#2f2f2f"/><rect x="72" y="372" width="16" height="5" fill="#2f2f2f"/>` + (S.scene === 'night' ? `<rect width="400" height="500" fill="#0b1240" opacity=".6"/><circle cx="310" cy="70" r="24" fill="#fff6c8"/><circle cx="60" cy="50" r="2" fill="#fff"/><circle cx="140" cy="90" r="1.6" fill="#fff"/><circle cx="220" cy="40" r="2" fill="#fff"/><circle cx="260" cy="110" r="1.5" fill="#fff"/><circle cx="360" cy="140" r="1.8" fill="#fff"/>` : '');
        }
        function build() {
            const s = S, tw = { slim: 60, normal: 72, chunky: 92 }[s.build], hw = tw / 2, sk = s.skin, skd = dk(sk, .15), sh = s.shirt, shd = dk(sh, .2), pn = s.pants, el = s.age === 'elder', hr = el ? '#dcdcdc' : s.hair, hrd = dk(hr, .25), ou = s.outfit, lx = 14;
            const ph = ou === 'shirt' ? (s.age === 'child' ? 72 : 124) : ou === 'kameez' ? 124 : 0, chk = '<pattern id="chk" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 0H14M0 0V14" stroke="rgba(255,255,255,.35)" stroke-width="3"/></pattern>';
            const bigP = s.hat === 'pallu' && ou === 'saree', K = s.toon ? 1.28 : 1, YY = y => 205 + (y - 205) * K;
            const kk = bigP ? .8 : K, hh = y => 205 + (y - 205) * kk, bw = 40 * kk + 8, BH = s.style === 'waist-length' ? `<path d="M${200 - bw} ${hh(150)}C${200 - bw - 4} ${hh(100)} ${200 - bw * .6} ${hh(92)} 200 ${hh(92)}C${200 + bw * .6} ${hh(92)} ${200 + bw + 4} ${hh(100)} ${200 + bw} ${hh(150)}C${200 + bw + 6} 230 ${200 + bw + 8} 300 ${200 + bw - 2} 340Q200 354 ${200 - bw + 2} 340C${200 - bw - 8} 300 ${200 - bw - 6} 230 ${200 - bw} ${hh(150)}Z" fill="${hr}"/>` : '';
            const RT = '<g transform="translate(200 226) scale(.72) translate(-340 -232)">', FD = dk(sh, .25);
            const STR = '<pattern id="stars" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M7 4L8 8L12 9L8 10L7 14L6 10L2 9L6 8Z" fill="rgba(255,255,255,.5)"/><path d="M20 17L21 20L24 21L21 22L20 25L19 22L16 21L19 20Z" fill="rgba(255,255,255,.5)"/></pattern>';
            const FK = (() => {
                if (ou !== 'frock') return { skirt: '', top: '' };
                const tr = dk(sh, .3), sk2 = lt(sh, .2), R = hw + 52, n = 7, st = 2 * R / n, x0 = 200 + R;
                let sc = ''; for (let i = 0; i < n; i++)sc += `Q${(x0 - st * (i + .5)).toFixed(1)} 400 ${(x0 - st * (i + 1)).toFixed(1)} 386`;
                const D = `M${200 - hw} 292H${200 + hw}C${200 + hw + 8} 322 ${200 + hw + 42} 358 ${x0} 386${sc}C${200 - hw - 42} 358 ${200 - hw - 8} 322 ${200 - hw} 292Z`;
                const skirt = `<path d="${D}" fill="${sk2}"/><path d="${D}" fill="url(#stars)" class="nl"/><path d="M${200 - hw + 10} 300Q${200 - hw - 8} 345 ${200 - hw - 26} 384M200 300V388M${200 + hw - 10} 300Q${200 + hw + 8} 345 ${200 + hw + 26} 384" stroke="${dk(sk2, .15)}" stroke-width="2" fill="none" opacity=".5" class="nl"/><path d="M${x0} 386${sc}" fill="none" stroke="${tr}" stroke-width="4" stroke-linejoin="round" class="nl"/>`;
                const w = (tw - 4) / 4; let wv = ''; for (let i = 0; i < 5; i++)wv += `M${200 - hw + 2} ${238 + i * 10}q${w / 2} -5 ${w} 0t${w} 0t${w} 0t${w} 0`;
                const top = `<path d="M${200 - hw} 226h${tw}L${200 + hw - 2} 286H${200 - hw + 2}Z" fill="${sh}"/><path d="${wv}" stroke="${dk(sh, .2)}" stroke-width="2" fill="none" opacity=".6" class="nl"/><rect x="${200 - hw - 1}" y="284" width="${tw + 2}" height="14" rx="5" fill="${tr}"/>` + [0, 1, 2, 3, 4].map(i => `<circle cx="${(200 - hw + 8 + i * (tw - 16) / 4).toFixed(1)}" cy="291" r="3.2" fill="#ffd6e0" class="nl"/>`).join('');
                if (s.plainfrock) {
                    const hy = 392, D2 = `M${200 - hw} 292H${200 + hw}C${200 + hw + 8} 322 ${200 + hw + 36} 360 ${200 + hw + 46} ${hy}H${200 - hw - 46}C${200 - hw - 36} 360 ${200 - hw - 8} 322 ${200 - hw} 292Z`, ln = dk(sh, .25);
                    const pk = `<g transform="rotate(-6 ${200 + hw - 4} 350)"><rect x="${200 + hw - 16}" y="340" width="22" height="18" rx="2" fill="${dk(sh, .15)}" class="nl"/><rect x="${200 + hw - 16}" y="340" width="22" height="18" rx="2" fill="none" stroke="${ln}" stroke-width="1.2" stroke-dasharray="3 2" class="nl"/></g>`;
                    const skirt2 = `<path d="${D2}" fill="${sh}"/><path d="M${200 - hw + 10} 300Q${200 - hw - 6} 345 ${200 - hw - 24} 388M${200 - 12} 300L${200 - 14} 390M${200 + 12} 300L${200 + 16} 390" stroke="${ln}" stroke-width="2" fill="none" opacity=".45" class="nl"/><path d="M${200 - hw - 42} 384H${200 + hw + 42}" stroke="${ln}" stroke-width="1.6" stroke-dasharray="4 3" fill="none" opacity=".7" class="nl"/>${pk}`;
                    const top2 = `<path d="M${200 - hw} 226h${tw}L${200 + hw + 1} 290H${200 - hw - 1}Z" fill="${sh}"/><path d="M${200 - hw - 1} 290H${200 + hw + 1}" stroke="${ln}" stroke-width="3" class="nl"/><path d="M${200 - hw + 6} 250L${200 - hw + 4} 284M${200 + hw - 6} 250L${200 + hw - 4} 284" stroke="${ln}" stroke-width="1.6" fill="none" opacity=".45" class="nl"/>`;
                    return { skirt: skirt2, top: top2 }
                }
                return { skirt, top }
            })();

            const REFLOW = `${RT}<path d="M306 298L374 298C384 390 400 470 418 536L262 536C280 470 296 400 306 298Z" fill="${sh}" stroke="#3B2A20" stroke-width="2.5" stroke-linejoin="round"/><path d="M298 340L280 520M382 340L400 520M330 330L322 530M352 330L360 530" fill="none" stroke="${FD}" stroke-width="2" opacity=".7" class="nl"/><path d="M296 150C298 178 306 198 316 215L324 246L386 246L384 150Z" fill="${sh}" class="nl"/><path d="M330 214C328 228 328 238 330 246M352 212C354 226 356 238 356 246M372 190C374 210 376 228 376 246" fill="none" stroke="${FD}" stroke-width="1.6" opacity=".6" class="nl"/><rect x="330" y="184" width="20" height="54" rx="8" fill="${skd}" stroke="#3B2A20" stroke-width="2.5"/><ellipse cx="340" cy="238" rx="14" ry="9" fill="${sk}" class="nl"/><path d="M304 232C314 226 324 224 330 224C336 240 344 240 350 224C356 224 366 226 376 232C380 260 380 280 376 298L304 298C300 280 300 260 304 232Z" fill="${s.blouse}" stroke="#3B2A20" stroke-width="2.5" stroke-linejoin="round"/></g>`;
            const REFPALLU = `${RT}<path fill-rule="evenodd" fill="${sh}" stroke="#3B2A20" stroke-width="2.5" stroke-linejoin="miter" stroke-miterlimit="6" d="M340 54C374 54 400 90 394 150C392 175 396 200 400 230C404 270 406 310 402 360C400 400 398 430 396 452C365 420 330 380 296 340C280 300 262 270 268 240C272 225 282 212 286 200C290 188 292 175 288 160C282 100 306 54 340 54ZM382 150C384 104 364 80 340 78C316 80 296 104 298 150C300 175 306 195 316 215C338 224 362 234 380 250C382 230 380 205 384 185C385 170 382 160 382 150Z"/><path d="M290 252C304 296 334 340 366 392M316 236C332 282 358 330 384 380M278 262C286 296 306 330 326 362M300 232C306 262 322 300 346 336M394 170C396 210 400 250 400 300C400 340 398 390 394 430" fill="none" stroke="${FD}" stroke-width="1.6" opacity=".6" class="nl"/></g>`;
            let o = `<defs>${chk}${STR}</defs>${scene()}<ellipse id="shadow" cx="200" cy="472" rx="60" ry="9" fill="rgba(0,0,0,.18)"/><g id="all">${still() ? `<clipPath id="sc"><rect x="0" y="0" width="400" height="${isMat() ? 404 : 408}"/></clipPath><g clip-path="url(#sc)">` : ''}<g transform="${s.sleeping ? `translate(200 ${s.age === 'child' ? 319 : 307}) rotate(-90) scale(${s.age === 'child' ? .5 : .6}) translate(-200 -268)` : `${isSit() ? `translate(0 ${s.age === 'child' ? 54 : 78}) ` : isMat() ? `translate(0 ${s.age === 'child' ? 55 : 80}) ` : ''}translate(200 460) scale(${s.age === 'child' ? .82 : 1}) translate(-200 -460)`}">${BH}`;
            [-1, 1].forEach((d, i) => { const x = 200 + d * lx; o += `<g id="leg${i}" data-px="${x}" data-py="325"><rect x="${x - 11}" y="320" width="22" height="130" rx="10" fill="${sk}"/>${ph ? `<rect x="${x - 12}" y="318" width="24" height="${ph}" rx="10" fill="${pn}"/>` : ''}${(s.sandals && !s.shoes) ? `<ellipse cx="${x + d * 2}" cy="458" rx="19" ry="6" fill="#6b4a2f"/>` : ''}<ellipse cx="${x + d * 2}" cy="452" rx="17" ry="8" fill="${s.shoes ? '#3fa7e0' : skd}"/>${s.shoes ? `<circle cx="${x + d * 2 - 4}" cy="448" r="3.2" fill="#f06292" class="nl"/><circle cx="${x + d * 2 + 4}" cy="448" r="3.2" fill="#f06292" class="nl"/>` : ''}${(s.sandals && !s.shoes) ? `<path d="M${x + d * 2 - 13} 453Q${x + d * 2} 441 ${x + d * 2 + 13} 453" stroke="#3b2616" stroke-width="4" fill="none" class="nl"/>` : ''}</g>` });
            const lg = `M${200 - hw - 2} 316H${200 + hw + 2}L${200 + hw + 12} 428H${200 - hw - 12}Z`;
            if (ou === 'lungi' || ou === 'fatua') o += `<path d="${lg}" fill="${pn}"/><path d="${lg}" fill="url(#chk)"/>`;
            if (ou === 'saree' && !bigP) o += `<path d="M${200 - hw} 262H${200 + hw}L${200 + hw + 26} 446H${200 - hw - 26}Z" fill="${sh}"/><path d="M190 330V436M200 330V436M210 330V436" stroke="${dk(sh, .25)}" stroke-width="2" opacity=".6" class="nl"/>`;
            if (bigP) o += REFLOW;
            if (ou === 'frock') o += FK.skirt;
            if (!bigP) o += `<rect x="190" y="190" width="20" height="36" fill="${skd}"/>`;
            if (ou === 'saree' && !bigP) o += `<rect x="${200 - hw}" y="226" width="${tw}" height="70" rx="14" fill="${s.blouse}"/>${bigP ? '' : `<path d="M${200 + hw + 2} 226H${200 + hw - 26}L${200 - hw + 2} 346H${200 - hw + 30}Z" fill="${sh}"/>`}`;
            else if (bigP) { }
            else if (ou === 'frock') o += FK.top;
            else if (ou === 'kameez') o += `<path d="M${200 - hw} 226h${tw}L${200 + hw + 8} 366H${200 - hw - 8}Z" fill="${sh}"/><path d="M${200 - hw + 2} 230L${200 + hw - 2} 304L${200 + hw + 4} 292L${200 - hw + 10} 224Z" fill="${pn}" opacity=".9"/><path d="M${200 - hw} 228q-9 60-5 120h13q-3-60 6-120Z" fill="${pn}"/>`;
            else if (ou === 'fatua') o += `<path d="M${200 - hw} 226h${tw}L${200 + hw + 6} 350H${200 - hw - 6}Z" fill="${sh}"/><path d="M200 232V300" stroke="${shd}" stroke-width="2"/>`;
            else o += `<rect x="${200 - hw}" y="226" width="${tw}" height="100" rx="14" fill="${sh}"/><path d="M200 232V320" stroke="${shd}" stroke-width="2"/>`;
            if (!bigP) o += ou === 'frock' ? `<path d="M183 226Q200 254 217 226Z" fill="${skd}"/>` : `<path d="M190 226L200 242L210 226Z" fill="${skd}"/>`;
            if (s.necklace) o += `<path d="M189 214Q200 232 211 214" fill="none" stroke="#e0b030" stroke-width="2.5" stroke-linecap="round" class="nl"/><circle cx="200" cy="225" r="3.6" fill="#e0b030" stroke="#8a6a10" stroke-width="1" class="nl"/>`;

            const SL = { shirt: 42, kameez: 84, fatua: 84, lungi: 42, saree: 34, frock: 0 }[ou];
            let AR = '';[-1, 1].forEach((d, i) => { const x = 200 + d * (hw - 3); AR += `<g id="arm${i}" data-px="${x}" data-py="232"><rect x="${x - 8}" y="228" width="16" height="92" rx="8" fill="${sk}"/><rect x="${x - 9}" y="226" width="18" height="${SL}" rx="9" fill="${ou === 'saree' ? s.blouse : sh}"/>${i === 0 && s.phone ? `<g><rect x="${x - 9}" y="306" width="18" height="32" rx="4" fill="#222"/><rect x="${x - 7}" y="309" width="14" height="25" rx="2" fill="#8fd3ff" class="nl"/></g>` : ''}<circle cx="${x}" cy="322" r="9" fill="${sk}"/>${s.bangles ? `<rect x="${x - 9.5}" y="306" width="19" height="7" rx="3" fill="#4aa3df" stroke="#1f6fa8" stroke-width="1" class="nl"/>` : ''}${i === 1 && s.kolshi ? `<g><ellipse cx="${x + 4}" cy="336" rx="15" ry="13" fill="#c9972b"/><rect x="${x - 6}" y="318" width="20" height="10" rx="3" fill="#b8841f"/><ellipse cx="${x + 4}" cy="318" rx="11" ry="3" fill="#e0b445"/><path d="M${x - 6} 332q6-6 12-3" stroke="#f0d27a" stroke-width="2" fill="none"/></g>` : ''}</g>` });
            if (bigP) {
                AR = '';[0, 1].forEach(i => {
                    const d = i ? 1 : -1, a = i ? 378 : 302, b = i ? 381 : 299, c1 = i ? 386 : 294, c2 = i ? 388 : 292, ex = i ? 391 : 289, hx = 200 + d * 36.7, px = 200 + (a - 340) * .72;
                    AR += `<g id="arm${i}" data-px="${px}" data-py="230.3">${RT}<path d="M${a} 238L${b} 264" fill="none" stroke="#3B2A20" stroke-width="27" stroke-linecap="round" class="nl"/><path d="M${a} 238L${b} 264" fill="none" stroke="${s.blouse}" stroke-width="22" stroke-linecap="round" class="nl"/><path d="M${b} 268C${c1} 296 ${c2} 322 ${ex} 346" fill="none" stroke="#3B2A20" stroke-width="20" stroke-linecap="round" class="nl"/><path d="M${b} 268C${c1} 296 ${c2} 322 ${ex} 346" fill="none" stroke="${sk}" stroke-width="15" stroke-linecap="round" class="nl"/><ellipse cx="${ex}" cy="357" rx="9" ry="12" fill="${sk}" stroke="#3B2A20" stroke-width="2.2" class="nl"/><path d="M${ex - 3} 352V364M${ex + 2} 351V365M${ex + 6} 353V363" stroke="#A8774F" stroke-width="1" fill="none" class="nl"/></g>${i === 0 && s.phone ? `<g><rect x="${hx - 9}" y="306" width="18" height="32" rx="4" fill="#222"/><rect x="${hx - 7}" y="309" width="14" height="25" rx="2" fill="#8fd3ff" class="nl"/></g>` : ''}${i === 1 && s.kolshi ? `<g><ellipse cx="${hx + 4}" cy="336" rx="15" ry="13" fill="#c9972b"/><rect x="${hx - 6}" y="318" width="20" height="10" rx="3" fill="#b8841f"/><ellipse cx="${hx + 4}" cy="318" rx="11" ry="3" fill="#e0b445"/></g>` : ''}</g>`
                });
            }
            if (!bigP) o += AR;
            if (s.gamchha) { const g = `M${200 + hw - 20} 224q24 4 26 36l-4 72h-18l2-68q0-24-14-28Z`; o += `<path d="${g}" fill="#c0392b"/><path d="${g}" fill="url(#chk)"/>` }
            o += `<g id="head" data-px="200" data-py="205"${bigP ? ' data-sc=".8"' : s.toon ? ' data-sc="1.28"' : ''}${bigP ? ' data-nr="1"' : ''}>`;
            if (s.style === 'bob') o += `<path d="M156 150C150 100 176 94 200 94S250 100 244 150L246 188C230 196 170 196 154 188Z" fill="${hr}"/>`;
            if (s.style === 'braids') [-1, 1].forEach(d => o += `<path d="M${200 + d * 38} 156q${d * 14} 30 ${d * 6} 60q${-d * 4} 25 ${d * 4} 50" stroke="${hr}" stroke-width="13" stroke-linecap="round" fill="none" class="nl"/><circle cx="${200 + d * (38 + 6)}" cy="270" r="6" fill="#d33"/>`);
            if (s.style === 'ponytail') o += `<path d="M236 118C290 110 300 180 270 232C270 190 258 160 236 146Z" fill="${hr}"/>`;
            o += `<circle cx="160" cy="156" r="8" fill="${sk}"/><circle cx="240" cy="156" r="8" fill="${sk}"/><path d="M160 146C160 114 178 104 200 104S240 114 240 146C240 168 232 184 218 192Q200 202 182 192C168 184 160 168 160 146Z" fill="${sk}"/>`;
            if (s.earring) o += `<g>${[159, 241].map(x => `<circle cx="${x}" cy="166" r="3.2" fill="#f2c94c" stroke="#8a6a10" stroke-width="1" class="nl"/><ellipse cx="${x}" cy="173" rx="2.6" ry="3.6" fill="#f2c94c" stroke="#8a6a10" stroke-width="1" class="nl"/>`).join('')}</g>`;
            const F = `M160 146C156 104 178 96 200 96S244 104 240 146C234 126 222 116 200 116S166 126 160 146Z`;
            if (['short', 'braids', 'ponytail', 'bun'].includes(s.style)) o += `<path d="${F}" fill="${hr}"/>`;
            if (s.style === 'bob') o += `<path d="M160 140C164 106 236 106 240 140C226 120 174 120 160 140Z" fill="${hr}"/>${ou === 'frock' ? '' : `<path d="M158 138C162 100 238 100 242 138" fill="none" stroke="${pn}" stroke-width="10" stroke-linecap="round" class="nl"/>`}`;
            if (s.style === 'bun') o += `<circle cx="200" cy="90" r="17" fill="${hr}"/>`;
            if (s.style === 'sleek' || s.style === 'waist-length') o += `<path d="M158 154C148 98 180 90 200 90S252 98 242 154C240 128 224 108 200 106C176 108 160 128 158 154Z" fill="${hr}"/><path d="M200 92V108" stroke="${hrd}" stroke-width="2"/>`;
            if (s.hairflower) { const fx = 232, fy = 116; o += `<g>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(fx + 7 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(fy + 7 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="5.5" fill="#e0245e" stroke="#8a1038" stroke-width="1" class="nl"/>`).join('')}<circle cx="${fx}" cy="${fy}" r="3.5" fill="#ffd54f" stroke="#8a6a10" stroke-width="1" class="nl"/></g>` }
            o += `<circle cx="179" cy="172" r="7" fill="#e0607a" opacity=".18" class="nl"/><circle cx="221" cy="172" r="7" fill="#e0607a" opacity=".18" class="nl"/>`;
            if (s.bindi) o += `<circle cx="200" cy="134" r="3.5" fill="#c62828"/>`;
            const ry = s.expr === 'surprised' ? 9 : 7.5, E = { happy: [0, -2], neutral: [0, 0], sad: [-14, 0], crying: [-16, 1], angry: [14, 3], surprised: [0, -6] }[s.expr];
            [186, 214].forEach(x => o += s.sleeping ? `<g class="eye"><path d="M${x - 7} 151Q${x} 158 ${x + 7} 151" stroke="#2b1b1b" stroke-width="2.2" fill="none" stroke-linecap="round" class="nl"/></g>` : `<g class="eye"><ellipse cx="${x}" cy="152" rx="6.5" ry="${ry}" fill="#fff"/><circle cx="${x + .5}" cy="153" r="5" fill="#1d120c" class="nl"/><circle cx="${x + 2}" cy="151" r="1.8" fill="#fff" class="nl"/><path d="M${x - 8} 150Q${x} 143 ${x + 8} 150" stroke="#2b1b1b" stroke-width="2.2" fill="none" class="nl"/></g>`);
            o += `<line x1="177" y1="138" x2="194" y2="138" stroke="${hrd}" stroke-width="4" stroke-linecap="round" transform="translate(0 ${E[1]}) rotate(${E[0]} 185 138)"/><line x1="206" y1="138" x2="223" y2="138" stroke="${hrd}" stroke-width="4" stroke-linecap="round" transform="translate(0 ${E[1]}) rotate(${-E[0]} 215 138)"/>`;
            o += `<path d="M199 153q-7 13-1 17q5 2 9-1" stroke="${skd}" stroke-width="2.5" fill="none" stroke-linecap="round"/>${s.nosepin ? '<circle cx="193" cy="167" r="2.2" fill="#f2c94c" class="nl"/>' : ''}`;
            if (s.longbeard) o += `<path d="M160 158C158 212 180 242 200 252C220 242 242 212 240 158C230 190 218 196 200 196S170 190 160 158Z" fill="${hr}"/>`; else if (s.beard) o += `<path d="M161 160C161 214 239 214 239 160C231 188 218 194 200 194S169 188 161 160Z" fill="${hr}"/>`;
            if (s.mustache) o += `<path d="M178 172Q200 164 222 172Q212 181 200 174Q188 181 178 172Z" fill="${hr}"/>`;
            const M = { happy: `<path d="M189 177Q200 192 211 177Z" fill="#6b2a2a" stroke="#6b2a2a" stroke-width="2.5" stroke-linejoin="round"/>`, neutral: `<path d="M190 179H210" stroke="#6b2a2a" stroke-width="3.5" stroke-linecap="round"/>`, sad: `<path d="M190 184Q200 174 210 184" stroke="#6b2a2a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`, angry: `<path d="M189 184Q199 177 211 182" stroke="#6b2a2a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`, surprised: `<ellipse cx="200" cy="181" rx="5" ry="7" fill="#6b2a2a"/>`, crying: `<path d="M188 187Q200 174 212 187Z" fill="#6b2a2a" stroke="#6b2a2a" stroke-width="2.5" stroke-linejoin="round"/>` };
            o += `<g id="mouth">${M[s.expr]}</g>`;
            if (s.expr === 'crying') o += `<path d="M186 160q-4 14-1 26M214 160q4 14 1 26" stroke="#7cc7f0" stroke-width="3.5" fill="none" stroke-linecap="round" class="nl"/><ellipse cx="184" cy="190" rx="3" ry="4.5" fill="#7cc7f0" class="nl"/><ellipse cx="216" cy="190" rx="3" ry="4.5" fill="#7cc7f0" class="nl"/>`;
            if (s.glasses) o += `<g fill="rgba(180,220,255,.18)" stroke="#222" stroke-width="2.5"><circle cx="186" cy="152" r="12"/><circle cx="214" cy="152" r="12"/><path d="M198 152h4M174 150l-12-3M226 150l12-3" fill="none"/></g>`;
            if (el) o += `<path d="M184 123q10-3 20-1M194 129q10-2 18-1M173 149l-8-3M173 154l-9 1M227 149l8-3M227 154l9 1M188 170q-8 10-6 22M212 170q8 10 6 22" stroke="${dk(sk, .35)}" stroke-width="1.6" fill="none" class="nl"/>`;
            if (s.hat === 'pallu' && !bigP) o += `<path d="M146 190C136 90 176 76 200 76S264 90 254 190L246 188C246 150 234 112 200 110C166 112 154 150 154 188Z" fill="${sh}"/>`;
            if (s.hat === 'topi') o += `<path d="M162 122C162 94 238 94 238 122Q200 132 162 122Z" fill="#f4f1ea" stroke="#cfc9bb" stroke-width="2"/><path d="M170 112Q200 104 230 112" stroke="#cfc9bb" stroke-width="2" fill="none"/>`;
            if (s.hat === 'tokai') o += `<path d="M138 122L200 68L262 122Q200 136 138 122Z" fill="#d9b25f" stroke="#a9842f" stroke-width="2"/><path d="M160 110L240 110M172 96L228 96" stroke="#a9842f" stroke-width="2"/>`;
            if (s.hat === 'gamchha') { const g = `M156 126C158 90 242 90 244 126Q200 114 156 126Z`; o += `<path d="${g}" fill="#c0392b"/><path d="${g}" fill="url(#chk)"/>` }
            if (s.hat === 'hairband') o += `<path d="M158 138C162 100 238 100 242 138" fill="none" stroke="${s.band || '#e53935'}" stroke-width="10" stroke-linecap="round" class="nl"/>`;
            let P = '';
            if (bigP) {
                const fw = 40 * K, fy = YY(150), T0 = YY(104) - 26 * K, R = Math.max(hw + 22, fw + 8), Lx = 200 - Math.max(hw + 14, fw + 6), Rx = 200 + R, xr = 200 + fw + 10, xl = 200 - fw - 10, mx = 200 - hw + 10, dkc = dk(sh, .25);
                const out = `M200 ${T0}C${200 + fw * .8} ${T0} ${xr} ${YY(112)} ${xr} ${fy}C${xr + 2} ${fy + 50} ${Rx} 240 ${Rx} 290L${Rx} 382C${Rx - 22} 360 ${mx + 26} 334 ${mx} 307C${Lx + 12} 290 ${Lx - 2} 268 ${Lx} 240C${Lx} 222 ${xl} ${fy + 40} ${xl} ${fy}C${xl + 2} ${YY(112)} ${200 - fw * .8} ${T0} 200 ${T0}Z`;
                const hole = `M200 ${YY(98)}C${200 + fw * .62} ${YY(98)} ${200 + fw + 1} ${YY(120)} ${200 + fw + 1} ${fy}L${200 + fw + 1} 226L178 217C${200 - fw + 4} ${YY(196)} ${200 - fw - 1} ${fy + 20} ${200 - fw - 1} ${fy}C${200 - fw - 1} ${YY(120)} ${200 - fw * .62} ${YY(98)} 200 ${YY(98)}Z`;
                const folds = `M${Lx + 10} 256C${Lx + 26} 296 ${mx + 14} 330 ${200 + 8} 366M${200 - hw + 14} 246C${200 - 6} 292 ${200 + 20} 332 ${200 + hw + 4} 372M${Rx - 6} 210C${Rx - 4} 262 ${Rx - 2} 322 ${Rx - 4} 372`;
                P = `<path fill-rule="evenodd" d="${out}${hole}" fill="${sh}"/><path d="${folds}" fill="none" stroke="${dkc}" stroke-width="1.6" opacity=".6" class="nl"/>`;
            }
            if (bigP) P = REFPALLU;
            const cl = ou === 'saree' || ou === 'frock' ? sh : pn, wide = ou === 'saree' || ou === 'lungi' || ou === 'fatua', cl2 = ou === 'saree' || ou === 'frock' ? sh : pn, SIT = isSit() ? `<g transform="translate(0 16)">${(() => {
                const long = ou === 'kameez' || (ou === 'shirt' && s.age !== 'child'), dr = ou === 'saree' || ou === 'lungi' || ou === 'fatua' || ou === 'frock', shorts = ou === 'shirt' && s.age === 'child', sx = ou === 'saree' ? 438 : 424;
                const cap = (x1, y1, x2, y2, w, f) => { const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1) + w, a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return `<rect x="${cx - L / 2}" y="${cy - w / 2}" width="${L}" height="${w}" rx="${w / 2}" fill="${f}" transform="rotate(${a} ${cx} ${cy})"/>` };
                let r = '';
                [-1, 1].forEach(d => {
                    const kx = 200 + d * 22, ax = kx;
                    if (dr) { r += `<rect x="${kx - 11}" y="410" width="22" height="30" rx="8" fill="${sk}"/>` }
                    else r += `<rect x="${kx - 14}" y="${shorts ? 366 : 384}" width="28" height="${shorts ? 76 : 58}" rx="14" fill="${long ? pn : sk}"/>`;
                    r += `<ellipse cx="${ax + d * 3}" cy="445" rx="16" ry="9" fill="${s.shoes ? '#3fa7e0' : skd}"/>${(s.sandals && !s.shoes) ? `<ellipse cx="${ax + d * 3}" cy="451" rx="20" ry="5" fill="#6b4a2f"/>` : ''}`
                });
                if (dr) { r += `<path d="M${200 - hw - 4} 384H${200 + hw + 4}L${200 + hw + 20} 414L${200 + hw + 22} ${sx}H${200 - hw - 22}L${200 - hw - 20} 414Z" fill="${cl2}"/>`; }
                else if (shorts) [-1, 1].forEach(d => { r += `<rect x="${200 + d * 22 - 15}" y="366" width="30" height="48" rx="12" fill="${pn}"/>` });
                return r
            })()}</g>` : '';
            const MAT = isMat() ? `<g><ellipse cx="200" cy="428" rx="${hw + 48}" ry="26" fill="${cl}"/><ellipse cx="${200 - hw - 36}" cy="434" rx="22" ry="17" fill="${dk(cl, .15)}"/><ellipse cx="${200 + hw + 36}" cy="434" rx="22" ry="17" fill="${dk(cl, .15)}"/><ellipse cx="184" cy="448" rx="20" ry="8" fill="${skd}"/><ellipse cx="216" cy="448" rx="20" ry="8" fill="${skd}"/></g>` : '';
            const BL = s.sleeping ? `<g><path d="M214 338Q226 298 250 300Q290 296 322 306L324 346H214Z" fill="#d9694f"/><path d="M214 338Q226 298 250 300Q290 296 322 306" fill="none" stroke="#b04a35" stroke-width="3" class="nl"/><path d="M262 304V344M296 304V344" stroke="#b04a35" stroke-width="2" opacity=".6" class="nl"/></g>` : '';
            return o + `</g>` + (bigP ? P + AR : '') + `</g>` + (still() ? '</g>' : '') + SIT + MAT + BL + `</g>`;
        }
        const q = id => svg.querySelector('#' + id);
        function rot(el, a) { if (el) { const x = el.dataset.px, y = el.dataset.py, c = el.dataset.sc; el.setAttribute('transform', `rotate(${a} ${x} ${y})` + (c ? ` translate(${x} ${y}) scale(${c}) translate(-${x} -${y})` : '')) } }
        function frame(ms) {
            const t = ms / 1000, a = S.anim, sit = still(); let bob = Math.sin(t * 2) * 2, sway = 0, lA = 4 + Math.sin(t * 2) * 3, rA = -lA, lL = 0, rL = 0, jump = 0, m = 1, sh = 1;
            if (a === 'wave') rA = -150 + Math.sin(t * 9) * 18;
            if (a === 'walk') { const p = Math.sin(t * 6); lL = p * 26; rL = -p * 26; lA = -p * 30 + 4; rA = -p * 30 - 4; bob = -Math.abs(Math.cos(t * 6)) * 5 }
            if (a === 'dance') { const p = Math.sin(t * 5); bob = -Math.abs(p) * 10; sway = p * 6; lA = 130 + Math.sin(t * 10) * 25; rA = -130 - Math.cos(t * 10) * 25; lL = p * 14; rL = -p * 14 }
            if (a === 'jump') { const j = Math.abs(Math.sin(t * 3)); jump = -j * 70; lA = 140 * j; rA = -140 * j; lL = j * 15; rL = -j * 15; sh = 1 - j * .4 }
            if (a === 'talk') { m = .3 + Math.abs(Math.sin(t * 9)) * .9 }
            const k = (t % 3.5) < .15 ? .1 : 1;
            const all = q('all'); if (!all) return requestAnimationFrame(frame);
            all.setAttribute('transform', `translate(0 ${bob + (sit ? 0 : jump)}) rotate(${sway} 200 460)`);
            rot(q('arm0'), lA); rot(q('arm1'), rA); const lk = ['saree', 'lungi', 'fatua', 'frock'].includes(S.outfit) ? .45 : 1; rot(q('leg0'), sit ? 0 : lL * lk); rot(q('leg1'), sit ? 0 : rL * lk);
            rot(q('head'), q('head').dataset.nr ? 0 : Math.sin(t * 2) * 2 + sway * .5);
            svg.querySelectorAll('.eye').forEach(e => e.setAttribute('transform', `translate(0 152) scale(1 ${k}) translate(0 -152)`));
            q('mouth').setAttribute('transform', `translate(200 178) scale(1 ${m}) translate(-200 -178)`);
            q('shadow').setAttribute('rx', 70 * sh);
            requestAnimationFrame(frame);
        }
        function parse(txt) {
            const d = txt.toLowerCase().replace(/t-shirt/g, 'shirt').replace(/hair\s+band/g, 'hairband').replace(/head\s+band/g, 'headband'), n = {}, re = /([a-z]+)[\s-]+(skin|hair|haired|shirt|kameez|salwar|orna|saree|sari|lungi|panjabi|punjabi|fatua|kurta|dress|pants|jeans|trousers|shorts|blouse|choli|pallu|frock|gown|hairband|headband)/g; let m, pal = 0;
            while (m = re.exec(d)) {
                const w = m[1], k = m[2];
                if (k === 'skin') { if (SK[w]) n.skin = SK[w] }
                else if (k === 'hair' || k === 'haired') { if (C[w]) n.hair = C[w] }
                else if (C[w]) { if (k === 'blouse' || k === 'choli') n.blouse = C[w]; else if (k === 'hairband' || k === 'headband') n.band = C[w]; else if (k === 'pallu') { n.shirt = C[w]; pal = 1 } else if (k === 'saree' || k === 'sari') n.shirt = C[w]; else if (['pants', 'jeans', 'trousers', 'shorts', 'lungi', 'orna', 'salwar'].includes(k)) n.pants = C[w]; else n.shirt = C[w] }
            }
            const has = r => r.test(d), girl = has(/girl|daughter/), boy = has(/\bboy\b|son\b/), wom = has(/woman|mother|grandmother|grandma|lady|aunt/), man = has(/\bman\b|farmer|father|grandfather|uncle|fisherman/);
            if (has(/child|kid|little/) || girl || boy) n.age = 'child'; if (has(/\bold\b|elder|grand|aged/)) n.age = 'elder';
            if (has(/frock|gown/)) n.outfit = 'frock'; else if (has(/saree|sari/)) n.outfit = 'saree'; else if (has(/kameez|salwar|dress/)) n.outfit = 'kameez'; else if (has(/panjabi|punjabi|fatua|kurta/)) n.outfit = 'fatua'; else if (has(/lungi/)) n.outfit = 'lungi'; else if (has(/shirt|shorts/)) n.outfit = 'shirt';
            else n.outfit = girl ? 'kameez' : wom ? 'saree' : man ? 'lungi' : boy ? 'shirt' : DEF.outfit;
            n.style = has(/waist|hip[- ]length|long hair|long-haired/) ? 'waist-length' : has(/sleek|parting|center part|centre part/) ? 'sleek' : has(/braid|plait/) ? 'braids' : has(/ponytail/) ? 'ponytail' : has(/\bbun\b/) ? 'bun' : has(/bald/) ? 'bald' : has(/\bbob\b/) ? 'bob' : has(/short hair/) ? 'short' : girl ? 'bob' : wom ? 'sleek' : 'short';
            if (has(/pallu|ghomta|veil|head covered|covered head|covering (her )?head/)) n.hat = 'pallu'; else if (has(/turban|head ?wrap|head ?cloth/)) n.hat = 'gamchha'; else if (has(/tokai|straw|rice hat/)) n.hat = 'tokai'; else if (has(/topi|prayer cap|\bcap\b/)) n.hat = 'topi'; else if (has(/hairband|headband/)) n.hat = 'hairband';
            if (!n.hat && wom && n.age === 'elder') n.hat = 'pallu';
            const sc = has(/doorway|\bdoor\b/) ? 'door' : has(/night|moon/) ? 'night' : has(/paddy|field|\bfarm\b/) ? 'field' : has(/pond|river|ghat|lake/) ? 'pond' : has(/room|inside|indoor|home|house/) ? 'room' : has(/plain background|blank background/) ? 'plain' : has(/village|hut|pump/) ? 'village' : ''; if (sc) n.scene = sc;
            if (has(/gamchha|gamcha|towel/) && n.hat !== 'gamchha') n.gamchha = true;
            if (has(/\bmat\b|madur|pati|on the floor|cross-?legged/)) { n.mat = true; if (!sc) n.scene = 'room' } else if (has(/\bsit|seated|chair|stool/)) { n.sitting = true; if (!sc) n.scene = 'room' } if (has(/sleep|asleep|\bnap\b|in bed|on a bed|lying/)) { n.sleeping = true; n.scene = 'bedroom' } if (has(/ear ?rings?|jhumka/)) n.earring = true; if (has(/necklace|chain|pendant/)) n.necklace = true; if (has(/phone|mobile|cell ?phone/)) n.phone = true; if (has(/nose ?pin|nose ?stud|nath/)) n.nosepin = true; if (has(/bangle|bracelet|churi/)) n.bangles = true; if (has(/plain (frock|dress|gown)|simple frock|poor|worn|faded|ragged|patched/)) n.plainfrock = true; if (has(/flower|hair ?clip/)) n.hairflower = true; if (has(/\bshoes?\b/)) n.shoes = true; if (has(/barefoot|bare feet|no sandal/)) n.sandals = false; if (has(/kolshi|\bpot\b|pitcher|water jar/)) n.kolshi = true; if (has(/glasses|spectacles/)) n.glasses = true; if (has(/long beard|long-bearded/)) n.longbeard = true; else if (has(/beard/)) n.beard = true; if (has(/mustache|moustache/)) n.mustache = true;
            if (has(/bindi|\btip\b/) || (wom && has(/red/) && 0)) n.bindi = true;
            if (has(/angry|mad|grumpy/)) n.expr = 'angry'; else if (has(/cry|tears|weep|sob/)) n.expr = 'crying'; else if (has(/sad|gloomy|frown|unhappy|stern/)) n.expr = 'sad'; else if (has(/surpris|shock|amazed/)) n.expr = 'surprised'; else if (has(/serious|calm|neutral/)) n.expr = 'neutral';
            if (has(/chubby|fat|chunky|big|strong|sturdy/)) n.build = 'chunky'; else if (has(/slim|thin|skinny/)) n.build = 'slim';
            return n;
        }
        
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

})();