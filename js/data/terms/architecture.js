// Kategori: Arsitektur aplikasi (8 istilah)
TERMS.push(
  {
    c: 'architecture',
    t: 'Separation of concerns',
    d: 'Memisahkan tanggung jawab agar UI, aturan bisnis, dan akses data tidak tercampur tanpa alasan.',
    a: 'Setiap bagian punya pekerjaan yang jelas.',
  },
  {
    c: 'architecture',
    t: 'MVC',
    d: 'Model-View-Controller: pola pemisahan data, tampilan, dan pengendali alur. Implementasi dapat berbeda antarframework.',
    a: 'Data, layar, dan pengatur interaksi memiliki peran berbeda.',
  },
  {
    c: 'architecture',
    t: 'Modular architecture',
    d: 'Membagi aplikasi menjadi modul berdasarkan fitur atau tanggung jawab dengan batas yang jelas.',
    a: 'Menyusun aplikasi seperti kumpulan bagian yang saling terhubung.',
  },
  {
    c: 'architecture',
    t: 'Repository pattern',
    d: 'Abstraksi untuk memisahkan logika akses data dari aturan bisnis. Cocok bila kompleksitas memang membutuhkannya, bukan wajib di semua proyek.',
    a: 'Satu pintu khusus untuk mengambil dan menyimpan data.',
  },
  {
    c: 'architecture',
    t: 'Business logic',
    d: 'Aturan yang menentukan bagaimana proses bisnis berjalan, misalnya syarat approval, perhitungan, dan validasi status.',
    a: 'Aturan kerja organisasi yang diterapkan aplikasi.',
  },
  {
    c: 'architecture',
    t: 'Data flow',
    d: 'Alur data dari sumber, proses, penyimpanan, hingga ditampilkan atau dikirim ke sistem lain.',
    a: 'Perjalanan data dari masuk sampai menjadi output.',
  },
  {
    c: 'architecture',
    t: 'API contract',
    d: 'Kesepakatan bentuk endpoint, method, parameter, schema request/response, status code, dan aturan error antara consumer dan provider API.',
    a: 'Kesepakatan format komunikasi dua pihak.',
  },
  {
    c: 'architecture',
    t: 'Logging & monitoring',
    d: 'Logging mencatat kejadian; monitoring mengamati kondisi sistem dan metrik untuk mendeteksi masalah. Hindari mencatat password atau token.',
    a: 'Buku kejadian dan panel indikator kesehatan sistem.',
  }
);
