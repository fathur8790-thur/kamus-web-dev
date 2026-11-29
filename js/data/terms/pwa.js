// Kategori: PWA & performa (19 istilah)
TERMS.push(
  {
    c: 'pwa',
    t: 'PWA',
    d: 'Progressive Web App. Situs web yang bisa dipasang di layar utama, jalan layar penuh, bekerja offline, dan mengirim notifikasi, tanpa lewat toko aplikasi. Syaratnya: HTTPS, manifest, dan service worker.',
    a: 'Website yang menyamar menjadi aplikasi.',
  },
  {
    c: 'pwa',
    t: 'Web App Manifest',
    d: 'Berkas JSON yang memberi tahu browser nama, ikon, warna tema, dan mode tampil aplikasi saat dipasang.',
  },
  {
    c: 'pwa',
    t: 'Service Worker',
    d: 'Skrip JavaScript yang berjalan di latar belakang, menjadi perantara antara halaman dan jaringan. Memungkinkan cache, mode offline, dan push notification.',
  },
  {
    c: 'pwa',
    t: 'Installable',
    d: 'Kondisi ketika browser menawarkan “Tambahkan ke layar utama” karena syarat PWA terpenuhi.',
  },
  {
    c: 'pwa',
    t: 'Offline-first',
    d: 'Pendekatan merancang aplikasi agar tetap berfungsi tanpa internet, lalu menyinkronkan data saat tersambung.',
  },
  {
    c: 'pwa',
    t: 'Cache',
    d: 'Salinan berkas yang disimpan sementara agar tidak diunduh ulang. Mempercepat, tetapi sering menjadi sebab “kok perubahan tidak muncul?” (coba hard refresh: Ctrl+Shift+R).',
  },
  {
    c: 'pwa',
    t: 'Push notification',
    d: 'Pesan yang dikirim ke perangkat walau situs tidak sedang dibuka. Perlu izin pengguna.',
  },
  {
    c: 'pwa',
    t: 'Native vs Hybrid vs PWA',
    d: 'Native: aplikasi khusus platform (Swift, Kotlin). Hybrid: kode web dibungkus aplikasi (Capacitor, React Native). PWA: tetap web. Pilih sesuai kebutuhan akses fitur perangkat dan toko aplikasi.',
  },
  {
    c: 'pwa',
    t: 'Progressive enhancement',
    d: 'Membangun fungsi dasar yang jalan di semua browser, lalu menambah fitur canggih bagi yang mendukung.',
  },
  {
    c: 'pwa',
    t: 'Lighthouse',
    d: 'Alat audit di Chrome DevTools yang menilai performa, aksesibilitas, SEO, dan kesiapan PWA dengan skor 0-100.',
  },
  {
    c: 'pwa',
    t: 'Core Web Vitals',
    d: 'Tiga metrik pengalaman Google: LCP (kecepatan konten utama muncul), CLS (stabilitas tata letak, tidak melompat), INP (kecepatan respons terhadap interaksi).',
  },
  {
    c: 'pwa',
    t: 'Lazy loading',
    d: 'Menunda pemuatan gambar atau bagian halaman sampai dibutuhkan (mendekati layar).',
  },
  {
    c: 'pwa',
    t: 'Minify',
    d: 'Memadatkan kode dengan membuang spasi dan komentar agar ukuran berkas kecil.',
  },
  {
    c: 'pwa',
    t: 'CDN',
    d: 'Content Delivery Network. Jaringan server di banyak kota yang menyajikan berkas dari lokasi terdekat pengguna.',
    a: 'Cabang minimarket di tiap kota, bukan satu gudang pusat.',
  },
  {
    c: 'pwa',
    t: 'Optimasi gambar',
    d: 'Gunakan format modern (WebP, AVIF), ukuran sesuai tampilan, dan srcset untuk beda layar. Gambar besar adalah penyebab terbanyak situs lambat.',
  },
  {
    c: 'pwa',
    t: 'SEO',
    d: 'Search Engine Optimization. Upaya agar situs mudah ditemukan di mesin pencari: judul jelas, heading rapi, kecepatan baik, tautan sehat.',
  },
  {
    c: 'pwa',
    t: 'Meta tag & Open Graph',
    d: 'Tag di <head> yang menjelaskan halaman ke mesin pencari (description) dan menentukan judul serta gambar pratinjau saat tautan dibagikan di WhatsApp atau media sosial (og:title, og:image).',
  },
  {
    c: 'pwa',
    t: 'Sitemap & robots.txt',
    d: 'Sitemap adalah daftar halaman untuk mesin pencari. robots.txt mengatur bagian mana yang boleh atau tidak boleh dirayapi.',
  },
  {
    c: 'pwa',
    t: 'Favicon',
    d: 'Ikon kecil di tab browser dan bookmark.',
  }
);
