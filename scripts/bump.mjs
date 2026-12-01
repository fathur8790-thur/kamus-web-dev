// Naikkan versi dari satu sumber: package.json. Nama cache service worker mengikuti.
//   npm run bump          -> 8.14.0 jadi 8.15.0 (perubahan berkas biasa)
//   npm run bump -- major -> 8.14.0 jadi 9.0.0
import { readFileSync, writeFileSync } from 'node:fs';

const kind = process.argv[2] || 'minor';
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
let [major, minor] = pkg.version.split('.').map(Number);
if (kind === 'major') [major, minor] = [major + 1, 0];
else minor += 1;
const next = `${major}.${minor}.0`;

pkg.version = next;
writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');

const lock = readFileSync('package-lock.json', 'utf8').replace(/"version": "[^"]+"/g, (m, off) =>
  off < 200 ? `"version": "${next}"` : m
);
writeFileSync('package-lock.json', lock);

const sw = readFileSync('sw.js', 'utf8').replace(
  /const VERSION = '[^']+';/,
  `const VERSION = 'kamus-web-v${major}-${minor}';`
);
writeFileSync('sw.js', sw);
console.log(`Versi ${next}, cache kamus-web-v${major}-${minor}. Jangan lupa commit.`);
