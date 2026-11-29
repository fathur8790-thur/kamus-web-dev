// Contoh kode per istilah. Kuncinya harus sama persis dengan nama istilah (dicek oleh npm run check).
// Bentuk: { lang, code, run?, h?, note? }
//   run: true  -> kode dijalankan di iframe terisolasi (sandbox) sebagai halaman HTML.
//   h          -> tinggi demo dalam px (default 150).
// Hindari backtick dan ${...} di dalam kode agar aman ditulis dalam template literal.
const EXAMPLES = {
  Flexbox: {
    lang: 'html',
    run: true,
    h: 170,
    code: `<style>
  .bar { display: flex; gap: 8px; justify-content: space-between; align-items: center;
         padding: 8px; background: #eef2ff; border-radius: 8px; }
  .bar b { padding: 6px 10px; background: #4f46e5; color: #fff; border-radius: 6px; }
</style>
<div class="bar"><b>Logo</b><b>Menu</b><b>Masuk</b></div>
<p>Ubah <code>justify-content</code> menjadi center atau flex-start untuk melihat bedanya.</p>`,
  },
  'CSS Grid': {
    lang: 'html',
    run: true,
    h: 150,
    code: `<style>
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .grid div { padding: 14px; background: #dcfce7; border-radius: 8px; text-align: center; }
  .lebar { grid-column: span 2; background: #bbf7d0; }
</style>
<div class="grid">
  <div class="lebar">Lebar 2 kolom</div><div>2</div><div>3</div><div>4</div><div>5</div>
</div>`,
  },
  'Box model': {
    lang: 'html',
    run: true,
    h: 150,
    code: `<style>
  .kotak { width: 160px; padding: 16px; border: 4px solid #f59e0b;
           margin: 12px; background: #fef3c7; }
  .kotak2 { box-sizing: border-box; width: 160px; padding: 16px; border: 4px solid #f59e0b;
            margin: 12px; background: #fef3c7; }
</style>
<div style="display:flex">
  <div class="kotak">content-box: lebar jadi 160 + 32 + 8</div>
  <div class="kotak2">border-box: lebar tetap 160</div>
</div>`,
  },
  'Media query': {
    lang: 'html',
    run: true,
    h: 130,
    note: 'Geser pojok kanan bawah demo untuk mengubah lebarnya.',
    code: `<style>
  .kartu { padding: 14px; background: #fde68a; border-radius: 8px; }
  .kartu::after { content: " (layar lebar)"; }
  @media (max-width: 420px) {
    .kartu { background: #bfdbfe; }
    .kartu::after { content: " (layar sempit)"; }
  }
</style>
<div class="kartu">Warna berubah mengikuti lebar</div>`,
  },
  'CSS variable': {
    lang: 'html',
    run: true,
    h: 110,
    code: `<style>
  :root { --aksen: #0f766e; --radius: 10px; }
  .tombol { background: var(--aksen); color: #fff; border: 0;
            padding: 8px 14px; border-radius: var(--radius); }
  .tombol.alt { --aksen: #be123c; }
</style>
<button class="tombol">Simpan</button> <button class="tombol alt">Hapus</button>`,
  },
  'Transition & animation': {
    lang: 'html',
    run: true,
    h: 120,
    code: `<style>
  .btn { padding: 8px 14px; border: 0; border-radius: 8px; background: #4f46e5; color: #fff;
         transition: transform .2s, background-color .2s; }
  .btn:hover { transform: translateY(-2px); background: #4338ca; }
  .titik { width: 14px; height: 14px; border-radius: 50%; background: #16a34a;
           animation: denyut 1.2s ease-in-out infinite; display: inline-block; margin-left: 12px; }
  @keyframes denyut { 50% { transform: scale(1.6); opacity: .5; } }
</style>
<button class="btn">Arahkan kursor</button><span class="titik"></span>`,
  },
  'z-index': {
    lang: 'html',
    run: true,
    h: 130,
    code: `<style>
  .a, .b { position: absolute; width: 110px; height: 80px; padding: 8px; color: #fff; }
  .a { left: 10px; top: 10px; background: #2563eb; z-index: 2; }
  .b { left: 60px; top: 40px; background: #dc2626; z-index: 1; }
</style>
<div class="a">A (z-index 2)</div><div class="b">B (z-index 1)</div>`,
  },
  Position: {
    lang: 'html',
    run: true,
    h: 150,
    code: `<style>
  .induk { position: relative; height: 110px; background: #f1f5f9; border: 1px dashed #94a3b8; }
  .lencana { position: absolute; top: 8px; right: 8px; background: #dc2626; color: #fff;
             padding: 2px 8px; border-radius: 999px; font-size: 12px; }
</style>
<div class="induk">Induk (position: relative)<span class="lencana">Baru</span></div>`,
  },
  'Sticky vs Fixed': {
    lang: 'html',
    run: true,
    h: 160,
    note: 'Gulir di dalam kotak demo.',
    code: `<style>
  .kotak { height: 120px; overflow: auto; border: 1px solid #cbd5e1; }
  .kepala { position: sticky; top: 0; background: #1e293b; color: #fff; padding: 6px 10px; }
  p { margin: 0; padding: 8px 10px; }
</style>
<div class="kotak">
  <div class="kepala">Kepala sticky</div>
  <p>Baris 1</p><p>Baris 2</p><p>Baris 3</p><p>Baris 4</p><p>Baris 5</p><p>Baris 6</p>
</div>`,
  },
  'Aspect ratio': {
    lang: 'html',
    run: true,
    h: 160,
    code: `<style>
  .video { aspect-ratio: 16 / 9; width: 100%; max-width: 260px;
           background: linear-gradient(135deg, #38bdf8, #6366f1); border-radius: 8px; }
</style>
<div class="video"></div>`,
  },
  'Fluid typography': {
    lang: 'html',
    run: true,
    h: 120,
    note: 'Geser lebar demo: ukuran huruf ikut berubah.',
    code: `<style>
  h1 { font-size: clamp(1.2rem, 4vw + 0.5rem, 2.6rem); margin: 0; }
</style>
<h1>Judul yang menyesuaikan</h1>
<p>clamp(min, ideal, max) menjaga ukuran tetap di dalam batas.</p>`,
  },
  'Pseudo-class': {
    lang: 'html',
    run: true,
    h: 150,
    code: `<style>
  a { color: #2563eb; }
  a:hover { color: #1e3a8a; text-decoration: underline; }
  input:focus { outline: 3px solid #f59e0b; }
  li:nth-child(odd) { background: #f1f5f9; }
</style>
<input placeholder="Klik di sini (:focus)"><br>
<a href="#">Arahkan kursor (:hover)</a>
<ul><li>Baris ganjil</li><li>Baris genap</li><li>Baris ganjil</li></ul>`,
  },
  'Semantic HTML': {
    lang: 'html',
    code: `<header>
  <nav aria-label="Utama"><a href="/">Beranda</a></nav>
</header>
<main>
  <article>
    <h1>Judul artikel</h1>
    <p>Isi artikel.</p>
  </article>
  <aside>Tautan terkait</aside>
</main>
<footer>&copy; 2026</footer>`,
  },
  Accordion: {
    lang: 'html',
    run: true,
    h: 130,
    code: `<details>
  <summary>Apa itu Accordion?</summary>
  <p>Bagian yang bisa dibuka dan ditutup untuk menghemat ruang.</p>
</details>
<details open>
  <summary>Bisa tanpa JavaScript?</summary>
  <p>Bisa, elemen details dan summary sudah menanganinya.</p>
</details>`,
  },
  'Badge / Chip': {
    lang: 'html',
    run: true,
    h: 80,
    code: `<style>
  .badge { display: inline-block; padding: 2px 10px; border-radius: 999px;
           font-size: 12px; background: #dcfce7; color: #166534; }
  .badge.warn { background: #fef3c7; color: #92400e; }
</style>
Status: <span class="badge">Aktif</span> <span class="badge warn">Menunggu</span>`,
  },
  'Skeleton loader': {
    lang: 'html',
    run: true,
    h: 120,
    code: `<style>
  .sk { height: 14px; border-radius: 6px; margin: 8px 0;
        background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
        background-size: 200% 100%; animation: kilau 1.4s linear infinite; }
  @keyframes kilau { to { background-position: -200% 0; } }
  @media (prefers-reduced-motion: reduce) { .sk { animation: none; } }
</style>
<div class="sk" style="width:60%"></div><div class="sk"></div><div class="sk" style="width:80%"></div>`,
  },
  'Spinner / Loader': {
    lang: 'html',
    run: true,
    h: 90,
    code: `<style>
  .spin { width: 28px; height: 28px; border: 4px solid #cbd5e1; border-top-color: #4f46e5;
          border-radius: 50%; animation: putar .8s linear infinite; }
  @keyframes putar { to { transform: rotate(360deg); } }
</style>
<div class="spin" role="status" aria-label="Memuat"></div>`,
  },
  'Toggle / Switch': {
    lang: 'html',
    run: true,
    h: 90,
    code: `<style>
  .sw { display: inline-flex; align-items: center; gap: 8px; }
  .sw input { appearance: none; width: 40px; height: 22px; border-radius: 999px;
              background: #cbd5e1; position: relative; transition: background .2s; }
  .sw input::after { content: ""; position: absolute; top: 2px; left: 2px; width: 18px; height: 18px;
                     border-radius: 50%; background: #fff; transition: transform .2s; }
  .sw input:checked { background: #16a34a; }
  .sw input:checked::after { transform: translateX(18px); }
</style>
<label class="sw"><input type="checkbox" role="switch"> Notifikasi</label>`,
  },
  Tooltip: {
    lang: 'html',
    run: true,
    h: 100,
    code: `<style>
  .tip { position: relative; display: inline-block; border-bottom: 1px dotted #475569; }
  .tip span { position: absolute; bottom: 130%; left: 0; background: #0f172a; color: #fff;
              padding: 4px 8px; border-radius: 6px; font-size: 12px; white-space: nowrap;
              opacity: 0; pointer-events: none; transition: opacity .15s; }
  .tip:hover span, .tip:focus-within span { opacity: 1; }
</style>
<p style="margin-top:36px">Arahkan kursor ke <a class="tip" href="#">istilah ini<span role="tooltip">Penjelasan singkat</span></a></p>`,
  },
  'Form & validasi': {
    lang: 'html',
    run: true,
    h: 170,
    code: `<form onsubmit="event.preventDefault(); document.getElementById('hasil').textContent='Terkirim!'">
  <label>Email<br><input type="email" required placeholder="nama@mail.com"></label><br>
  <label>Umur<br><input type="number" min="13" max="99" required></label><br>
  <button>Kirim</button> <span id="hasil" role="status"></span>
</form>`,
  },
  'Modal / Dialog': {
    lang: 'html',
    run: true,
    h: 150,
    code: `<button id="buka">Buka dialog</button>
<dialog id="dlg">
  <p>Ini dialog asli bawaan browser.</p>
  <button id="tutup">Tutup</button>
</dialog>
<script>
  var d = document.getElementById('dlg');
  document.getElementById('buka').onclick = function () { d.showModal(); };
  document.getElementById('tutup').onclick = function () { d.close(); };
</script>`,
  },
  'Toast / Snackbar': {
    lang: 'html',
    run: true,
    h: 120,
    code: `<style>
  #toast { position: fixed; bottom: 10px; left: 50%; transform: translateX(-50%);
           background: #0f172a; color: #fff; padding: 8px 14px; border-radius: 8px;
           opacity: 0; transition: opacity .2s; }
  #toast.show { opacity: 1; }
</style>
<button id="b">Simpan</button>
<div id="toast" role="status">Tersimpan</div>
<script>
  document.getElementById('b').onclick = function () {
    var t = document.getElementById('toast');
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 1800);
  };
</script>`,
  },
  Tabs: {
    lang: 'html',
    run: true,
    h: 130,
    code: `<style>
  [role=tab][aria-selected=true] { background: #4f46e5; color: #fff; }
  [role=tabpanel] { padding: 8px 0; }
</style>
<div role="tablist">
  <button role="tab" aria-selected="true" data-p="p1">Profil</button>
  <button role="tab" aria-selected="false" data-p="p2">Pengaturan</button>
</div>
<div role="tabpanel" id="p1">Isi profil</div>
<div role="tabpanel" id="p2" hidden>Isi pengaturan</div>
<script>
  document.querySelectorAll('[role=tab]').forEach(function (t) {
    t.onclick = function () {
      document.querySelectorAll('[role=tab]').forEach(function (x) {
        x.setAttribute('aria-selected', x === t);
        document.getElementById(x.dataset.p).hidden = x !== t;
      });
    };
  });
</script>`,
  },
  DOM: {
    lang: 'html',
    run: true,
    h: 120,
    code: `<h2 id="judul">Halo</h2>
<button id="ubah">Ubah judul</button>
<script>
  // DOM: JavaScript membaca dan mengubah elemen halaman
  var el = document.getElementById('judul');
  document.getElementById('ubah').addEventListener('click', function () {
    el.textContent = 'Judul sudah berubah';
    el.style.color = '#dc2626';
  });
</script>`,
  },
  'Event handling': {
    lang: 'html',
    run: true,
    h: 120,
    code: `<button id="b">Klik saya</button>
<p>Jumlah klik: <b id="n">0</b></p>
<script>
  var n = 0;
  document.getElementById('b').addEventListener('click', function () {
    n += 1;
    document.getElementById('n').textContent = n;
  });
</script>`,
  },
  'Array mapping': {
    lang: 'html',
    run: true,
    h: 110,
    code: `<ul id="daftar"></ul>
<script>
  var harga = [12000, 25000, 8000];
  // map: ubah tiap elemen menjadi bentuk baru
  var teks = harga.map(function (h) { return 'Rp ' + h.toLocaleString('id-ID'); });
  document.getElementById('daftar').innerHTML =
    teks.map(function (t) { return '<li>' + t + '</li>'; }).join('');
</script>`,
  },
  'Async / Await & Promise': {
    lang: 'html',
    run: true,
    h: 120,
    code: `<button id="b">Ambil data</button> <span id="o"></span>
<script>
  function tunggu(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  async function ambil() {
    document.getElementById('o').textContent = 'Memuat...';
    await tunggu(1000); // seolah menunggu server
    document.getElementById('o').textContent = 'Selesai: 3 data';
  }
  document.getElementById('b').onclick = ambil;
</script>`,
  },
  JSON: {
    lang: 'html',
    run: true,
    h: 130,
    code: `<pre id="o"></pre>
<script>
  var teks = '{"nama":"Sari","hobi":["ngoding","kopi"]}';
  var obj = JSON.parse(teks);              // teks -> objek
  var balik = JSON.stringify(obj, null, 2); // objek -> teks rapi
  document.getElementById('o').textContent = obj.nama + ' suka ' + obj.hobi[0] + '\\n' + balik;
</script>`,
  },
  'Query parameter': {
    lang: 'html',
    run: true,
    h: 110,
    code: `<pre id="o"></pre>
<script>
  var u = new URL('https://toko.id/cari?kata=sepatu&urut=murah');
  document.getElementById('o').textContent =
    'path: ' + u.pathname + '\\nkata: ' + u.searchParams.get('kata') +
    '\\nurut: ' + u.searchParams.get('urut');
</script>`,
  },
  localStorage: {
    lang: 'js',
    code: `// Menyimpan teks di browser, tetap ada setelah halaman ditutup
localStorage.setItem('tema', 'gelap');
const tema = localStorage.getItem('tema'); // "gelap"

// Objek harus diubah jadi teks dulu
localStorage.setItem('user', JSON.stringify({ nama: 'Sari' }));
const user = JSON.parse(localStorage.getItem('user'));`,
  },
  useState: {
    lang: 'jsx',
    code: `import { useState } from 'react';

function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>Klik: {n}</button>;
}`,
  },
  Props: {
    lang: 'jsx',
    code: `function Kartu({ judul, harga }) {
  return (
    <article>
      <h3>{judul}</h3>
      <p>Rp {harga.toLocaleString('id-ID')}</p>
    </article>
  );
}

// Dipakai dengan mengirim props:
<Kartu judul="Sepatu" harga={250000} />`,
  },
  'package.json': {
    lang: 'json',
    code: `{
  "name": "proyek-saya",
  "scripts": {
    "start": "vite",
    "build": "vite build"
  },
  "dependencies": { "react": "^18.3.1" },
  "devDependencies": { "vite": "^5.4.0" }
}`,
  },
  '.gitignore': {
    lang: 'text',
    code: `node_modules/
dist/
.env
.DS_Store
*.log`,
  },
  'Conventional Commits': {
    lang: 'text',
    code: `feat: tambah filter kategori
fix: perbaiki tombol yang tidak bisa diklik di ponsel
docs: perbarui README
style: rapikan format dengan Prettier
refactor: pisahkan data istilah per kategori`,
  },
  'GitHub Actions': {
    lang: 'yaml',
    code: `# .github/workflows/check.yml
name: Check
on:
  push:
    branches: [main]
  pull_request:
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npm test`,
  },
  JOIN: {
    lang: 'sql',
    code: `-- Gabungkan pesanan dengan nama pelanggannya
SELECT pesanan.id, pelanggan.nama, pesanan.total
FROM pesanan
JOIN pelanggan ON pelanggan.id = pesanan.pelanggan_id
WHERE pesanan.total > 100000;`,
  },
  'Meta tag & Open Graph': {
    lang: 'html',
    code: `<head>
  <title>Kamus Web Dev</title>
  <meta name="description" content="Kamus istilah web development untuk pemula." />
  <meta property="og:title" content="Kamus Web Dev" />
  <meta property="og:image" content="https://contoh.id/preview.png" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
</head>`,
  },
  'Web App Manifest': {
    lang: 'json',
    code: `{
  "name": "Kamus Web Dev",
  "short_name": "Kamus",
  "start_url": "./",
  "display": "standalone",
  "theme_color": "#1f6f5c",
  "icons": [{ "src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png" }]
}`,
  },
  'Service Worker': {
    lang: 'js',
    code: `// sw.js
self.addEventListener('install', e => {
  e.waitUntil(caches.open('v1').then(c => c.addAll(['./', './index.html'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

// di halaman:
navigator.serviceWorker.register('./sw.js');`,
  },
  // Kategori baru
  'let vs const vs var': {
    lang: 'html',
    run: true,
    h: 120,
    code: `<pre id="o"></pre>
<script>
  const a = 1;      // tidak bisa diganti ulang
  let b = 2; b = 3; // boleh diganti
  const daftar = [1]; daftar.push(2); // isi array boleh berubah
  var hasil = 'a=' + a + ', b=' + b + ', daftar=[' + daftar + ']';
  try { a = 5; } catch (e) { hasil += '\\nerror: ' + e.message; }
  document.getElementById('o').textContent = hasil;
</script>`,
  },
  '== vs ===': {
    lang: 'html',
    run: true,
    h: 120,
    code: `<pre id="o"></pre>
<script>
  var baris = [
    '5 == "5"   -> ' + (5 == '5'),
    '5 === "5"  -> ' + (5 === '5'),
    '0 == false -> ' + (0 == false),
    '0 === false -> ' + (0 === false)
  ];
  document.getElementById('o').textContent = baris.join('\\n');
</script>`,
  },
  'null vs undefined': {
    lang: 'html',
    run: true,
    h: 120,
    code: `<pre id="o"></pre>
<script>
  var a;            // belum diberi nilai
  var b = null;     // sengaja kosong
  var obj = {};
  document.getElementById('o').textContent =
    'a: ' + a + '\\nb: ' + b + '\\nobj.nama: ' + obj.nama + '\\nnull === undefined: ' + (null === undefined);
</script>`,
  },
  'margin vs padding': {
    lang: 'html',
    run: true,
    h: 130,
    code: `<style>
  .a, .b { background: #dbeafe; border: 2px solid #2563eb; }
  .a { padding: 20px; margin-bottom: 14px; }
  .b { padding: 4px; }
</style>
<div class="a">padding besar: ruang di dalam</div>
<div class="b">padding kecil. Jarak antar kotak = margin</div>`,
  },
  'display: none vs visibility: hidden': {
    lang: 'html',
    run: true,
    h: 150,
    code: `<style>
  div { border: 1px dashed #64748b; padding: 4px; margin: 4px 0; }
  .a { display: none; }
  .b { visibility: hidden; }
</style>
<div>Atas</div>
<div class="a">display: none (tidak makan ruang)</div>
<div class="b">visibility: hidden (ruang tetap ada)</div>
<div>Bawah</div>`,
  },
  'inline vs block vs inline-block': {
    lang: 'html',
    run: true,
    h: 150,
    code: `<style>
  span, div { width: 90px; height: 30px; background: #fecaca; margin: 2px; }
  .ib { display: inline-block; background: #bbf7d0; }
</style>
<span>inline</span><span>inline</span>
<div>block</div><div>block</div>
<span class="ib">inline-block</span><span class="ib">inline-block</span>`,
  },
  'Flexbox vs Grid': {
    lang: 'html',
    run: true,
    h: 160,
    code: `<style>
  .f { display: flex; gap: 6px; }
  .g { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; }
  .f div, .g div { background: #e0e7ff; padding: 8px; border-radius: 6px; }
</style>
<div class="f"><div>Flex 1</div><div>Flex 2</div><div>Flex 3</div></div>
<div class="g"><div>Grid 1</div><div>Grid 2</div><div>Grid 3</div><div>Grid 4</div></div>`,
  },
  'dependencies vs devDependencies': {
    lang: 'bash',
    code: `npm install react                 # dependencies (dipakai saat aplikasi berjalan)
npm install --save-dev prettier   # devDependencies (hanya saat mengembangkan)`,
  },
  'Direktori kerja (pwd, cd, ls)': {
    lang: 'bash',
    code: `pwd              # tampilkan folder saat ini
ls               # daftar isi folder (Windows: dir)
cd proyek        # masuk ke folder "proyek"
cd ..            # naik satu tingkat
cd ~             # ke folder rumah`,
  },
  'Perintah file dasar': {
    lang: 'bash',
    code: `mkdir css          # buat folder
touch index.html   # buat berkas kosong
cp a.txt b.txt     # salin
mv b.txt c.txt     # pindah / ganti nama
rm c.txt           # HAPUS permanen, tanpa tong sampah`,
  },
  'npm install & npm run': {
    lang: 'bash',
    code: `npm install            # pasang semua dependensi dari package.json
npm install axios      # tambah satu paket
npm run build          # jalankan skrip "build"
npm start              # jalan pintas untuk skrip "start"`,
  },
  'Alt text': {
    lang: 'html',
    code: `<!-- Informatif: jelaskan isinya -->
<img src="grafik.png" alt="Grafik penjualan naik 20% sepanjang 2026" />

<!-- Hiasan murni: alt kosong agar dilewati pembaca layar -->
<img src="garis.svg" alt="" />`,
  },
  Landmark: {
    lang: 'html',
    code: `<header>Logo dan navbar</header>
<nav aria-label="Utama">...</nav>
<main>Isi utama (satu per halaman)</main>
<footer>Hak cipta</footer>`,
  },
  'Skip link': {
    lang: 'html',
    run: true,
    h: 130,
    note: 'Klik di area demo lalu tekan Tab untuk memunculkannya.',
    code: `<style>
  .skip { position: absolute; left: 8px; top: -40px; background: #1e293b; color: #fff;
          padding: 6px 10px; border-radius: 6px; }
  .skip:focus { top: 8px; }
</style>
<a class="skip" href="#isi">Lewati ke konten</a>
<nav style="margin-top:30px">Navbar panjang...</nav>
<main id="isi" tabindex="-1">Isi utama</main>`,
  },
  'Label formulir': {
    lang: 'html',
    run: true,
    h: 100,
    code: `<label for="nama">Nama lengkap</label><br>
<input id="nama" name="nama" autocomplete="name">
<p>Klik tulisan "Nama lengkap": kolom ikut terfokus karena label terhubung.</p>`,
  },
  'Title & meta description': {
    lang: 'html',
    code: `<title>Kamus Web Dev | Istilah web untuk pemula</title>
<meta name="description" content="Definisi, analogi, dan contoh kode istilah web development dalam bahasa Indonesia." />`,
  },
  'Structured data (JSON-LD)': {
    lang: 'html',
    code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Apa itu Flexbox?",
  "author": { "@type": "Person", "name": "Sari" },
  "datePublished": "2026-11-29"
}
</script>`,
  },
  'Type annotation': {
    lang: 'ts',
    code: `let umur: number = 20;
let nama: string = 'Sari';
let aktif: boolean = true;

function sapa(orang: string): string {
  return 'Halo, ' + orang;
}
sapa(42); // error: angka tidak boleh dikirim ke parameter string`,
  },
  'Interface & type alias': {
    lang: 'ts',
    code: `interface User {
  id: number;
  nama: string;
  email?: string; // opsional
}

const u: User = { id: 1, nama: 'Sari' };`,
  },
  'Union type': {
    lang: 'ts',
    code: `type Status = 'loading' | 'sukses' | 'gagal';
let s: Status = 'loading';
s = 'selesai'; // error: bukan salah satu dari tiga nilai

function cetak(id: string | number) {
  console.log(id);
}`,
  },
  Generics: {
    lang: 'ts',
    code: `function pertama<T>(daftar: T[]): T {
  return daftar[0];
}

const a = pertama([10, 20]);     // tipe: number
const b = pertama(['x', 'y']);   // tipe: string`,
  },
  SELECT: {
    lang: 'sql',
    code: `SELECT nama, email
FROM users
WHERE kota = 'Bandung'
ORDER BY nama ASC
LIMIT 10;`,
  },
  'UPDATE & DELETE': {
    lang: 'sql',
    code: `-- Periksa dulu baris mana yang akan terkena
SELECT * FROM users WHERE id = 7;

UPDATE users SET kota = 'Bogor' WHERE id = 7;
DELETE FROM users WHERE id = 7;

-- BAHAYA: tanpa WHERE, SEMUA baris ikut berubah
-- UPDATE users SET kota = 'Bogor';`,
  },
  'GROUP BY & agregat': {
    lang: 'sql',
    code: `SELECT pelanggan_id, COUNT(*) AS jumlah, SUM(total) AS belanja
FROM pesanan
GROUP BY pelanggan_id
HAVING SUM(total) > 500000
ORDER BY belanja DESC;`,
  },
};
