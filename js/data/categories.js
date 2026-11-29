// Daftar kategori Kamus. Urutan di sini = urutan tampil di halaman.
// "k" harus sama dengan nilai "c" pada istilah dan dengan token warna --c-<k> di css/tokens.css.
const CATS = [
  { k: 'dasar', n: 'Dasar web', s: 'Fondasi yang sering disebut' },
  { k: 'layout', n: 'Komponen & layout', s: 'Nama bagian di halaman' },
  { k: 'css', n: 'CSS & responsif', s: 'Cara tampilan menyesuaikan' },
  { k: 'uiux', n: 'UI / UX', s: 'Bahasa desainer' },
  { k: 'framework', n: 'Framework & tools', s: 'Peralatan developer' },
  { k: 'pwa', n: 'PWA & performa', s: 'Cepat, bisa dipasang, mudah ditemukan' },
  { k: 'backend', n: 'Backend & data', s: 'Di balik layar' },
  { k: 'deploy', n: 'Deploy & Git', s: 'Dari laptop ke internet' },
  { k: 'vibe', n: 'Vibe coding', s: 'Bekerja bersama AI' },
  { k: 'frontend', n: 'Frontend lanjutan', s: 'Pola kerja React dan UI dinamis' },
  { k: 'security', n: 'Keamanan aplikasi', s: 'Melindungi data dan akses' },
  { k: 'testing', n: 'Testing & QA', s: 'Memastikan fitur sesuai kebutuhan' },
  { k: 'architecture', n: 'Arsitektur aplikasi', s: 'Menyusun sistem agar terkelola' },
  { k: 'github', n: 'GitHub & alur kerja', s: 'Dari commit sampai rilis dengan rapi' },
  { k: 'terminal', n: 'Terminal & DevTools', s: 'Perintah dan alat untuk mencari tahu sendiri' },
  {
    k: 'a11y',
    n: 'Aksesibilitas & SEO',
    s: 'Bisa dipakai semua orang dan ditemukan mesin pencari',
  },
  {
    k: 'bahasa',
    n: 'TypeScript & SQL dasar',
    s: 'Dua bahasa yang sering muncul setelah JavaScript',
  },
  { k: 'banding', n: 'Perbandingan istilah', s: 'Dua hal yang sering tertukar' },
  { k: 'workflow', n: 'Workflow tim & dokumentasi', s: 'Dari kebutuhan sampai rilis' },
];
