// Kategori: GitHub & alur kerja (urut sesuai alur: siapkan, kerjakan, review, rilis, otomatisasi, aman)
TERMS.push(
  {
    c: 'github',
    t: 'Repository (repo)',
    d: 'Folder proyek yang dilacak Git, berisi berkas dan seluruh riwayat perubahannya. Di GitHub, repo bisa publik (semua orang bisa lihat) atau private.',
    a: 'Map proyek yang mencatat setiap revisi.',
  },
  {
    c: 'github',
    t: 'Remote & origin',
    d: 'Remote adalah alamat salinan repo di server, misalnya GitHub. “origin” adalah nama bawaan untuk remote yang kamu hubungkan atau clone pertama kali.',
    a: 'Alamat gudang pusat tempat salinan proyekmu disimpan.',
  },
  {
    c: 'github',
    t: 'Clone',
    d: 'Mengunduh seluruh repo dari GitHub ke komputermu, lengkap dengan riwayatnya, dan otomatis terhubung ke remote. Perintah: git clone <alamat-repo>.',
  },
  {
    c: 'github',
    t: 'Fork',
    d: 'Salinan repo orang lain di akunmu sendiri. Dipakai untuk berkontribusi ke proyek yang tidak kamu miliki: ubah di fork-mu, lalu ajukan Pull Request.',
    a: 'Fotokopi buku yang boleh kamu coret-coret, lalu kamu usulkan perbaikannya ke penulis.',
  },
  {
    c: 'github',
    t: 'Staging area (git add)',
    d: 'Area antara kerja dan commit. git add memilih perubahan mana yang akan masuk commit berikutnya, jadi satu commit bisa berisi satu topik saja.',
    a: 'Keranjang belanja sebelum kasir (commit).',
  },
  {
    c: 'github',
    t: 'Push',
    d: 'Mengirim commit dari komputermu ke GitHub. Perintah: git push. Sebelum push, pastikan commit sudah berisi hal yang mau dibagikan.',
  },
  {
    c: 'github',
    t: 'Pull & fetch',
    d: 'git fetch mengambil kabar terbaru dari GitHub tanpa mengubah berkasmu. git pull = fetch lalu menggabungkan ke branch yang sedang aktif. Biasakan pull sebelum mulai bekerja.',
    p: 'Jelaskan beda git fetch dan git pull dengan contoh kondisi sebelum dan sesudah.',
  },
  {
    c: 'github',
    t: 'Main branch',
    d: 'Branch utama yang dianggap versi stabil proyek, biasanya bernama main (dulu sering master). Banyak tim hanya menggabungkan kode ke sini lewat Pull Request.',
  },
  {
    c: 'github',
    t: 'Feature branch',
    d: 'Branch pendek yang dibuat untuk satu pekerjaan, misalnya fitur atau perbaikan bug, lalu digabung ke main dan dihapus. Nama yang jelas membantu, misalnya fitur/login-form.',
  },
  {
    c: 'github',
    t: 'GitHub Flow',
    d: 'Alur kerja sederhana: (1) buat branch dari main, (2) commit perubahan, (3) push dan buka Pull Request, (4) review dan perbaiki, (5) merge ke main, (6) hapus branch. Cocok untuk tim kecil dan proyek pribadi.',
    a: 'Menulis di kertas coretan dulu, diperiksa, baru disalin ke buku utama.',
  },
  {
    c: 'github',
    t: 'Issue',
    d: 'Catatan tugas, bug, atau ide di GitHub. Bisa diberi label, penanggung jawab, dan ditautkan ke Pull Request. Menulis “Closes #12” di PR akan menutup issue #12 saat PR digabung.',
    p: 'Bantu saya menulis issue untuk bug berikut: langkah mengulang, hasil yang diharapkan, hasil yang terjadi.',
  },
  {
    c: 'github',
    t: 'Review di Pull Request',
    d: 'Orang lain membaca perubahan di Pull Request sebelum digabung, memberi komentar, atau menyetujui. Tujuannya menangkap bug, menjaga kualitas, dan berbagi pengetahuan.',
    a: 'Proofreading sebelum naskah dicetak.',
  },
  {
    c: 'github',
    t: 'Draft pull request',
    d: 'Pull Request yang ditandai belum siap digabung. Berguna untuk meminta masukan lebih awal atau menjalankan pemeriksaan otomatis sambil pekerjaan berjalan.',
  },
  {
    c: 'github',
    t: 'Merge, squash, rebase',
    d: 'Tiga cara menggabungkan PR. Merge menjaga semua commit apa adanya. Squash meringkas semua commit PR menjadi satu. Rebase menyusun ulang commit seolah dibuat di atas main terbaru. Pemula aman memakai merge atau squash.',
  },
  {
    c: 'github',
    t: 'Conventional Commits',
    d: 'Kebiasaan menulis pesan commit dengan awalan yang jelas, seperti feat: tambah filter, fix: perbaiki tombol, docs: ubah README. Riwayat jadi mudah dibaca dan bisa diolah otomatis.',
    p: 'Buatkan pesan commit gaya Conventional Commits untuk perubahan berikut: ...',
  },
  {
    c: 'github',
    t: '.gitignore',
    d: 'Berkas daftar yang tidak boleh dilacak Git, misalnya node_modules, berkas .env berisi rahasia, dan hasil build. Pasang sebelum commit pertama, karena berkas yang sudah terlanjur dilacak tetap dilacak.',
  },
  {
    c: 'github',
    t: 'README',
    d: 'Berkas README.md yang tampil di halaman depan repo. Isinya apa proyek ini, cara menjalankan, dan cara berkontribusi. Ini kesan pertama orang yang mampir ke repomu.',
  },
  {
    c: 'github',
    t: 'Git stash',
    d: 'Menyimpan sementara perubahan yang belum di-commit agar folder kerja bersih, misalnya saat harus pindah branch mendadak. git stash menyimpan, git stash pop mengembalikan.',
    a: 'Menyingkirkan meja kerja ke laci sebentar.',
  },
  {
    c: 'github',
    t: 'Revert vs reset',
    d: 'git revert membuat commit baru yang membatalkan commit lama, aman untuk riwayat yang sudah dibagikan. git reset --hard menghapus perubahan dan memutar riwayat mundur, jadi berbahaya kalau salah pakai.',
    p: 'Saya salah commit. Jelaskan opsi paling aman untuk membatalkannya, dengan langkah dan risikonya.',
  },
  {
    c: 'github',
    t: 'Force push',
    d: 'git push --force menimpa riwayat di GitHub dengan versi lokalmu. Dibutuhkan setelah riwayat ditulis ulang, tapi bisa menghapus kerja orang lain. Gunakan --force-with-lease agar lebih aman, dan jangan di main bersama tim.',
  },
  {
    c: 'github',
    t: 'Tag & Release',
    d: 'Tag menandai commit tertentu, biasanya versi seperti v1.2.0. Release adalah halaman di GitHub untuk satu versi, lengkap dengan catatan perubahan dan berkas unduhan.',
    a: 'Stempel edisi pada naskah yang sudah final.',
  },
  {
    c: 'github',
    t: 'Branch protection',
    d: 'Aturan di GitHub untuk melindungi branch penting, misalnya wajib lewat Pull Request, wajib review, wajib pemeriksaan otomatis lulus, dan melarang force push.',
    a: 'Gembok di pintu ruang arsip.',
  },
  {
    c: 'github',
    t: 'GitHub Actions',
    d: 'Otomatisasi bawaan GitHub. Workflow ditulis dalam berkas YAML di .github/workflows/ dan berjalan saat ada kejadian, seperti push atau PR, untuk menjalankan test, cek format, atau deploy.',
    a: 'Robot asisten yang mengecek pekerjaanmu setiap kali kamu mengirimnya.',
    p: 'Buatkan workflow GitHub Actions yang menjalankan npm ci lalu npm test setiap ada push dan pull request.',
  },
  {
    c: 'github',
    t: 'Workflow, job, step',
    d: 'Tiga tingkatan di Actions. Workflow adalah satu berkas otomatisasi. Job adalah kelompok langkah yang berjalan di satu mesin. Step adalah satu perintah atau satu action di dalam job.',
  },
  {
    c: 'github',
    t: 'Status check',
    d: 'Hasil pemeriksaan otomatis pada commit atau PR: centang hijau lulus, silang merah gagal. Dengan branch protection, PR yang gagal check bisa dicegah digabung.',
  },
  {
    c: 'github',
    t: 'GitHub Pages',
    d: 'Hosting gratis untuk situs statis langsung dari repo. Aktifkan di Settings > Pages, pilih branch dan folder. Alamatnya berbentuk <username>.github.io/<repo>. Berkas berawalan underscore bisa diabaikan Jekyll kecuali ada berkas .nojekyll.',
  },
  {
    c: 'github',
    t: 'Secrets & environment variable',
    d: 'Rahasia seperti API key dan token jangan ditulis di kode. Simpan di GitHub Secrets (Settings > Secrets and variables) dan baca dari workflow. Jika rahasia sempat ter-commit, anggap sudah bocor dan buat yang baru.',
    p: 'Tinjau kode ini dan tunjukkan bagian yang menyimpan rahasia di tempat yang salah.',
  },
  {
    c: 'github',
    t: 'Personal access token & SSH key',
    d: 'Dua cara membuktikan identitasmu ke GitHub dari komputer. Token dipakai sebagai pengganti password untuk HTTPS. SSH key memakai sepasang kunci, dan hanya kunci publiknya yang didaftarkan ke GitHub. Jangan bagikan token atau kunci privat.',
  },
  {
    c: 'github',
    t: 'Email noreply GitHub',
    d: 'Alamat khusus dari GitHub (ID+username@users.noreply.github.com) untuk dipakai di commit, supaya email aslimu tidak terlihat di riwayat repo publik. Atur di git config user.email dan aktifkan opsi keep my email private.',
  },
  {
    c: 'github',
    t: 'Dependabot',
    d: 'Fitur GitHub yang memeriksa dependensi proyek dan membuka Pull Request otomatis saat ada versi baru atau celah keamanan yang diketahui. Tetap perlu direview dan dites sebelum digabung.',
  },
  {
    c: 'github',
    t: 'CODEOWNERS',
    d: 'Berkas yang menentukan siapa pemilik folder atau berkas tertentu. Mereka otomatis diminta me-review PR yang menyentuh bagian itu. Berguna di tim yang lebih besar.',
  }
);
