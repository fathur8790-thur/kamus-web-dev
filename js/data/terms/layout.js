// Kategori: Komponen & layout (36 istilah)
TERMS.push(
  {
    c: 'layout',
    t: 'Header',
    d: 'Bagian paling atas halaman atau section, biasanya berisi logo dan navigasi. Hati-hati: “header” juga dipakai untuk metadata permintaan HTTP, yang tidak ada hubungannya dengan tampilan.',
  },
  {
    c: 'layout',
    t: 'Navbar',
    d: 'Navigation bar. Deretan tautan menu utama, biasanya di atas halaman. Sering dibuat sticky agar tetap terlihat saat scroll.',
    p: '“Buat navbar sticky dengan logo di kiri, menu di tengah, tombol CTA di kanan. Di mobile jadi hamburger menu.”',
  },
  {
    c: 'layout',
    t: 'Hamburger menu',
    d: 'Ikon tiga garis yang membuka menu navigasi di layar kecil.',
  },
  {
    c: 'layout',
    t: 'Sidebar',
    d: 'Panel navigasi atau info di sisi kiri atau kanan. Umum di dashboard dan dokumentasi. Di mobile biasanya berubah menjadi drawer yang bisa digeser.',
    p: 'Sebut collapsible sidebar jika ingin bisa diciutkan dan di-expand.',
  },
  {
    c: 'layout',
    t: 'Drawer / Off-canvas',
    d: 'Panel yang meluncur masuk dari tepi layar (kiri, kanan, atau bawah) di atas konten utama. Sering dipakai untuk menu navigasi di HP atau keranjang belanja.',
    p: 'Gunakan drawer dari samping untuk filter produk atau keranjang belanja di layar mobile agar tidak memenuhi halaman.',
  },
  {
    c: 'layout',
    t: 'Footer',
    d: 'Bagian bawah halaman: tautan sekunder, kontak, hak cipta.',
  },
  {
    c: 'layout',
    t: 'Hero section',
    d: 'Area pembuka paling atas halaman, biasanya berisi judul besar, kalimat penjelas, dan tombol aksi. Menentukan kesan pertama.',
  },
  {
    c: 'layout',
    t: 'Card',
    d: 'Kotak berisi satu satuan informasi (produk, artikel, profil) dengan gambar, judul, dan aksi. Biasanya disusun dalam grid.',
  },
  {
    c: 'layout',
    t: 'Modal / Dialog',
    d: 'Jendela yang muncul di atas halaman dan menahan perhatian pengguna (konfirmasi hapus, form cepat). Latar di belakangnya digelapkan oleh overlay.',
  },
  {
    c: 'layout',
    t: 'Dropdown',
    d: 'Menu yang terbuka ke bawah saat diklik atau di-hover. Bedakan dengan select, yaitu input pilihan.',
  },
  {
    c: 'layout',
    t: 'Popover',
    d: 'Kotak melayang interaktif yang muncul di dekat elemen saat diklik. Berbeda dengan tooltip yang hanya teks singkat, popover bisa berisi tombol, form kecil, atau pengaturan.',
  },
  {
    c: 'layout',
    t: 'Tabs',
    d: 'Beberapa panel konten dalam satu area. Klik tab untuk berpindah tanpa meninggalkan halaman.',
  },
  {
    c: 'layout',
    t: 'Accordion',
    d: 'Daftar judul yang bisa dibuka dan ditutup untuk menampilkan isinya. Cocok untuk FAQ.',
  },
  {
    c: 'layout',
    t: 'Breadcrumb',
    d: 'Jejak lokasi di atas halaman: Beranda > Produk > Sepatu. Membantu pengguna tahu posisi dan kembali.',
    a: 'Remah roti Hansel dan Gretel.',
  },
  {
    c: 'layout',
    t: 'Toast / Snackbar',
    d: 'Pesan singkat yang muncul sebentar lalu hilang sendiri (“Data tersimpan”).',
  },
  {
    c: 'layout',
    t: 'Tooltip',
    d: 'Keterangan kecil yang muncul saat kursor diarahkan ke elemen.',
  },
  {
    c: 'layout',
    t: 'Badge / Chip',
    d: 'Label mungil untuk status atau kategori (“Baru”, “Lunas”, angka notifikasi).',
  },
  {
    c: 'layout',
    t: 'Skeleton loader',
    d: 'Kerangka abu-abu berbentuk calon konten yang ditampilkan selagi data dimuat. Terasa lebih cepat daripada spinner kosong.',
  },
  {
    c: 'layout',
    t: 'Spinner / Loader',
    d: 'Animasi berputar yang menandakan proses sedang berjalan.',
  },
  {
    c: 'layout',
    t: 'Carousel / Slider',
    d: 'Deretan konten yang digeser ke samping. Gunakan hemat karena sering terlewat oleh pengguna.',
  },
  {
    c: 'layout',
    t: 'Pagination',
    d: 'Pembagian daftar panjang menjadi halaman 1, 2, 3. Alternatifnya infinite scroll yang memuat otomatis saat menggulir.',
  },
  {
    c: 'layout',
    t: 'CTA',
    d: 'Call To Action. Tombol atau tautan yang mengajak aksi utama: “Daftar gratis”, “Beli sekarang”. Satu halaman sebaiknya punya satu CTA yang jelas.',
    p: 'Sebutkan CTA utama dan sekunder agar AI membedakan gaya tombolnya (primary vs secondary).',
  },
  {
    c: 'layout',
    t: 'Above the fold',
    d: 'Bagian yang terlihat tanpa menggulir saat halaman pertama dibuka. Istilah dari koran yang dilipat.',
  },
  {
    c: 'layout',
    t: 'Landing page',
    d: 'Halaman tunggal dengan satu tujuan, misalnya promosi, pendaftaran, atau penjualan produk.',
  },
  {
    c: 'layout',
    t: 'Dashboard',
    d: 'Halaman ringkasan yang menampilkan angka, grafik, dan status penting sekaligus.',
  },
  {
    c: 'layout',
    t: 'Form & validasi',
    d: 'Kumpulan input untuk mengirim data. Validasi memeriksa isian (email valid, wajib diisi) dan menampilkan pesan kesalahan yang jelas.',
  },
  {
    c: 'layout',
    t: 'Data table',
    d: 'Tabel untuk data banyak, biasanya dengan fitur sort, filter, search, dan pagination.',
  },
  {
    c: 'layout',
    t: 'Stepper / Wizard',
    d: 'Alur bertahap beberapa langkah (Data diri, Alamat, Bayar) dengan indikator posisi.',
  },
  {
    c: 'layout',
    t: 'Toggle / Switch',
    d: 'Saklar on/off untuk pengaturan.',
  },
  {
    c: 'layout',
    t: 'Bottom navigation',
    d: 'Bilah menu di bagian bawah layar HP, mudah dijangkau jempol. Lazim di aplikasi mobile dan PWA.',
  },
  {
    c: 'layout',
    t: 'FAB',
    d: 'Floating Action Button. Tombol bulat melayang untuk aksi utama (misalnya “+ Tambah”).',
  },
  {
    c: 'layout',
    t: 'Overlay / Backdrop',
    d: 'Lapisan gelap transparan di belakang modal atau drawer agar fokus pindah ke elemen depan.',
  },
  {
    c: 'layout',
    t: 'Sticky vs Fixed',
    d: 'Fixed menempel di layar dan selalu terlihat. Sticky ikut menggulir lalu menempel saat mencapai batas tertentu.',
  },
  {
    c: 'layout',
    t: 'Navigation links',
    d: 'Kumpulan tautan menu utama di navbar atau footer. Gunakan label yang jelas dan urutan sesuai prioritas pengguna.',
    a: 'Papan petunjuk arah di mal.',
  },
  {
    c: 'layout',
    t: 'Filtering & sorting',
    d: 'Filtering menyaring data yang tampil (kategori, harga). Sorting mengurutkan (termurah, terbaru). Data sumber tidak berubah, hanya tampilannya.',
    p: 'Sebutkan apakah filter dilakukan di frontend (array.filter) atau di server lewat query parameter.',
  },
  {
    c: 'layout',
    t: 'Checkout',
    d: 'Rangkaian langkah akhir pembelian: ringkasan keranjang, alamat, pengiriman, dan pembayaran. Setiap langkah tambahan menurunkan jumlah orang yang menyelesaikan pembelian.',
  }
);
