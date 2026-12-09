// Pengecekan sebelum tayang: berkas yang dirujuk ada, daftar cache PWA lengkap, sintaks JS valid.
// Jalankan lokal: npm run check
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, normalize } from 'node:path';

const errors = [];
const warnings = [];
const read = f => readFileSync(f, 'utf8');
const isLocal = u => u && !/^(https?:|data:|mailto:|#|\/\/)/.test(u);
const clean = u => normalize(u.split('#')[0].split('?')[0].replace(/^\.\//, ''));

function walk(dir) {
  return readdirSync(dir).flatMap(name => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

// 1. Berkas yang dirujuk index.html harus ada
const html = read('index.html');
const refs = [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(m => m[1]).filter(isLocal);
for (const r of refs) {
  if (!existsSync(clean(r))) errors.push(`index.html merujuk berkas yang tidak ada: ${r}`);
}

// 2. Manifest: ikon dan start_url
const manifest = JSON.parse(read('manifest.webmanifest'));
for (const icon of manifest.icons || []) {
  if (!existsSync(clean(icon.src))) errors.push(`manifest: ikon tidak ada: ${icon.src}`);
}
if (manifest.start_url && !existsSync(clean(manifest.start_url))) {
  errors.push(`manifest: start_url tidak ada: ${manifest.start_url}`);
}

// 2b. Versi: nama cache service worker harus mengikuti package.json (npm run bump)
{
  const v = JSON.parse(read('package.json')).version.split('.');
  const expected = `kamus-web-v${v[0]}-${v[1]}`;
  const actual = read('sw.js').match(/const VERSION = '([^']+)'/)?.[1];
  if (actual !== expected)
    errors.push(
      `sw.js VERSION (${actual}) tidak cocok dengan package.json (${expected}); jalankan npm run bump`
    );
}

// 3. Service worker: semua entri PRECACHE ada, dan semua css/js/icons terdaftar
const sw = read('sw.js');
const block = sw.split('const PRECACHE')[1]?.split('];')[0] ?? '';
const precache = [...block.matchAll(/'(\.\/[^']*)'/g)].map(m => m[1]);
if (!precache.length) errors.push('sw.js: daftar PRECACHE tidak ditemukan');
for (const p of precache) {
  if (p !== './' && !existsSync(clean(p)))
    errors.push(`sw.js: PRECACHE merujuk berkas yang tidak ada: ${p}`);
}
const cached = new Set(precache.map(clean));
for (const f of ['css', 'js', 'icons'].flatMap(d => (existsSync(d) ? walk(d) : []))) {
  if (!cached.has(normalize(f)))
    warnings.push(`sw.js: ${f} belum ada di PRECACHE (tidak tersedia offline)`);
}

// 4. Jekyll (GitHub Pages) mengabaikan berkas berawalan "_" kecuali ada .nojekyll
const underscored = walk('.').filter(
  f => !f.startsWith('.git') && !f.includes('node_modules') && /(^|[\\/])_[^\\/]*$/.test(f)
);
if (underscored.length && !existsSync('.nojekyll')) {
  errors.push(`.nojekyll tidak ada padahal ada berkas berawalan "_": ${underscored.join(', ')}`);
}

// 4b. Berkas SEO, 404, favicon, dan Open Graph
for (const f of ['404.html', 'robots.txt', 'sitemap.xml', 'favicon.ico', 'og-image.png']) {
  if (!existsSync(f)) errors.push(`Berkas situs penting tidak ada: ${f}`);
}
for (const prop of ['og:title', 'og:description', 'og:image', 'twitter:card']) {
  if (!html.includes(`"${prop}"`)) errors.push(`index.html belum memiliki meta ${prop}`);
}

// 5. Sintaks semua berkas JS
for (const f of ['sw.js', ...walk('js'), ...(existsSync('scripts') ? walk('scripts') : [])].filter(
  f => /\.(m?js)$/.test(f)
)) {
  try {
    execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' });
  } catch (e) {
    errors.push(
      `Sintaks JS tidak valid di ${f}: ${String(e.stderr || e.message)
        .split('\n')
        .slice(0, 3)
        .join(' ')}`
    );
  }
}

// 5b. Data kamus: nama istilah unik, kategori punya warna, kunci contoh kode cocok dengan istilah
{
  const vm = await import('node:vm');
  const ctx = vm.createContext({});
  const load = f => vm.runInContext(read(f), ctx, { filename: f });
  load('js/data/categories.js');
  load('js/data/terms/_init.js');
  for (const f of walk('js/data/terms')
    .filter(f => !f.endsWith('_init.js'))
    .sort())
    load(f);
  load('js/data/examples.js');
  load('js/data/levels.js');
  const { CATS, TERMS, EXAMPLES, LEVELS } = vm.runInContext(
    '({ CATS, TERMS, EXAMPLES, LEVELS })',
    ctx
  );
  const seen = new Set();
  const tokens = read('css/tokens.css');
  for (const t of TERMS) {
    if (seen.has(t.t)) errors.push(`Istilah ganda: ${t.t}`);
    seen.add(t.t);
    if (!CATS.some(c => c.k === t.c))
      errors.push(`Istilah "${t.t}" memakai kategori tak dikenal: ${t.c}`);
  }
  for (const c of CATS) {
    if (!tokens.includes(`--c-${c.k}:`)) errors.push(`css/tokens.css belum punya --c-${c.k}`);
    if (!TERMS.some(t => t.c === c.k)) warnings.push(`Kategori tanpa istilah: ${c.k}`);
  }
  for (const l of LEVELS)
    for (const st of l.steps)
      for (const n of st.terms)
        if (!seen.has(n)) errors.push(`levels.js: tidak ada istilah bernama "${n}" (${l.k})`);
  for (const k of Object.keys(EXAMPLES)) {
    if (!seen.has(k)) errors.push(`examples.js: tidak ada istilah bernama "${k}"`);
    else if (!EXAMPLES[k].code || !EXAMPLES[k].lang)
      errors.push(`examples.js: "${k}" tanpa code/lang`);
  }
}

// 6. Peringatan: aset berubah tetapi VERSION di sw.js tidak dinaikkan
try {
  const changed = execFileSync('git', ['diff', '--name-only', 'HEAD~1', 'HEAD'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  })
    .split('\n')
    .filter(Boolean);
  const assets = changed.filter(
    f => /^(css|js|icons)\//.test(f) || f === 'index.html' || f === 'manifest.webmanifest'
  );
  if (assets.length && !changed.includes('sw.js')) {
    warnings.push(
      `File aplikasi berubah (${assets.length}) tetapi VERSION di sw.js belum dinaikkan. Pengguna PWA bisa tetap melihat versi lama dari cache.`
    );
  }
} catch {
  /* riwayat git tidak tersedia: lewati */
}

const gha = !!process.env.GITHUB_ACTIONS;
for (const w of warnings) console.log(gha ? `::warning::${w}` : `PERINGATAN: ${w}`);
for (const e of errors) console.log(gha ? `::error::${e}` : `GAGAL: ${e}`);
console.log(
  errors.length
    ? `\n${errors.length} masalah ditemukan.`
    : `\nSemua pengecekan lolos (${refs.length} rujukan, ${precache.length} entri cache).`
);
process.exit(errors.length ? 1 : 0);
