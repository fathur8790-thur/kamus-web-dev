// Kategori: Terminal & DevTools praktis
TERMS.push(
  {
    c: 'terminal',
    t: 'Direktori kerja (pwd, cd, ls)',
    d: 'Terminal selalu “berada” di satu folder. pwd menampilkan lokasinya, ls (dir di Windows) mendaftar isinya, cd pindah folder. Hampir semua perintah bekerja relatif terhadap folder ini.',
    a: 'Posisi kamu berdiri di dalam gedung. Perintah dijalankan dari ruangan tempat kamu berdiri.',
  },
  {
    c: 'terminal',
    t: 'Path relatif vs absolut',
    d: 'Path absolut menulis alamat lengkap dari akar (C:\\proyek\\app atau /home/aku/app). Path relatif dihitung dari folder kerja: ./css berarti folder css di sini, ../ berarti satu tingkat ke atas.',
  },
  {
    c: 'terminal',
    t: 'Perintah file dasar',
    d: 'mkdir membuat folder, touch (atau New-Item) membuat berkas kosong, cp menyalin, mv memindah atau mengganti nama, rm menghapus. Hati-hati: rm menghapus permanen, tanpa Recycle Bin.',
    p: 'Jelaskan perintah terminal ini baris demi baris sebelum saya menjalankannya, dan sebutkan apa yang bisa terhapus.',
  },
  {
    c: 'terminal',
    t: 'npm install & npm run',
    d: 'npm install mengunduh semua dependensi dari package.json ke node_modules. npm run <nama> menjalankan skrip yang tertulis di bagian "scripts", misalnya npm run build. npm start dan npm test punya jalan pintas.',
  },
  {
    c: 'terminal',
    t: 'Port & localhost',
    d: 'Port adalah nomor “pintu” di komputer tempat sebuah server mendengarkan. localhost:3000 berarti server di komputermu sendiri lewat pintu 3000. Dua program tidak bisa memakai port yang sama sekaligus.',
    a: 'Nomor loket di satu gedung: satu loket melayani satu antrean.',
  },
  {
    c: 'terminal',
    t: 'Menghentikan proses (Ctrl+C)',
    d: 'Server dev berjalan terus sampai dihentikan. Tekan Ctrl+C di terminal untuk menghentikannya. Jika muncul error “port already in use”, berarti ada proses lama yang masih hidup di port itu.',
  },
  {
    c: 'terminal',
    t: 'Flag & argumen',
    d: 'Tambahan setelah nama perintah. Argumen adalah targetnya (git clone ALAMAT). Flag mengubah perilaku, ditulis -x atau --nama (npm install --save-dev, git push --force-with-lease).',
  },
  {
    c: 'terminal',
    t: 'Membaca pesan error',
    d: 'Baca dari atas ke bawah: baris pertama biasanya jenis error, lalu pesan, lalu nama berkas dan nomor baris. Salin pesan error persis saat mencari solusi atau bertanya ke AI. Jangan hanya menulis “tidak jalan”.',
    p: 'Ini error lengkapnya dan kode di sekitarnya. Jelaskan penyebab paling mungkin, lalu perbaikan minimal.',
  },
  {
    c: 'terminal',
    t: 'DevTools: tab Elements',
    d: 'Menampilkan HTML dan CSS halaman yang sedang tampil. Kamu bisa klik elemen, melihat style yang berlaku, dan mengubah nilainya langsung untuk mencoba. Perubahan hilang saat halaman dimuat ulang.',
    a: 'Membuka kap mesin sambil mesin menyala.',
  },
  {
    c: 'terminal',
    t: 'DevTools: tab Console',
    d: 'Tempat pesan JavaScript muncul: console.log, peringatan, dan error merah beserta nomor barisnya. Kamu juga bisa mengetik JavaScript langsung untuk mencoba sesuatu.',
  },
  {
    c: 'terminal',
    t: 'DevTools: tab Network',
    d: 'Daftar semua permintaan yang dibuat halaman: berkas, gambar, dan panggilan API, lengkap dengan status code, ukuran, dan waktu. Berguna saat berkas 404, API gagal, atau halaman lambat.',
  },
  {
    c: 'terminal',
    t: 'DevTools: mode responsif',
    d: 'Ikon ponsel dan tablet di DevTools (device toolbar) menampilkan halaman pada lebar layar lain, atau lebar bebas yang bisa digeser, untuk menguji breakpoint tanpa perangkat asli.',
  },
  {
    c: 'terminal',
    t: 'DevTools: tab Application',
    d: 'Memeriksa data yang disimpan browser: localStorage, cookie, Service Worker, Cache Storage, dan manifest PWA. Di sini kamu bisa menghapus cache atau melepas Service Worker saat debugging.',
  },
  {
    c: 'terminal',
    t: 'Breakpoint & debugger',
    d: 'Menjeda kode di baris tertentu (tab Sources) agar kamu bisa melihat nilai variabel langkah demi langkah. Lebih terarah daripada menebar console.log di mana-mana.',
  },
  {
    c: 'terminal',
    t: 'Hard refresh & cache',
    d: 'Browser menyimpan berkas lama. Hard refresh (Ctrl+Shift+R) memaksa mengambil ulang berkas. Jika situs memakai Service Worker, bisa perlu dua kali muat atau menghapusnya di tab Application.',
  }
);
