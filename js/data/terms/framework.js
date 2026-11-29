// Kategori: Framework & tools (33 istilah)
TERMS.push(
  {
    c: 'framework',
    t: 'Library vs Framework',
    d: 'Library adalah kumpulan alat yang kamu panggil kapan saja (React). Framework menentukan kerangka dan aturan, dan kamu mengisi di dalamnya (Next.js, Angular).',
    a: 'Library: kotak perkakas. Framework: rumah setengah jadi.',
  },
  {
    c: 'framework',
    t: 'React',
    d: 'Library JavaScript dari Meta untuk membangun UI dari komponen. Ekosistemnya terbesar dan paling sering menjadi pilihan default AI.',
  },
  {
    c: 'framework',
    t: 'Vue',
    d: 'Framework UI yang dikenal ramah pemula, dengan struktur file yang rapi.',
  },
  {
    c: 'framework',
    t: 'Angular',
    d: 'Framework lengkap dari Google berbasis TypeScript. Terstruktur ketat, banyak dipakai di perusahaan besar.',
  },
  {
    c: 'framework',
    t: 'Svelte',
    d: 'Framework yang mengubah komponen menjadi JavaScript ringan saat build, sehingga hasilnya kecil dan cepat.',
  },
  {
    c: 'framework',
    t: 'Next.js',
    d: 'Framework di atas React yang menambah routing, SSR/SSG, dan API route. Sering dipakai untuk situs produksi.',
  },
  {
    c: 'framework',
    t: 'Nuxt',
    d: 'Padanan Next.js untuk Vue.',
  },
  {
    c: 'framework',
    t: 'Astro',
    d: 'Framework untuk situs yang banyak kontennya (blog, dokumentasi, landing page). Mengirim JavaScript seminimal mungkin.',
  },
  {
    c: 'framework',
    t: 'Vite',
    d: 'Alat build dan dev server yang sangat cepat. Titik awal proyek frontend modern.',
  },
  {
    c: 'framework',
    t: 'Node.js',
    d: 'Lingkungan untuk menjalankan JavaScript di luar browser. Dipakai untuk server dan seluruh peralatan build.',
  },
  {
    c: 'framework',
    t: 'npm / pnpm / yarn',
    d: 'Pengelola paket: mengunduh dan memasang library orang lain. Perintah umum: npm install, npm run dev.',
  },
  {
    c: 'framework',
    t: 'package.json',
    d: 'Berkas yang mendata nama proyek, dependency, dan skrip perintah (dev, build).',
  },
  {
    c: 'framework',
    t: 'Dependency',
    d: 'Library lain yang dipakai proyekmu. Makin banyak, makin besar risiko bug dan celah keamanan.',
  },
  {
    c: 'framework',
    t: 'Bundler',
    d: 'Alat yang menggabung dan memadatkan banyak berkas kode menjadi sedikit berkas siap pakai (Vite, Webpack, esbuild).',
  },
  {
    c: 'framework',
    t: 'TypeScript (TS)',
    d: 'JavaScript dengan tipe data. Editor bisa menandai kesalahan sebelum kode dijalankan. Menjadi standar banyak proyek.',
  },
  {
    c: 'framework',
    t: 'Tailwind CSS',
    d: 'Framework CSS utility-first. Gaya ditulis lewat kelas kecil di HTML. Sangat populer di proyek hasil vibe coding.',
    p: 'Sebutkan “pakai Tailwind” agar gaya konsisten dan mudah diubah.',
  },
  {
    c: 'framework',
    t: 'Bootstrap',
    d: 'Framework CSS klasik dengan komponen siap pakai (tombol, navbar, grid) dan tampilan khas yang cepat dikenali.',
  },
  {
    c: 'framework',
    t: 'Component library',
    d: 'Kumpulan komponen UI siap pakai: shadcn/ui, Material UI, Ant Design, Chakra. Menghemat waktu dan menjaga konsistensi.',
  },
  {
    c: 'framework',
    t: 'Component',
    d: 'Potongan UI yang bisa dipakai ulang (Tombol, Kartu, Navbar). Halaman disusun dari komponen bersarang.',
    a: 'Balok LEGO.',
  },
  {
    c: 'framework',
    t: 'Props',
    d: 'Data yang diberikan induk ke komponen anak untuk mengatur isi atau tampilannya.',
    a: 'Argumen sebuah fungsi.',
  },
  {
    c: 'framework',
    t: 'State',
    d: 'Data di dalam komponen yang bisa berubah (isi keranjang, tab aktif). Bila state berubah, tampilan ikut diperbarui otomatis.',
  },
  {
    c: 'framework',
    t: 'Global State / Context',
    d: 'Penyimpanan data bersama yang bisa diakses banyak komponen sekaligus (seperti profil user login, tema dark mode, atau isi keranjang) tanpa perlu mengoper props berlapis-lapis.',
    a: 'Papan pengumuman kantor yang bisa dibaca semua divisi, bukan pesan berantai dari meja ke meja.',
  },
  {
    c: 'framework',
    t: 'Conditional Rendering',
    d: 'Teknik menampilkan atau menyembunyikan bagian UI berdasarkan kondisi tertentu—misalnya menampilkan skeleton saat data dimuat, pesan kosong jika data nol, atau daftar produk saat data siap.',
    p: 'Pastikan setiap komponen yang mengambil data punya tiga kondisi tampilan: loading, error, dan empty state.',
  },
  {
    c: 'framework',
    t: 'Hooks',
    d: 'Fungsi khusus di React (useState, useEffect) untuk memakai state dan efek samping di komponen.',
  },
  {
    c: 'framework',
    t: 'Routing',
    d: 'Pemetaan alamat URL ke halaman atau komponen tertentu.',
  },
  {
    c: 'framework',
    t: 'HMR / Hot reload',
    d: 'Perubahan kode langsung tampil di browser tanpa memuat ulang manual.',
  },
  {
    c: 'framework',
    t: 'Git',
    d: 'Sistem pencatat versi kode. Setiap perubahan disimpan sebagai commit sehingga bisa dikembalikan.',
    a: 'Tombol undo tak terbatas dengan riwayat lengkap.',
  },
  {
    c: 'framework',
    t: 'GitHub',
    d: 'Layanan penyimpan repositori Git di cloud untuk kolaborasi, review, dan portofolio. Alternatifnya GitLab dan Bitbucket.',
  },
  {
    c: 'framework',
    t: 'CLI / Terminal',
    d: 'Antarmuka teks untuk menjalankan perintah (npm install, git commit). Menakutkan di awal, namun cepat dikuasai.',
  },
  {
    c: 'framework',
    t: 'VS Code',
    d: 'Editor kode gratis yang paling umum. Fork-nya seperti Cursor menambahkan asisten AI.',
  },
  {
    c: 'framework',
    t: 'DevTools',
    d: 'Alat bawaan browser (tekan F12) untuk memeriksa elemen, melihat error di Console, memantau jaringan, dan menguji tampilan mobile. Alat debug nomor satu.',
  },
  {
    c: 'framework',
    t: 'ESLint / Prettier',
    d: 'ESLint memeriksa kode dari kesalahan dan kebiasaan buruk. Prettier merapikan format otomatis.',
  },
  {
    c: 'framework',
    t: 'Monorepo',
    d: 'Banyak proyek (web, mobile, API) dalam satu repositori.',
  }
);
