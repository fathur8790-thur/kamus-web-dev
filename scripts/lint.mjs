// Lint ringan tanpa dependensi: pola berbahaya di JS dan selektor ganda di CSS.
// Jalankan lokal: npm run lint
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const problems = [];
const walk = dir =>
  readdirSync(dir).flatMap(n => {
    if (n === 'node_modules' || n.startsWith('.')) return [];
    const p = join(dir, n).replace(/\\/g, '/');
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const files = walk('.');

// --- JS: aturan per baris (komentar dan baris kosong dilewati) ---
const JS_RULES = [
  [/\bdebugger\b/, 'debugger tertinggal'],
  [/\bconsole\.log\(/, 'console.log tertinggal', () => true, f => !/^(scripts|tests)\//.test(f)],
  [/\bvar\s/, 'pakai let/const, bukan var'],
  [/\beval\(/, 'eval dilarang'],
  [/document\.write\(/, 'document.write dilarang'],
  [/innerHTML\s*\+=/, 'innerHTML += membangun ulang DOM dan rawan XSS; susun string dulu'],
  [/[^=!<>]==[^=]/, 'pakai === (kecuali == null)', l => !/==\s*null|null\s*==/.test(l)],
  [/!=[^=]/, 'pakai !== (kecuali != null)', l => !/!=\s*null|null\s*!=/.test(l)],
];
// js/data/ berisi contoh kode dalam bentuk string, jadi tidak ikut aturan JS.
for (const f of files.filter(f => /\.(m?js)$/.test(f) && !f.startsWith('js/data/'))) {
  readFileSync(f, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      const t = line.trim();
      if (!t || t.startsWith('//') || t.startsWith('*') || t.startsWith('/*')) return;
      // buang isi string sederhana supaya teks seperti "a == b" di dalam kutipan tidak terhitung
      const code = line.replace(/'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"/g, "''");
      for (const [re, msg, guard, where] of JS_RULES) {
        if (f.endsWith('lint.mjs') || (where && !where(f))) continue;
        if (re.test(code) && (!guard || guard(code))) problems.push(`${f}:${i + 1}: ${msg}`);
      }
    });
}

// --- JS: innerHTML dengan template mentah yang berisi ${...} harus memakai html`` (escape otomatis) ---
for (const f of files.filter(
  f => f.startsWith('js/') && f.endsWith('.js') && !f.startsWith('js/data/')
)) {
  const src = readFileSync(f, 'utf8');
  for (const m of src.matchAll(/innerHTML\s*=\s*`[^`]*\$\{/g)) {
    const line = src.slice(0, m.index).split('\n').length;
    problems.push(
      `${f}:${line}: innerHTML dengan template mentah berisi \${...}; pakai html\`\` dari js/util.js`
    );
  }
}

// --- CSS: selektor yang sama ditulis dua kali di tingkat atas satu berkas ---
for (const f of files.filter(f => f.endsWith('.css'))) {
  const css = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  let depth = 0;
  let buf = '';
  const seen = new Map();
  for (const ch of css) {
    if (ch === '{') {
      if (depth === 0) {
        const sel = buf.trim().replace(/\s+/g, ' ');
        if (sel && !sel.startsWith('@')) seen.set(sel, (seen.get(sel) || 0) + 1);
      }
      depth++;
      buf = '';
    } else if (ch === '}') {
      depth--;
      buf = '';
    } else if (depth === 0) buf += ch;
  }
  for (const [sel, n] of seen) if (n > 1) problems.push(`${f}: selektor ditulis ${n}x: ${sel}`);
}

for (const p of problems) console.log(process.env.GITHUB_ACTIONS ? `::error::${p}` : `LINT: ${p}`);
console.log(problems.length ? `\n${problems.length} temuan lint.` : 'Lint lolos.');
process.exit(problems.length ? 1 : 0);
