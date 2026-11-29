// Kategori: Vibe coding (22 istilah)
TERMS.push(
  {
    c: 'vibe',
    t: 'Vibe coding',
    d: 'Membuat perangkat lunak dengan menjelaskan keinginan dalam bahasa sehari-hari kepada AI, lalu menilai hasilnya dan terus merevisi, tanpa menulis sebagian besar kode sendiri. Cepat untuk prototipe, tetapi tetap perlu paham dasar agar bisa menilai dan memperbaiki hasilnya.',
  },
  {
    c: 'vibe',
    t: 'Prompt',
    d: 'Instruksi yang kamu tulis untuk AI. Semakin jelas konteks, batasan, dan contoh, semakin tepat hasilnya.',
    p: 'Rumus: tujuan + pengguna + teknologi + batasan + contoh. Misalnya: “Buat halaman login React + Tailwind, mobile-first, validasi email, tanpa library tambahan.”',
  },
  {
    c: 'vibe',
    t: 'Project Rules (.cursorrules / CLAUDE.md)',
    d: 'Berkas instruksi khusus yang ditaruh di folder utama proyek agar AI agent selalu mengikuti standar teknologi, gaya penulisan kode, dan aturan arsitektur proyekmu di setiap sesi.',
    p: "Tulis stack proyek, aturan folder, dan larangan (misalnya 'selalu pakai Tailwind, jangan ubah skema database') di file aturan proyek.",
  },
  {
    c: 'vibe',
    t: 'Context window',
    d: 'Batas jumlah teks yang bisa “diingat” AI dalam satu percakapan. Bila terlalu panjang, bagian awal bisa terlupa. Mulai sesi baru dan ringkas keadaan proyek bila AI mulai melenceng.',
  },
  {
    c: 'vibe',
    t: 'AI agent',
    d: 'AI yang tidak hanya menjawab, tapi menjalankan serangkaian tindakan: membaca berkas, mengedit kode, menjalankan perintah, memperbaiki error. Contoh: Claude Code, Cursor, Copilot agent.',
  },
  {
    c: 'vibe',
    t: 'MCP (Model Context Protocol)',
    d: 'Standar koneksi terbuka yang memungkinkan AI agent terhubung langsung ke alat eksternal seperti database, repositori GitHub, browser, atau dokumentasi resmi untuk membaca konteks secara otomatis.',
  },
  {
    c: 'vibe',
    t: 'Hallucination',
    d: 'AI menyatakan sesuatu yang keliru dengan yakin, misalnya memakai fungsi atau library yang tidak ada. Selalu jalankan dan uji kodenya, jangan hanya percaya.',
  },
  {
    c: 'vibe',
    t: 'Boilerplate / Scaffold',
    d: 'Kerangka awal proyek yang sudah berisi struktur dasar (npm create vite@latest). Titik mulai agar tidak dari nol.',
  },
  {
    c: 'vibe',
    t: 'MVP',
    d: 'Minimum Viable Product. Versi paling sederhana yang sudah bisa dipakai untuk menguji ide. Mulai kecil, lalu tambah fitur.',
  },
  {
    c: 'vibe',
    t: 'Iterasi kecil',
    d: 'Meminta satu perubahan per langkah, mengujinya, lalu lanjut. Jauh lebih mudah dilacak daripada satu prompt raksasa.',
    p: 'Commit ke Git setiap kali sebuah langkah berhasil, supaya mudah kembali bila AI merusak sesuatu.',
  },
  {
    c: 'vibe',
    t: 'Debugging',
    d: 'Mencari dan memperbaiki penyebab bug. Salin pesan error dari Console beserta kode terkait ke AI, jelaskan yang diharapkan dan yang terjadi.',
  },
  {
    c: 'vibe',
    t: 'Stack trace',
    d: 'Daftar urutan pemanggilan fungsi saat error terjadi. Baris paling atas biasanya paling menunjuk lokasi masalah.',
  },
  {
    c: 'vibe',
    t: 'Refactor',
    d: 'Merapikan struktur kode tanpa mengubah perilakunya, agar lebih mudah dibaca dan dikembangkan.',
  },
  {
    c: 'vibe',
    t: 'Technical debt',
    d: 'Akumulasi jalan pintas dalam kode yang membuat perubahan berikutnya makin sulit. Proyek vibe coding mudah menumpuknya jika tak pernah dirapikan.',
    a: 'Cicilan yang bunganya berupa waktu.',
  },
  {
    c: 'vibe',
    t: 'Spaghetti code',
    d: 'Kode kusut yang alurnya sulit diikuti karena semuanya saling terhubung.',
  },
  {
    c: 'vibe',
    t: 'PRD / Spec',
    d: 'Dokumen singkat tentang apa yang dibangun: tujuan, fitur, alur, aturan. Memberi AI spesifikasi lebih dulu membuat hasilnya lebih terarah.',
  },
  {
    c: 'vibe',
    t: 'Code review',
    d: 'Memeriksa kode (termasuk buatan AI) sebelum digabung. Cari logika salah, celah keamanan, dan hal yang tidak dimengerti.',
  },
  {
    c: 'vibe',
    t: 'Kebocoran secret',
    d: 'API key atau password yang tertulis di kode lalu terunggah ke GitHub publik. Bot memindai hal ini dalam hitungan menit. Taruh di .env dan masukkan ke .gitignore.',
    p: 'Katakan ke AI: “jangan hardcode API key; pakai environment variable.”',
  },
  {
    c: 'vibe',
    t: 'XSS',
    d: 'Cross-Site Scripting. Penyerang menyisipkan skrip lewat input yang ditampilkan kembali tanpa disaring. Selalu perlakukan input pengguna sebagai tidak tepercaya.',
  },
  {
    c: 'vibe',
    t: 'SQL injection',
    d: 'Penyerang menyelipkan perintah SQL lewat input form. Dicegah dengan query berparameter atau ORM.',
  },
  {
    c: 'vibe',
    t: 'Test (unit, e2e)',
    d: 'Kode yang memeriksa kode. Unit test menguji fungsi kecil. End-to-end (e2e) menjalankan alur lengkap seperti pengguna sungguhan (Playwright, Cypress). Sangat membantu agar perubahan AI tidak merusak yang sudah jalan.',
  },
  {
    c: 'vibe',
    t: '“Works on my machine”',
    d: 'Jalan di komputermu tetapi gagal di tempat lain, biasanya karena perbedaan versi, variabel lingkungan, atau berkas yang tidak ikut di-commit.',
  }
);
