// Kategori: Deploy & Git (15 istilah)
TERMS.push(
  {
    c: 'deploy',
    t: 'Deploy',
    d: 'Mempublikasikan proyek dari komputermu agar bisa diakses orang lain lewat internet.',
  },
  {
    c: 'deploy',
    t: 'Hosting',
    d: 'Layanan yang menyimpan dan menyajikan situsmu. Untuk frontend statis tersedia paket gratis di Vercel, Netlify, Cloudflare Pages, dan GitHub Pages.',
  },
  {
    c: 'deploy',
    t: 'DNS',
    d: '“Buku telepon internet” yang menerjemahkan nama domain menjadi alamat server. Perubahan DNS bisa butuh waktu untuk menyebar.',
  },
  {
    c: 'deploy',
    t: 'SSL / TLS',
    d: 'Enkripsi di balik HTTPS. Sebagian besar hosting modern memasangnya otomatis.',
  },
  {
    c: 'deploy',
    t: 'Build',
    d: 'Proses mengubah kode sumber menjadi berkas siap tayang (menggabung, memadatkan, mengonversi TypeScript). Perintah umum: npm run build.',
  },
  {
    c: 'deploy',
    t: 'Dev, Staging, Production',
    d: 'Tiga lingkungan: development (tempat mengerjakan), staging (uji coba mirip asli), production (yang dipakai pengguna sebenarnya).',
  },
  {
    c: 'deploy',
    t: 'CI/CD',
    d: 'Otomatisasi: setiap kode di-push, sistem menjalankan tes dan build (CI) lalu menayangkannya (CD). Hosting seperti Vercel melakukannya otomatis dari GitHub.',
  },
  {
    c: 'deploy',
    t: 'Docker / Container',
    d: 'Membungkus aplikasi beserta lingkungannya ke dalam satu paket agar berjalan sama di mana pun.',
    a: 'Bento lengkap beserta wadahnya, tinggal dibawa dan dibuka.',
  },
  {
    c: 'deploy',
    t: 'Commit',
    d: 'Satu titik simpan perubahan di Git, disertai pesan singkat yang menjelaskan isinya.',
  },
  {
    c: 'deploy',
    t: 'Branch',
    d: 'Cabang kerja terpisah dari versi utama (main) agar kamu bebas bereksperimen.',
  },
  {
    c: 'deploy',
    t: 'Pull Request (PR)',
    d: 'Usulan untuk menggabungkan branch ke main, lengkap dengan ruang review dan diskusi.',
  },
  {
    c: 'deploy',
    t: 'Merge conflict',
    d: 'Git tidak bisa menggabung otomatis karena dua orang mengubah baris yang sama. Perlu diputuskan manual.',
  },
  {
    c: 'deploy',
    t: 'Rollback',
    d: 'Kembali ke versi sebelumnya yang masih sehat ketika rilis baru bermasalah.',
  },
  {
    c: 'deploy',
    t: 'Uptime & monitoring',
    d: 'Uptime adalah persentase waktu situs hidup. Monitoring memberi peringatan bila situs mati atau lambat.',
  },
  {
    c: 'deploy',
    t: 'VPS',
    d: 'Virtual Private Server. Server virtual sewaan yang kamu kelola sendiri. Fleksibel, namun perlu perawatan dan keamanan.',
  }
);
