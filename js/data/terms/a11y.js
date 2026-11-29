// Kategori: Aksesibilitas & SEO
TERMS.push(
  {
    c: 'a11y',
    t: 'Alt text',
    d: 'Atribut alt pada gambar: deskripsi singkat yang dibaca pembaca layar dan tampil jika gambar gagal dimuat. Gambar murni hiasan diberi alt="" agar dilewati.',
    a: 'Keterangan foto untuk orang yang tidak bisa melihat fotonya.',
  },
  {
    c: 'a11y',
    t: 'ARIA',
    d: 'Atribut tambahan (role, aria-label, aria-expanded) yang memberi tahu teknologi bantu apa fungsi dan status sebuah elemen. Aturan emasnya: pakai elemen HTML asli dulu (button, nav), ARIA hanya jika tidak cukup.',
  },
  {
    c: 'a11y',
    t: 'Landmark',
    d: 'Elemen yang menandai wilayah utama halaman: header, nav, main, footer. Pengguna pembaca layar bisa melompat antarwilayah tanpa membaca semuanya. Idealnya satu main per halaman.',
  },
  {
    c: 'a11y',
    t: 'Navigasi keyboard & fokus',
    d: 'Semua fungsi harus bisa dipakai tanpa mouse: Tab untuk maju, Shift+Tab mundur, Enter atau Spasi untuk menekan. Cincin fokus harus terlihat jelas, dan jangan menghapus outline tanpa penggantinya.',
  },
  {
    c: 'a11y',
    t: 'Skip link',
    d: 'Tautan pertama di halaman (“Lewati ke konten”) yang muncul saat fokus. Pengguna keyboard bisa melompati navbar yang panjang langsung ke isi.',
  },
  {
    c: 'a11y',
    t: 'Screen reader',
    d: 'Perangkat lunak yang membacakan isi layar, misalnya NVDA, JAWS, VoiceOver, dan TalkBack. Ia bergantung pada struktur HTML yang benar, bukan pada tampilan visual.',
  },
  {
    c: 'a11y',
    t: 'Label formulir',
    d: 'Setiap input harus punya label yang terhubung (label for/id). Placeholder bukan pengganti label karena hilang saat mengetik dan kontrasnya sering rendah. Pesan error juga perlu dibaca pembaca layar.',
  },
  {
    c: 'a11y',
    t: 'Hierarki heading',
    d: 'Satu h1 per halaman, lalu h2, h3 secara berurutan tanpa melompat. Heading dipakai untuk struktur, bukan untuk membesarkan teks. Pembaca layar dan mesin pencari sama-sama memakainya sebagai daftar isi.',
  },
  {
    c: 'a11y',
    t: 'prefers-reduced-motion',
    d: 'Media query yang mendeteksi pengguna yang meminta animasi dikurangi di sistemnya. Hormati dengan mematikan animasi besar, parallax, atau gerak otomatis, karena sebagian orang pusing atau mual karenanya.',
  },
  {
    c: 'a11y',
    t: 'Teks tautan yang jelas',
    d: 'Teks link harus bermakna di luar konteks: “Baca panduan harga”, bukan “klik di sini”. Pembaca layar sering membacakan daftar semua link, dan mesin pencari ikut membaca teksnya.',
  },
  {
    c: 'a11y',
    t: 'Title & meta description',
    d: 'Title adalah judul di tab browser dan judul hasil pencarian. Meta description adalah ringkasan di bawahnya. Buat unik per halaman, title sekitar 50–60 karakter, description sekitar 150 karakter.',
  },
  {
    c: 'a11y',
    t: 'Canonical URL',
    d: 'Tag link rel="canonical" yang menunjuk alamat utama sebuah halaman, agar mesin pencari tidak menganggap versi dengan parameter atau domain berbeda sebagai konten ganda.',
  },
  {
    c: 'a11y',
    t: 'Structured data (JSON-LD)',
    d: 'Blok JSON di halaman yang menjelaskan isinya kepada mesin pencari (produk, artikel, FAQ) memakai kosakata schema.org. Bisa memunculkan hasil pencarian yang lebih kaya, tapi tidak menjamin tampil.',
  },
  {
    c: 'a11y',
    t: 'Crawling & indexing',
    d: 'Crawler mengunjungi dan membaca halamanmu, lalu indexing menyimpannya agar bisa muncul di pencarian. Halaman yang bergantung penuh pada JavaScript atau diblokir robots.txt bisa gagal diindeks.',
  }
);
