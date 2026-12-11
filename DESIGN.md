# DESIGN.md — Kamus Web Dev

Panduan sistem desain resmi untuk **Kamus Web Dev** (kamus istilah web development berbahasa Indonesia & Website Playground interaktif). Disusun dengan mempertahankan identitas asli **kertas hangat, tinta editorial, dan hijau papan tulis** sambil menerapkan disiplin konsistensi token dari benchmark `claude` (warm editorial) dan `mintlify` (developer documentation).

---

## 1. Filosofi Visual

- **Dunia visual:** Buku catatan dan kamus cetak yang tenang, rapi, dan ramah dibaca lama — bukan tampilan marketing mencolok atau abu-abu dingin.
- **Permukaan utama:** Kertas krem hangat (`--bg: #f6f2ea`) di mode terang dan arang hangat (`--bg: #161513`) di mode gelap.
- **Satu aksen utama:** Hijau papan tulis (`--accent: #1f6f5c` terang / `#6fcdb0` gelap) dipakai strategis untuk CTA utama, status aktif, dan indikator kemajuan.
- **Elevasi:** _Color-block & hairline first, shadow subtle._ Bayangan memakai tinta hangat (`rgb(31 27 22 / ...)`), bukan biru/slate dingin.
- **Permukaan kode:** Seluruh blok kode (contoh kode Kamus & Code View Playground) memakai satu permukaan arang gelap hangat (`--code-bg: #1b1916`) agar kontras tinggi, nyaman dibaca, dan tidak berbenturan suhu warna dengan kertas krem.

---

## 2. Token Warna (`css/tokens.css`)

| Peran              | Token                         | Terang                | Gelap                 | Penggunaan                               |
| ------------------ | ----------------------------- | --------------------- | --------------------- | ---------------------------------------- |
| Kanvas utama       | `--bg`                        | `#f6f2ea`             | `#161513`             | Latar halaman utama                      |
| Permukaan kartu    | `--surface`                   | `#fffdf9`             | `#1e1c19`             | Kartu istilah, panel, sidebar, input     |
| Permukaan lembut   | `--surface2`                  | `#efe9dd`             | `#272420`             | Segmented track, chrome, meter kosong    |
| Tinta judul        | `--ink`                       | `#1f1b16`             | `#efe9de`             | Heading, label aktif, angka utama        |
| Tinta paragraf     | `--body-ink`                  | `#342f28`             | `#d8d2c7`             | Teks definisi & paragraf panjang         |
| Teks sekunder      | `--muted`                     | `#5e554a`             | `#aaa398`             | Subjudul, metadata, label nonaktif       |
| Garis batas        | `--line`                      | `#ddd4c4`             | `#34312b`             | Border hairline 1px                      |
| Aksen utama        | `--accent`                    | `#1f6f5c`             | `#6fcdb0`             | CTA utama, link, indikator aktif         |
| Teks di atas aksen | `--accent-ink`                | `#ffffff`             | `#10201b`             | Teks pada tombol solid `--accent`        |
| Aksen lembut       | `--accent-soft`               | `#dcefe8`             | `#1c3a32`             | Highlight menu aktif, badge lembut       |
| Status paham       | `--ok` / `--ok-soft`          | `#0f7a4a` / `#dff1e6` | `#6ee0a6` / `#1a3a2b` | Tombol paham, jawaban benar              |
| Tips prompt        | `--tip` / `--tip-line`        | `#fff6d6` / `#ecd37a` | `#2a2410` / `#5c4d16` | Kotak tips prompt                        |
| Blok kode          | `--code-bg` / `--code-head`   | `#1b1916` / `#24211d` | `#12110f` / `#1a1815` | Semua contoh kode & Code View            |
| Teks kode          | `--code-ink` / `--code-muted` | `#f0ebe2` / `#a69f93` | `#f0ebe2` / `#9c9589` | Isi kode & label bahasa                  |
| Warna kategori     | `--c-<kategori>`              | 19 token kontras AA   | 19 token terang dark  | Dot sidebar, judul kartu, aksen kategori |

---

## 3. Tipografi

- **Display / Heading:** `'Newsreader', Georgia, 'Times New Roman', serif` (`font-weight: 500`, tracking rapat `-0.015em` hingga `-0.02em`). Jangan gunakan bold berat (`700`) pada serif.
- **Body / UI:** `'Figtree', system-ui, sans-serif` (bobot `400` untuk isi, `500–600` untuk kontrol & label).
- **Code / Angka:** `'JetBrains Mono', ui-monospace, Menlo, monospace` + `font-variant-numeric: tabular-nums` untuk counter & angka progres.

### Skala Ukuran (Lantai Minimum `12px`)

