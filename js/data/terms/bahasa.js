// Kategori: TypeScript & SQL dasar
TERMS.push(
  {
    c: 'bahasa',
    t: 'Type annotation',
    d: 'Menuliskan tipe data secara eksplisit di TypeScript: let umur: number = 20. Editor lalu memperingatkanmu sebelum kode dijalankan jika tipenya tidak cocok.',
  },
  {
    c: 'bahasa',
    t: 'Type inference',
    d: 'TypeScript menebak tipe dari nilainya sehingga kamu tidak perlu menulis semuanya: let nama = "Sari" otomatis bertipe string. Anotasi dipakai terutama di parameter fungsi dan batas antarmodul.',
  },
  {
    c: 'bahasa',
    t: 'Interface & type alias',
    d: 'Cara memberi nama pada bentuk sebuah objek, misalnya interface User { id: number; nama: string }. Keduanya mirip. Untuk pemula, pilih satu dan konsisten.',
  },
  {
    c: 'bahasa',
    t: 'Union type',
    d: 'Nilai yang boleh salah satu dari beberapa tipe, ditulis dengan garis tegak: string | number, atau "loading" | "sukses" | "gagal". Berguna untuk status yang jumlahnya terbatas.',
  },
  {
    c: 'bahasa',
    t: 'Optional & null safety',
    d: 'Tanda tanya menandai properti opsional (email?: string). Dengan strict mode, TypeScript memaksamu menangani kemungkinan null atau undefined sebelum dipakai, sehingga error “cannot read property of undefined” berkurang.',
  },
  {
    c: 'bahasa',
    t: 'any vs unknown',
    d: 'any mematikan pemeriksaan tipe, jadi hindari. unknown berarti “belum tahu”: kamu wajib memeriksa tipenya dulu sebelum memakainya. Pilihan lebih aman untuk data dari luar, misalnya hasil API.',
  },
  {
    c: 'bahasa',
    t: 'Generics',
    d: 'Tipe yang bisa diatur saat dipakai, ditulis dengan kurung sudut: Array<string>, Promise<User>. Satu fungsi bisa bekerja untuk banyak tipe tanpa kehilangan pemeriksaan.',
    a: 'Kotak dengan label “isi: ___”. Bentuk kotaknya sama, isinya berbeda.',
  },
  {
    c: 'bahasa',
    t: 'tsconfig.json',
    d: 'Berkas konfigurasi TypeScript: target JavaScript yang dihasilkan, folder sumber, dan opsi ketat seperti "strict": true. Browser tidak membaca TypeScript, jadi kode harus dikompilasi dulu menjadi JavaScript.',
  },
  {
    c: 'bahasa',
    t: 'SELECT',
    d: 'Perintah SQL untuk membaca data: SELECT nama, email FROM users. Tanda bintang (SELECT *) mengambil semua kolom. Hindari di produksi bila hanya butuh beberapa kolom.',
  },
  {
    c: 'bahasa',
    t: 'WHERE',
    d: 'Menyaring baris yang diambil: SELECT * FROM users WHERE umur >= 18 AND kota = "Bandung". Mendukung =, <>, <, >, LIKE, IN, dan IS NULL.',
  },
  {
    c: 'bahasa',
    t: 'INSERT',
    d: 'Menambah baris baru: INSERT INTO users (nama, email) VALUES ("Sari", "sari@mail.com"). Kolom yang tidak diisi memakai nilai bawaan atau NULL.',
  },
  {
    c: 'bahasa',
    t: 'UPDATE & DELETE',
    d: 'UPDATE mengubah data, DELETE menghapusnya. Selalu sertakan WHERE: tanpanya, seluruh baris di tabel ikut berubah atau terhapus. Cobalah dengan SELECT yang sama dulu untuk melihat baris apa yang terkena.',
    p: 'Tulis query UPDATE ini, lalu tunjukkan SELECT yang memeriksa baris mana yang akan terpengaruh.',
  },
  {
    c: 'bahasa',
    t: 'ORDER BY & LIMIT',
    d: 'ORDER BY mengurutkan hasil (ASC naik, DESC turun). LIMIT membatasi jumlah baris, dan bersama OFFSET dipakai untuk pagination: SELECT * FROM produk ORDER BY harga DESC LIMIT 10.',
  },
  {
    c: 'bahasa',
    t: 'GROUP BY & agregat',
    d: 'Mengelompokkan baris lalu menghitung per kelompok memakai COUNT, SUM, AVG, MIN, MAX. Contoh: jumlah pesanan per pelanggan. Filter hasil kelompok memakai HAVING, bukan WHERE.',
  }
);
