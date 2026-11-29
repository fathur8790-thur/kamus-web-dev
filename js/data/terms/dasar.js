// Kategori: Dasar web (22 istilah)
TERMS.push(
  {
    c: 'dasar',
    t: 'HTML',
    d: 'Bahasa penanda yang menyusun isi halaman: judul, paragraf, tombol, gambar, form. Bukan bahasa pemrograman, hanya struktur.',
    a: 'Kerangka tulang dan organ sebuah tubuh.',
    p: 'Minta AI memakai semantic HTML (header, main, section, footer), bukan div semua.',
  },
  {
    c: 'dasar',
    t: 'CSS',
    d: 'Bahasa yang mengatur tampilan HTML: warna, font, jarak, posisi, animasi.',
    a: 'Pakaian, dandanan, dan tata letak ruangan.',
  },
  {
    c: 'dasar',
    t: 'JavaScript (JS)',
    d: 'Bahasa pemrograman yang membuat halaman bisa bereaksi: menanggapi klik, memvalidasi form, mengambil data, mengubah tampilan tanpa reload.',
    a: 'Otot dan saraf yang menggerakkan tubuh.',
  },
  {
    c: 'dasar',
    t: 'DOM',
    d: 'Document Object Model. Wujud halaman HTML di memori browser berupa pohon objek yang bisa dibaca dan diubah oleh JavaScript.',
    a: 'Denah rumah yang bisa kamu pindahkan perabotnya lewat kode.',
  },
  {
    c: 'dasar',
    t: 'Browser',
    d: 'Aplikasi yang mengunduh HTML, CSS, dan JS lalu menampilkannya (Chrome, Safari, Firefox, Edge). Tiap browser punya mesin render sendiri, jadi tampilan bisa sedikit berbeda.',
  },
  {
    c: 'dasar',
    t: 'Client & Server',
    d: 'Client adalah perangkat pengguna (browser di HP/laptop) yang meminta data. Server adalah komputer yang menyimpan dan mengirim data itu.',
    a: 'Pelanggan dan dapur restoran.',
  },
  {
    c: 'dasar',
    t: 'Frontend',
    d: 'Semua yang dilihat dan disentuh pengguna: tampilan, tombol, animasi. Berjalan di browser. Bahasa utamanya HTML, CSS, JavaScript.',
  },
  {
    c: 'dasar',
    t: 'Backend',
    d: 'Bagian di balik layar yang berjalan di server: menyimpan data, mengurus login, memproses logika bisnis, mengirim data ke frontend.',
  },
  {
    c: 'dasar',
    t: 'Full-stack',
    d: 'Orang atau proyek yang menangani frontend dan backend sekaligus.',
  },
  {
    c: 'dasar',
    t: 'URL',
    d: 'Alamat lengkap sebuah halaman, misalnya https://contoh.com/produk?id=5. Terdiri dari protokol, domain, path, dan query.',
  },
  {
    c: 'dasar',
    t: 'Domain',
    d: 'Nama alamat situs yang mudah diingat (contoh.com), diterjemahkan oleh DNS menjadi alamat IP server.',
    a: 'Nama toko, sedangkan IP adalah koordinat GPS-nya.',
  },
  {
    c: 'dasar',
    t: 'HTTP / HTTPS',
    d: 'Aturan komunikasi antara browser dan server. HTTPS adalah versi terenkripsi (ada gembok di address bar) dan kini wajib untuk situs yang serius, juga syarat PWA.',
  },
  {
    c: 'dasar',
    t: 'API',
    d: 'Application Programming Interface. Pintu resmi bagi satu program untuk meminta data atau aksi dari program lain. Frontend memanggil API backend untuk mengambil daftar produk, misalnya.',
    a: 'Pelayan restoran: kamu memesan lewat dia, tidak masuk ke dapur.',
  },
  {
    c: 'dasar',
    t: 'JSON',
    d: 'Format teks untuk bertukar data antara frontend dan backend, berbentuk pasangan kunci dan nilai: {"nama":"Budi","umur":25}.',
  },
  {
    c: 'dasar',
    t: 'Async / Await & Promise',
    d: 'Cara JavaScript menangani proses yang butuh waktu (seperti mengambil data dari API) tanpa membekukan tampilan halaman. Promise adalah janji hasil di masa depan; async/await membuat kodenya dibaca berurutan seperti biasa.',
    a: 'Memesan kopi lalu menerima pager: kamu bisa melakukan hal lain sampai kopi siap, tidak berdiri mematung di depan kasir.',
    p: 'Minta AI menangani status loading dan error dengan try/catch saat memakai async/await untuk fetch API.',
  },
  {
    c: 'dasar',
    t: 'Static vs Dynamic site',
    d: 'Situs statis menampilkan file yang sama untuk semua orang (cepat, murah). Situs dinamis membentuk halaman berbeda per pengguna dari database.',
  },
  {
    c: 'dasar',
    t: 'SPA / MPA',
    d: 'Single Page Application memuat satu halaman lalu mengganti isinya lewat JavaScript, terasa seperti aplikasi. Multi Page Application berpindah halaman penuh tiap klik.',
  },
  {
    c: 'dasar',
    t: 'CSR, SSR, SSG',
    d: 'Tiga cara menghasilkan halaman. CSR: dirakit di browser. SSR: dirakit di server tiap permintaan. SSG: dirakit sekali saat build lalu dibagikan sebagai file statis. SSR dan SSG lebih ramah SEO.',
  },
  {
    c: 'dasar',
    t: 'Website vs Web App',
    d: 'Website berisi informasi yang dibaca (profil perusahaan, blog). Web app punya interaksi dan fungsi (dashboard, aplikasi kasir, editor).',
  },
  {
    c: 'dasar',
    t: 'Localhost',
    d: 'Alamat komputermu sendiri (http://localhost:3000). Dipakai menjalankan dan menguji proyek sebelum dipublikasikan.',
  },
  {
    c: 'dasar',
    t: 'Anchor link',
    d: 'Tautan <a href> yang membawa pengguna ke halaman atau bagian lain. Untuk aksi seperti menyimpan atau membuka modal gunakan <button>, bukan anchor.',
    p: 'Minta AI membedakan link (navigasi) dan button (aksi) agar aksesibilitas benar.',
  },
  {
    c: 'dasar',
    t: 'Query parameter',
    d: 'Data tambahan di akhir URL setelah tanda tanya, misalnya /produk?kategori=tech&urut=murah. Dipakai untuk filter, pencarian, dan pagination.',
  }
);