| Token         | Ukuran                           | Penggunaan                                                                           |
| ------------- | -------------------------------- | ------------------------------------------------------------------------------------ |
| `--text-xs`   | `0.75rem` (`12px`)               | Lantai minimum: label kategori sidebar, badge bahasa kode, shortcut `<kbd>`, counter |
| `--text-sm`   | `0.84rem` (`~13.5px`)            | Teks sekunder, analogi, tips, tombol kontrol, navigasi sub-item                      |
| `--text-base` | `0.94rem` (`15px`)               | Paragraf body, definisi kartu istilah, input pencarian                               |
| `--text-lg`   | `1.15rem` (`~18.4px`)            | Judul kategori (`h2`), sub-panel                                                     |
| `--text-xl`   | `clamp(1.45rem, 2.8vw, 1.95rem)` | Judul halaman bagian (`h1` Kamus, Jalur, Alur, Progres)                              |
| `--text-2xl`  | `clamp(1.9rem, 4vw, 2.8rem)`     | Hero Beranda & Playground (`h1`)                                                     |

---

## 4. Bentuk (Border Radius) & Elevasi

Jangan mencampur nilai radius berjarak 1px (`9px`, `10px`, `11px`, `13px`) pada keluarga komponen yang sama. Gunakan 4 token resmi:

| Token      | Nilai    | Penggunaan                                                    |
| ---------- | -------- | ------------------------------------------------------------- |
| `--r-sm`   | `6px`    | Tombol salin, badge kode, chip mikro, `<kbd>`                 |
| `--r-md`   | `8px`    | Tombol utama/sekunder, input pencarian, tab, item sidebar     |
| `--r-lg`   | `12px`   | Kartu istilah, panel konten, dialog, menu dropdown, blok kode |
| `--r-pill` | `9999px` | Pill tag, tombol istilah jalur/alur, tombol centang bulat     |

- `--shadow-sm`: bayangan istirahat kartu tipis bertinta hangat (`0 2px 8px rgb(31 27 22 / 5%)`).
- `--shadow-md`: elevasi hover kartu & dropdown mengambang (`0 8px 24px rgb(31 27 22 / 10%)`).

---

## 5. Pola Komponen & Tata Letak

1. **Tombol:**
   - `.btn-primary`: solid `--accent` + `--accent-ink`, dipakai maksimal 1–2 CTA utama per viewport.
   - `.btn-secondary` / `.reset-btn`: permukaan `--surface` dengan border hairline `--line`.
   - Semua tombol interaktif mendukung umpan balik tekan `:active` (`scale(0.96)`, 120ms `--ease`).
2. **Search Bar Top Bar:** Menampilkan `<kbd>/</kbd>` (`12px`) di sisi kanan pada desktop; menghilang saat fokus atau di mobile.
3. **Kartu Istilah Kamus:**
   - Grid `repeat(auto-fill, minmax(min(100%, 17.5rem), 1fr))` dengan padding lega (`1rem 1.05rem`), tinggi simetris per baris, dan tombol aksi rata bawah (`.card-foot` dengan `margin-top: auto`).
   - Aksi berat (**Contoh kode + demo** dan **Peta hubungan**) dibuka di dalam modal `<dialog class="term-dlg">` melayang (lebar hingga `680px`, backdrop gelap, `Escape` & klik luar untuk menutup, klik node peta hubungan otomatis menutup modal dan melompat ke istilah tujuan) agar grid kartu selalu tenang, rapat, dan contoh kode lebih lapang dibaca.
   - Lingkaran `.know` wajib terbaca jelas di mode gelap maupun terang.
4. **Blok Kode (`.ex-code` & `#pg-code`):**
   - Wadah gelap hangat (`--code-bg`) dengan header bar menyatu (`--code-head`) berisi label bahasa + tombol salin berikon morph.
   - Baris kode tidak dibungkus paksa — izinkan scroll horizontal bersih di dalam blok kode.
5. **Tab & Dropdown Responsif:**
   - Desktop (`> 42rem`): segmented tab indicator **1 baris utuh** (`flex-wrap: nowrap`).
   - Mobile (`<= 42rem`): otomatis berubah menjadi dropdown rapi (`.tab-dd`) dengan target sentuh minimal `44px`.
6. **Aksesibilitas & Motion:**
   - Cincin fokus ganda (`:focus-visible`) terbaca di latar terang & gelap.
   - Seluruh animasi/transisi wajib mematuhi `@media (prefers-reduced-motion: reduce)` (0 animasi aktif).

---

## 6. Do's & Don'ts

### Do

- Pertahankan kanvas krem hangat (`#f6f2ea`) dan arang hangat (`#161513`) — jangan beralih ke putih polos atau abu-abu dingin.
- Gunakan `Newsreader` bobot `500` untuk judul halaman (`H1 > H2 > H3`).
- Gunakan token `--r-*`, `--shadow-*`, `--text-*`, dan `--code-*` dari `css/tokens.css` alih-alih nilai hex atau pixel acak.
- Jaga ukuran teks nyata di luar `#playground` selalu `>= 12px`.

### Don't

- Jangan pakai shadow biru/dingin (`#1b2b48...`) di atas permukaan krem hangat.
- Jangan biarkan kontrol tab/stepper desktop terpotong dengan scrollbar OS kasar.
- Jangan menaruh selektor CSS tingkat atas yang sama dua kali dalam satu berkas (dicek oleh `npm run lint`).
- Jangan menyusun `innerHTML` dengan template mentah berisi `${...}` — selalu pakai `` html`...` `` dari `js/util.js`.
