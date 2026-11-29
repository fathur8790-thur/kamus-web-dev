// Kategori: Frontend lanjutan (12 istilah)
TERMS.push(
  {
    c: 'frontend',
    t: 'React Hooks',
    d: 'Fungsi khusus React seperti useState, useEffect, dan useMemo untuk memakai fitur React di function component. Setiap hook punya aturan pemakaian; jangan dipanggil secara kondisional.',
    a: 'Seperti alat khusus yang dipakai pada tahap tertentu dalam proses kerja.',
    p: 'Minta AI menjelaskan alasan penggunaan setiap hook dan dependency-nya.',
  },
  {
    c: 'frontend',
    t: 'useState',
    d: 'Hook React untuk menyimpan state lokal component. Saat setter dipanggil, React menjadwalkan render ulang dengan nilai terbaru.',
    a: 'Catatan kecil yang dapat berubah dan memengaruhi tampilan.',
    p: 'Tanyakan state apa yang dibutuhkan dan siapa pemilik state tersebut.',
  },
  {
    c: 'frontend',
    t: 'useEffect',
    d: 'Hook untuk menyinkronkan component dengan sistem di luar React, misalnya subscription atau API tertentu. Bukan tempat default untuk semua logika.',
    a: 'Petugas yang menjalankan pekerjaan sampingan saat kondisi tertentu berubah.',
    p: 'Pastikan AI menjelaskan dependency dan cleanup function.',
  },
  {
    c: 'frontend',
    t: 'Controlled component',
    d: 'Elemen form yang nilainya dikendalikan oleh state React melalui value dan onChange.',
    a: 'Formulir yang sumber nilainya ada di aplikasi, bukan hanya di browser.',
  },
  {
    c: 'frontend',
    t: 'State management',
    d: 'Pola atau alat untuk mengatur data yang berubah dan dibutuhkan beberapa bagian aplikasi. Bisa lokal, Context, Redux, Zustand, dan lainnya.',
    a: 'Sistem pencatatan bersama agar semua bagian melihat data yang konsisten.',
  },
  {
    c: 'frontend',
    t: 'Context API',
    d: 'Fitur React untuk membagikan nilai ke component di bawah provider tanpa meneruskan props di setiap tingkat.',
    a: 'Saluran pengumuman untuk satu kelompok component.',
  },
  {
    c: 'frontend',
    t: 'Custom Hook',
    d: 'Fungsi JavaScript yang namanya diawali use dan menggabungkan logika hook agar bisa digunakan ulang.',
    a: 'Paket prosedur yang dapat dipakai di beberapa bagian aplikasi.',
  },
  {
    c: 'frontend',
    t: 'Error Boundary',
    d: 'Component React yang menangkap error saat render pada subtree tertentu dan menampilkan fallback UI. Tidak menangkap semua jenis error, misalnya error event handler biasa.',
    a: 'Jaring pengaman untuk satu area aplikasi.',
  },
  {
    c: 'frontend',
    t: 'Code splitting',
    d: 'Memecah bundle JavaScript menjadi beberapa bagian agar browser tidak perlu mengunduh seluruh kode di awal.',
    a: 'Membagi buku besar menjadi bab yang diambil sesuai kebutuhan.',
  },
  {
    c: 'frontend',
    t: 'Virtual DOM',
    d: 'Representasi UI yang dikelola React untuk menghitung perubahan yang diperlukan sebelum memperbarui DOM browser. Bukan pengganti DOM browser.',
    a: 'Rancangan sementara untuk membandingkan perubahan sebelum memperbarui halaman.',
  },
  {
    c: 'frontend',
    t: 'Event handling',
    d: 'Kode yang menanggapi kejadian di halaman seperti click, submit, input, atau keydown. Contoh: addEventListener("click", fungsi) atau onClick di React.',
  },
  {
    c: 'frontend',
    t: 'Array mapping',
    d: 'Mengubah setiap item array menjadi sesuatu yang baru dengan .map(). Di React dipakai untuk menampilkan banyak komponen dari satu daftar data, misalnya Product Card dari array produk.',
    p: 'Ingatkan AI memberi key yang unik pada setiap item hasil map.',
  }
);
