// Builds characters.js from "Character Studio.html" + draw.js.  Run:  node build_characters.js
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const html = fs.readFileSync(path.join(dir, 'Character Studio.html'), 'utf8');
const startMatch = html.match(/const\s+C\s*=\s*\{\s*red\s*:/);
const endMatch = html.match(/function\s+build2\s*\(\s*\)\s*\{/);
if (!startMatch || !endMatch) { console.error('Could not find the studio script markers in Character Studio.html'); process.exit(1); }
const start = startMatch.index;
const end = endMatch.index;
let code = html.substring(start, end).replace(
  /const\s+svg\s*=\s*document\.getElementById\(['"]stage['"]\);/,
  "const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');");
const wrap = fs.readFileSync(path.join(dir, 'draw.js'), 'utf8');
fs.writeFileSync(path.join(dir, 'characters.js'), '(function(){\n' + code + '\n' + wrap + '\n})();');
console.log('characters.js rebuilt from Character Studio.html + draw.js');
