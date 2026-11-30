# Kamus Web Dev

Kamus istilah web development (362 istilah, 19 kategori, 64 contoh kode, jalur belajar 3 tingkat, kuis per kategori, peta hubungan) dan **Website Playground** interaktif
(toko demo dengan komponen yang bisa diklik, diperiksa, dan dilatih). Bisa dipasang sebagai PWA.

Tanpa build tool: HTML, CSS, dan JavaScript biasa. Dependency npm hanya untuk pengembangan (server lokal dan Prettier).

## Menjalankan

Service worker (PWA) hanya aktif lewat `localhost` atau HTTPS.

- Terminal: `npm install` sekali, lalu `npm start` dan buka http://localhost:3000.
- VS Code: pasang ekstensi **Live Server**, klik kanan `index.html`, pilih _Open with Live Server_.
- Membuka `index.html` langsung (file://) tetap bisa, hanya fitur PWA yang tidak aktif.

## Format kode

Prettier mengatur format (konfigurasi di `.prettierrc.json`, juga otomatis saat simpan di VS Code).

- `npm run format` merapikan semua berkas.
- `npm run format:check` hanya memeriksa, cocok untuk CI.

Menjalankan `npm run format` pertama kali akan mengubah banyak baris sekaligus. Commit hasilnya
terpisah dari perubahan fitur supaya riwayat Git tetap mudah dibaca.

## Struktur

```
index.html                  kerangka halaman + urutan pemuatan CSS/JS
package.json                skrip npm (start, format) dan devDependencies
.prettierrc.json            aturan format Prettier
manifest.webmanifest        konfigurasi PWA
sw.js                       service worker (cache offline)
icons/                      ikon PWA
css/
  tokens.css                warna, font, tema terang/gelap  <- ubah warna di sini
  base.css                  reset dan elemen dasar
  layout.css                top bar, intro, peta anatomi, urutan belajar
  shell.css                 layout sidebar (ciut jadi ikon, laci di HP), dimuat terakhir
  kamus.css                 filter, kartu istilah
  playground-shell.css      tree, inspector, code view, practice
  playground-store.css      toko demo + modal/drawer/toast di dalam preview
  responsive.css            media query, dimuat terakhir
js/
  data/
    categories.js           daftar kategori Kamus
    terms/<kategori>.js     istilah per kategori
    examples.js             contoh kode per istilah (demo berjalan di iframe sandbox)
    pg-map.js               istilah yang punya tombol "Coba di Playground"
    components.js           penjelasan + contoh kode tiap komponen Playground
    catalog.js              produk toko demo
    quiz.js                 soal mode Practice
  flow.js                   peta interaktif Alur kerja GitHub (css/flow.css)
  nav.js                    sidebar + router hash (#/beranda, #/kamus/<kategori>, #/playground, dst.)
  kamus.js                  logika halaman Kamus
  playground.js             logika Playground
  pwa.js                    registrasi service worker, tombol pasang
```

Navigasi: tiap menu sidebar adalah satu `.view` di `index.html` (atribut `data-view`). Pengelompokan
kategori di sidebar diatur oleh `GROUPS` di `js/nav.js`.

## Tugas umum

**Menambah istilah**: buka `js/data/terms/<kategori>.js`, tambahkan objek baru:

```js
{
  c: "css", t: "Nama istilah",
  d: "Penjelasan singkat.",
  a: "Analogi (opsional)",
  p: "Tips prompt (opsional)"
}
```

**Menambah contoh kode**: tambah entri di `js/data/examples.js` dengan kunci yang sama persis
dengan nama istilah: `{ lang, code, run?, h?, note? }`. `run: true` menjalankan kode sebagai
halaman HTML di iframe terisolasi. Di dalam kode, tulis `\\n` (bukan `\n`) dan hindari backtick.
`npm run check` memeriksa nama istilah, kategori, dan warna.

**Jalur belajar**: edit `js/data/levels.js` (tingkat, langkah, daftar istilah). **Kuis** dibuat
otomatis dari definisi tiap istilah, tanpa soal tertulis. **Peta hubungan** dihitung otomatis oleh
`js/relasi.js` dari istilah yang saling menyebut; untuk istilah perbandingan, atur manual di `EXTRA`.

**Menambah kategori**: tambah baris di `js/data/categories.js`, buat `js/data/terms/<k>.js`,
tambah token warna `--c-<k>` (terang dan gelap) di `css/tokens.css`, lalu daftarkan
`<script>` baru di `index.html` setelah `_init.js`.

**Menambah soal Practice**: tambah objek di `js/data/quiz.js`.

**Menambah komponen Playground**: entri di `js/data/components.js`, tombol di Component Tree
(`index.html`), dan atribut `data-component="id"` pada elemen toko demo.

## Saat mengubah berkas

Naikkan `VERSION` di `sw.js` supaya pengguna PWA menerima versi baru. Jika menambah berkas
CSS/JS, tambahkan juga ke daftar `PRECACHE` di `sw.js`.

## Deploy

File `.nojekyll` wajib ada: tanpa itu GitHub Pages (Jekyll) mengabaikan berkas berawalan garis bawah
seperti `js/data/terms/_init.js`, sehingga halaman tampil kosong.

Unggah folder ini ke Netlify, Vercel, Cloudflare Pages, atau aktifkan GitHub Pages
(Settings > Pages > Deploy from a branch > `main` / root).
