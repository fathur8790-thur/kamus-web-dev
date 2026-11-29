// Kategori: CSS & responsif (23 istilah)
TERMS.push(
  {
    c: 'css',
    t: 'Responsive web design',
    d: 'Tampilan yang menyesuaikan diri dengan lebar layar (HP, tablet, laptop) memakai satu kode yang sama. Dicapai dengan layout fleksibel, media query, dan satuan relatif.',
    a: 'Air yang menyesuaikan bentuk wadahnya.',
    p: '“Buat responsive, uji di lebar 360px, 768px, dan 1280px, tidak boleh ada horizontal scroll.”',
  },
  {
    c: 'css',
    t: 'Mobile-first',
    d: 'Menulis gaya untuk layar kecil lebih dulu, lalu menambah aturan untuk layar yang lebih besar. Hasilnya biasanya lebih ringan dan rapi.',
  },
  {
    c: 'css',
    t: 'Breakpoint',
    d: 'Lebar layar tempat tata letak berubah, misalnya 640px, 768px, 1024px. Tailwind menamainya sm, md, lg, xl.',
  },
  {
    c: 'css',
    t: 'Media query',
    d: 'Aturan CSS bersyarat: @media (min-width: 768px) { ... } hanya berlaku jika layar sekurang-kurangnya selebar itu. Dipakai juga untuk dark mode dan print.',
  },
  {
    c: 'css',
    t: 'Viewport',
    d: 'Area yang terlihat di layar perangkat. Tag <meta name="viewport"> wajib ada supaya halaman tampil benar di HP.',
  },
  {
    c: 'css',
    t: 'Flexbox',
    d: 'Sistem layout satu arah (baris atau kolom) untuk menyusun, meratakan, dan membagi ruang. Pilihan untuk navbar, deretan tombol, dan pemusatan elemen.',
  },
  {
    c: 'css',
    t: 'CSS Grid',
    d: 'Sistem layout dua arah (baris dan kolom sekaligus). Cocok untuk kerangka halaman dan galeri kartu.',
  },
  {
    c: 'css',
    t: 'Box model',
    d: 'Setiap elemen adalah kotak berlapis: content, padding (jarak ke dalam), border, dan margin (jarak ke luar).',
    a: 'Lukisan: gambar, passepartout, bingkai, lalu jarak ke dinding.',
  },
  {
    c: 'css',
    t: 'px, rem, em, %',
    d: 'Satuan ukuran. px tetap. rem relatif terhadap ukuran font dasar halaman (bagus untuk aksesibilitas). em relatif terhadap font induknya. % relatif terhadap elemen induk.',
  },
  {
    c: 'css',
    t: 'vh / vw',
    d: '1vh adalah 1% tinggi viewport dan 1vw adalah 1% lebarnya. Di HP, tinggi viewport berubah saat bar browser muncul, sehingga ada satuan dvh.',
  },
  {
    c: 'css',
    t: 'CSS variable',
    d: 'Nilai yang diberi nama dan dipakai ulang: --warna-utama: #2a4bff. Mengganti satu nilai mengubah seluruh situs. Dasar dari tema dark mode.',
  },
  {
    c: 'css',
    t: 'Dark mode',
    d: 'Skema warna gelap. Bisa otomatis mengikuti pengaturan perangkat lewat prefers-color-scheme atau dipilih manual lewat tombol.',
  },
  {
    c: 'css',
    t: 'Utility-first',
    d: 'Gaya CSS ditulis langsung sebagai kelas kecil di HTML (class="p-4 bg-blue-500 rounded"), seperti pada Tailwind. Cepat, tetapi HTML jadi padat.',
  },
  {
    c: 'css',
    t: 'Pseudo-class',
    d: 'Penanda kondisi elemen: :hover (kursor di atas), :focus (sedang dipilih), :active (ditekan), :disabled. Penting untuk interaksi.',
  },
  {
    c: 'css',
    t: 'Transition & animation',
    d: 'Transition melembutkan perubahan antar dua keadaan. Animation (keyframes) menjalankan rangkaian gerak. Hormati prefers-reduced-motion bagi pengguna yang sensitif gerakan.',
  },
  {
    c: 'css',
    t: 'Specificity & cascade',
    d: 'Aturan yang menentukan CSS mana yang menang bila beberapa aturan bertabrakan. Alasan umum “kok gayanya tidak berubah?”.',
  },
  {
    c: 'css',
    t: 'z-index',
    d: 'Urutan tumpukan elemen yang saling menimpa. Angka lebih besar tampil di depan, tetapi hanya dalam konteks tumpukan yang sama.',
  },
  {
    c: 'css',
    t: 'Position',
    d: 'relative, absolute, fixed, sticky: cara menempatkan elemen di luar alur normal. absolute mengacu pada induk terdekat yang punya position.',
  },
  {
    c: 'css',
    t: 'Overflow',
    d: 'Aturan untuk konten yang melebihi kotaknya: dipotong (hidden), digulir (auto), atau dibiarkan keluar. Biang horizontal scroll yang tidak diinginkan.',
  },
  {
    c: 'css',
    t: 'Semantic HTML',
    d: 'Memilih tag sesuai maknanya (nav, main, article, button) supaya dipahami mesin pencari dan pembaca layar.',
  },
  {
    c: 'css',
    t: 'Fluid typography',
    d: 'Ukuran teks yang mengalir mengikuti lebar layar, sering memakai clamp(min, ideal, max).',
  },
  {
    c: 'css',
    t: 'Aspect ratio',
    d: 'Perbandingan lebar dan tinggi kotak (16/9, 1/1). Mencegah gambar atau video melompat saat dimuat.',
  },
  {
    c: 'css',
    t: 'SVG',
    d: 'Scalable Vector Graphics. Format gambar dan ikon berbasis kode matematika yang tetap tajam di ukuran layar apa pun tanpa pecah, serta warna dan ukurannya bisa diatur langsung lewat CSS.',
    p: 'Minta AI memakai ikon SVG ringan (seperti Lucide Icons) alih-alih file gambar PNG untuk ikon antarmuka.',
  }
);
