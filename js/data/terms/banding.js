// Kategori: Perbandingan istilah (X vs Y)
TERMS.push(
  {
    c: 'banding',
    t: 'let vs const vs var',
    d: 'const untuk nilai yang tidak diganti ulang (default terbaik), let untuk yang berubah. var adalah cara lama dengan perilaku scope yang membingungkan, jadi hindari di kode baru. Catatan: const pada objek atau array tetap mengizinkan isinya diubah.',
  },
  {
    c: 'banding',
    t: '== vs ===',
    d: '=== membandingkan nilai sekaligus tipe (5 === "5" bernilai false). == mengubah tipe diam-diam (5 == "5" bernilai true), sumber bug yang halus. Pakai === sebagai kebiasaan.',
  },
  {
    c: 'banding',
    t: 'null vs undefined',
    d: 'undefined berarti “belum diberi nilai” (variabel tanpa isi, properti yang tidak ada). null berarti “sengaja kosong”. Keduanya bernilai falsy, tapi null !== undefined.',
  },
  {
    c: 'banding',
    t: 'localStorage vs sessionStorage vs cookie',
    d: 'localStorage tersimpan sampai dihapus. sessionStorage hilang saat tab ditutup. Cookie ikut terkirim ke server di setiap request dan bisa kedaluwarsa. Untuk token login, cookie dengan HttpOnly lebih aman karena tidak terbaca JavaScript.',
  },
  {
    c: 'banding',
    t: 'Session vs JWT',
    d: 'Session menyimpan status login di server, browser hanya memegang ID. JWT adalah token bertanda tangan yang membawa datanya sendiri dan diperiksa tanpa mencari ke server. JWT sulit dicabut sebelum kedaluwarsa, jadi masa berlakunya sebaiknya pendek.',
  },
  {
    c: 'banding',
    t: 'GET vs POST',
    d: 'GET mengambil data dan parameternya terlihat di URL, jadi tidak untuk data sensitif. POST mengirim data di badan request untuk membuat atau mengubah sesuatu. GET seharusnya tidak mengubah data di server.',
  },
  {
    c: 'banding',
    t: 'REST vs GraphQL',
    d: 'REST memakai banyak endpoint (/users, /users/1/posts), tiap endpoint mengembalikan bentuk tetap. GraphQL memakai satu endpoint dan klien menyebutkan field yang diinginkan. REST lebih sederhana dimulai, GraphQL lebih fleksibel untuk data yang saling terkait.',
  },
  {
    c: 'banding',
    t: 'class vs id (CSS)',
    d: 'class (.kartu) boleh dipakai banyak elemen dan satu elemen boleh punya beberapa class. id (#header) harus unik per halaman. Untuk gaya, pilih class karena lebih fleksibel dan spesifisitasnya lebih rendah.',
  },
  {
    c: 'banding',
    t: 'margin vs padding',
    d: 'padding adalah jarak di dalam elemen (antara isi dan tepinya, ikut terkena warna latar). margin adalah jarak di luar elemen, memisahkannya dari tetangga. Margin vertikal antarelemen bisa menyatu (margin collapse).',
    a: 'Padding itu bantalan di dalam kotak. Margin itu jarak antar kotak.',
  },
  {
    c: 'banding',
    t: 'display: none vs visibility: hidden',
    d: 'display: none membuat elemen hilang sepenuhnya dan tidak memakai ruang, juga tidak dibaca pembaca layar. visibility: hidden menyembunyikan tampilannya tetapi ruangnya tetap ada.',
  },
  {
    c: 'banding',
    t: 'inline vs block vs inline-block',
    d: 'block mengambil satu baris penuh dan bisa diatur lebar dan tingginya (div, p). inline mengalir bersama teks dan tidak bisa diatur lebar-tingginya (span, a). inline-block mengalir seperti inline tapi bisa diatur ukurannya.',
  },
  {
    c: 'banding',
    t: 'Flexbox vs Grid',
    d: 'Flexbox menata satu dimensi (satu baris atau satu kolom), cocok untuk navbar atau deretan tombol. Grid menata dua dimensi (baris dan kolom sekaligus), cocok untuk kerangka halaman dan galeri. Keduanya sering dipakai bersama.',
  },
  {
    c: 'banding',
    t: 'Mobile-first vs desktop-first',
    d: 'Mobile-first menulis gaya dasar untuk layar kecil, lalu menambah dengan min-width untuk layar besar. Desktop-first sebaliknya, dengan max-width. Mobile-first biasanya menghasilkan CSS lebih ringkas dan memaksa fokus pada isi penting.',
  },
  {
    c: 'banding',
    t: 'dependencies vs devDependencies',
    d: 'dependencies dibutuhkan aplikasi saat berjalan (react). devDependencies hanya dibutuhkan saat mengembangkan (prettier, eslint, vite). npm install --save-dev menambah yang kedua.',
  },
  {
    c: 'banding',
    t: 'Git vs GitHub',
    d: 'Git adalah alat di komputermu yang mencatat riwayat perubahan, bekerja tanpa internet. GitHub adalah layanan online untuk menyimpan repo Git dan berkolaborasi (Pull Request, Issue, Actions). Alternatifnya GitLab dan Bitbucket.',
    a: 'Git itu buku catatan. GitHub itu rak bersama tempat catatan itu disimpan dan dibaca tim.',
  }
);
