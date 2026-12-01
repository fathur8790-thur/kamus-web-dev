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

## Pemeriksaan

| Perintah               | Isi                                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------- |
| `npm run verify`       | semua di bawah ini sekaligus (jalankan sebelum push)                                                    |
| `npm run format:check` | format Prettier                                                                                         |
| `npm run lint`         | pola berbahaya di JS (`debugger`, `var`, `==`, `innerHTML` dari template mentah) dan selektor CSS ganda |
| `npm run check`        | berkas dirujuk ada, cache PWA lengkap, versi cocok, data istilah valid                                  |
| `npm test`             | tes unit `js/util.js` dan 15 tes e2e Playwright di `tests/`                                             |

Tes e2e memakai Playwright yang tidak masuk `package.json`. Di lokal pasang sekali dengan
`npm install --no-save playwright && npx playwright install chromium`; di CI sudah otomatis.

### Menulis HTML dari data

Jangan menyusun `innerHTML` dengan template biasa. Pakai `html` dari `js/util.js`: nilai di dalam
`${...}` otomatis di-escape, array dan template `html` bersarang aman, dan `raw('...')`adalah satu-satunya
jalan untuk HTML mentah (hanya untuk konstanta tepercaya).`npm run lint` menolak template mentah.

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
  util.js                   html`` (escape otomatis), raw(), esc(); dimuat paling awal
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

Jalankan `npm run bump` supaya pengguna PWA menerima versi baru. Perintah ini menaikkan versi di
`package.json` dan nama cache di `sw.js` sekaligus (`npm run check` menolak kalau keduanya beda).
Jika menambah berkas CSS/JS, tambahkan juga ke daftar `PRECACHE` di `sw.js`.

## Deploy

File `.nojekyll` wajib ada: tanpa itu GitHub Pages (Jekyll) mengabaikan berkas berawalan garis bawah
seperti `js/data/terms/_init.js`, sehingga halaman tampil kosong.

Unggah folder ini ke Netlify, Vercel, Cloudflare Pages, atau aktifkan GitHub Pages
(Settings > Pages > Deploy from a branch > `main` / root).
