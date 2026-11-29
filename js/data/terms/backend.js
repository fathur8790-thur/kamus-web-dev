// Kategori: Backend & data (31 istilah)
TERMS.push(
  {
    c: 'backend',
    t: 'Database',
    d: 'Tempat data disimpan secara terstruktur (pengguna, pesanan, artikel).',
  },
  {
    c: 'backend',
    t: 'SQL vs NoSQL',
    d: 'SQL (PostgreSQL, MySQL) menyimpan data dalam tabel berhubungan dengan skema tetap. NoSQL (MongoDB, Firestore) menyimpan dokumen fleksibel. Untuk pemula, PostgreSQL adalah pilihan aman.',
  },
  {
    c: 'backend',
    t: 'ORM',
    d: 'Alat untuk mengakses database memakai kode bahasa pemrograman, bukan menulis SQL langsung (Prisma, Drizzle).',
  },
  {
    c: 'backend',
    t: 'CRUD',
    d: 'Create, Read, Update, Delete: empat operasi dasar data. Hampir semua aplikasi bisnis adalah CRUD dengan tampilan bagus.',
  },
  {
    c: 'backend',
    t: 'REST API',
    d: 'Gaya merancang API dengan alamat per sumber daya (/produk, /produk/5) dan metode HTTP: GET (ambil), POST (buat), PUT/PATCH (ubah), DELETE (hapus).',
  },
  {
    c: 'backend',
    t: 'GraphQL',
    d: 'Alternatif REST: klien menulis query yang meminta persis field yang dibutuhkan lewat satu endpoint.',
  },
  {
    c: 'backend',
    t: 'Endpoint',
    d: 'Satu alamat spesifik di API yang menangani satu jenis permintaan.',
  },
  {
    c: 'backend',
    t: 'Middleware',
    d: 'Kode perantara yang dijalankan sebelum permintaan mencapai halaman atau API tujuan. Umumnya dipakai untuk mengecek status login, mencatat log, atau membatasi akses.',
    a: 'Pos pemeriksaan tiket sebelum pengunjung masuk ke area konser.',
  },
  {
    c: 'backend',
    t: 'Status code',
    d: 'Angka balasan server: 200 berhasil, 201 dibuat, 400 permintaan salah, 401 belum login, 403 dilarang, 404 tidak ditemukan, 500 error di server.',
  },
  {
    c: 'backend',
    t: 'Authentication vs Authorization',
    d: 'Authentication: membuktikan siapa kamu (login). Authorization: menentukan apa yang boleh kamu lakukan (admin vs pengguna biasa).',
    a: 'Satpam memeriksa KTP di pintu, lalu kartu akses menentukan lantai yang bisa kamu masuki.',
  },
  {
    c: 'backend',
    t: 'Token / JWT',
    d: 'Token yang memuat klaim dan biasanya ditandatangani secara digital. JWT tidak otomatis terenkripsi; payload pada JWT biasa dapat dibaca, jadi jangan menyimpan rahasia di dalamnya. Cara penyimpanan dan pengiriman token harus dirancang dengan aman.',
  },
  {
    c: 'backend',
    t: 'Session & Cookie',
    d: 'Cookie adalah data kecil yang disimpan browser dan dikirim otomatis ke server. Session adalah catatan login di server yang dikenali lewat cookie.',
  },
  {
    c: 'backend',
    t: 'localStorage',
    d: 'Penyimpanan key-value di browser yang umumnya bertahan setelah tab ditutup. Kapasitas dan kebijakan dapat berbeda antarbrowser. Data hanya tersedia pada origin dan profil browser tersebut; jangan simpan password, token sensitif, atau rahasia di sini.',
  },
  {
    c: 'backend',
    t: 'OAuth / Social login',
    d: 'Masuk memakai akun Google, GitHub, dan sebagainya tanpa membuat kata sandi baru.',
  },
  {
    c: 'backend',
    t: 'Environment variable (.env)',
    d: 'Pengaturan dan rahasia (API key, password database) yang disimpan di luar kode, di berkas .env. Jangan pernah di-commit ke GitHub.',
  },
  {
    c: 'backend',
    t: 'CORS',
    d: 'Aturan keamanan browser yang membatasi situs memanggil API di domain lain, kecuali server mengizinkan. Pesan error CORS di Console sangat umum dijumpai pemula.',
  },
  {
    c: 'backend',
    t: 'Webhook',
    d: 'Server lain yang memanggil alamatmu saat suatu peristiwa terjadi (pembayaran sukses). Kebalikan dari kamu terus bertanya.',
    a: 'Ditelepon kabar, bukan mengecek tiap menit.',
  },
  {
    c: 'backend',
    t: 'BaaS',
    d: 'Backend as a Service. Layanan backend siap pakai (database, login, penyimpanan berkas) seperti Supabase dan Firebase. Pilihan cepat untuk MVP tanpa membangun server sendiri.',
  },
  {
    c: 'backend',
    t: 'Serverless',
    d: 'Menjalankan fungsi backend tanpa mengelola server secara langsung. Infrastruktur tetap ada dan biaya mengikuti model penyedia, misalnya jumlah request, durasi, komputasi, atau kuota paket; bukan selalu hanya membayar saat dipanggil.',
  },
  {
    c: 'backend',
    t: 'Realtime / WebSocket',
    d: 'Koneksi dua arah yang tetap terbuka untuk data langsung: chat, notifikasi, posisi kurir.',
  },
  {
    c: 'backend',
    t: 'Rate limiting',
    d: 'Pembatasan jumlah permintaan per waktu agar API tidak disalahgunakan atau dibanjiri.',
  },
  {
    c: 'backend',
    t: 'Database schema',
    d: 'Rancangan struktur database: tabel/collection, kolom/field, tipe data, dan relasi.',
    a: 'Denah lemari arsip: jenis laci dan isi yang boleh disimpan.',
  },
  {
    c: 'backend',
    t: 'Primary key',
    d: 'Kolom atau kumpulan kolom yang mengidentifikasi setiap baris secara unik.',
    a: 'Nomor identitas unik untuk setiap record.',
  },
  {
    c: 'backend',
    t: 'Foreign key',
    d: 'Kolom yang merujuk primary key atau key unik pada tabel lain untuk menjaga hubungan data.',
    a: 'Nomor referensi yang menghubungkan dua arsip.',
  },
  {
    c: 'backend',
    t: 'JOIN',
    d: 'Operasi SQL untuk menggabungkan baris dari beberapa tabel berdasarkan kondisi relasi.',
    a: 'Menggabungkan dua daftar menggunakan nomor yang sama.',
  },
  {
    c: 'backend',
    t: 'Index database',
    d: 'Struktur tambahan untuk mempercepat pencarian data tertentu, dengan konsekuensi tambahan ruang dan biaya saat data ditulis.',
    a: 'Indeks buku: pencarian lebih cepat, tetapi perlu dirawat.',
  },
  {
    c: 'backend',
    t: 'Database migration',
    d: 'Perubahan skema database yang dikelola sebagai versi, agar perubahan dapat diterapkan secara terkontrol di lingkungan berbeda.',
    a: 'Catatan renovasi database tahap demi tahap.',
  },
  {
    c: 'backend',
    t: 'Request & Response',
    d: 'Request adalah permintaan client ke server; response adalah balasan server yang berisi status, header, dan kadang body data.',
    a: 'Pelanggan memesan, server memberi jawaban.',
  },
  {
    c: 'backend',
    t: 'Server-side validation',
    d: 'Pemeriksaan data di server sebelum diproses atau disimpan. Validasi frontend membantu UX tetapi tidak menggantikan validasi server.',
    a: 'Petugas loket tetap memeriksa dokumen meski formulir sudah diperiksa sendiri.',
  },
  {
    c: 'backend',
    t: 'Transaction',
    d: 'Sekumpulan operasi database yang diperlakukan sebagai satu unit; prinsip ACID membantu menjaga konsistensi.',
    a: 'Satu paket transaksi yang harus berhasil utuh atau dibatalkan.',
  },
  {
    c: 'backend',
    t: 'POST request',
    d: 'Metode HTTP untuk mengirim data baru ke server, misalnya mendaftarkan email newsletter atau membuat pesanan. Data dikirim di body permintaan, bukan di URL.',
  }
);
