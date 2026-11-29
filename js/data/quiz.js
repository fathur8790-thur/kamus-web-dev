// Soal mode Practice. a = id komponen yang benar, q = pertanyaan, h = petunjuk, e = penjelasan.
const PRACTICE_QUESTIONS = [
  {
    a: 'navbar',
    q: 'Pilih komponen yang berfungsi sebagai navigasi utama website.',
    h: 'Letaknya paling atas dan berisi logo, menu, dan tombol Bag.',
    e: 'Navbar adalah area navigasi utama yang membantu pengguna berpindah halaman.',
  },
  {
    a: 'hero',
    q: 'Temukan bagian pembuka dengan headline besar dan tombol ajakan aksi “Explore collection”.',
    h: 'Ini kesan pertama saat halaman dibuka.',
    e: 'Hero section menyampaikan pesan utama dan CTA pertama.',
  },
  {
    a: 'category-filter',
    q: 'Pilih komponen yang menyaring produk berdasarkan kategori (All, Accessories, Tech).',
    h: 'Berupa deretan tombol kecil di atas daftar produk.',
    e: 'Category filter mengubah data yang ditampilkan, bukan menghapus data sumber.',
  },
  {
    a: 'dropdown',
    q: 'Pilih komponen berupa menu yang terbuka ke bawah untuk mengurutkan produk.',
    h: 'Tombol “Sort: Featured” di sebelah kanan filter kategori.',
    e: 'Dropdown menghemat ruang dan menutup saat pengguna memilih atau mengklik di luar.',
  },
  {
    a: 'product-card',
    q: 'Pilih komponen yang dipakai ulang untuk menampilkan satu produk beserta harga dan tombol Add to bag.',
    h: 'Ada tiga buah dengan struktur yang sama.',
    e: 'Product card menerima data lewat props dan dirender dari array dengan .map().',
  },
  {
    a: 'product-detail',
    q: 'Pilih halaman yang menampilkan satu produk lengkap dengan breadcrumb dan pilihan jumlah.',
    h: 'Klik nama sebuah produk, atau cari di Component Tree.',
    e: 'Halaman detail punya route sendiri, misalnya /products/everyday-pack.',
  },
  {
    a: 'newsletter',
    q: 'Pilih komponen yang mengumpulkan alamat email pengunjung.',
    h: 'Ada input email dan tombol Subscribe.',
    e: 'Newsletter form memakai validasi input dan mengirim data ke backend lewat POST.',
  },
  {
    a: 'footer',
    q: 'Pilih bagian penutup halaman yang memuat Help, Privacy, dan Terms.',
    h: 'Warnanya gelap dan ada di paling bawah.',
    e: 'Footer memuat tautan pendukung dan informasi legal.',
  },
  {
    a: 'drawer',
    q: 'Pilih panel menu yang meluncur dari sisi layar pada tampilan mobile.',
    h: 'Cari di Component Tree, bagian Overlay & interaction.',
    e: 'Drawer memuat navigasi di layar kecil dengan backdrop dan focus trap.',
  },
  {
    a: 'toast',
    q: 'Pilih komponen yang memberi kabar singkat “berhasil” lalu hilang sendiri.',
    h: 'Cari di Component Tree, bagian Overlay & interaction.',
    e: 'Toast memberi feedback tanpa menghentikan alur pengguna.',
  },
  {
    a: 'modal',
    q: 'Pilih komponen yang tampil di atas konten dengan latar gelap dan harus ditutup dulu.',
    h: 'Muncul saat Bag diklik. Cari di Component Tree.',
    e: 'Modal memusatkan perhatian dan idealnya mendukung Escape serta fokus keyboard.',
  },
];
