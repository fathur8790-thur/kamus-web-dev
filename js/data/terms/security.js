// Kategori: Keamanan aplikasi (8 istilah)
TERMS.push(
  {
    c: 'security',
    t: 'Password hashing',
    d: 'Mengubah password menjadi hash menggunakan algoritma khusus password seperti Argon2id atau bcrypt, dengan salt. Password asli tidak disimpan.',
    a: 'Menyimpan sidik verifikasi, bukan kunci aslinya.',
  },
  {
    c: 'security',
    t: 'CSRF',
    d: 'Cross-Site Request Forgery: memancing browser pengguna yang sudah login mengirim request yang tidak diinginkan. Mitigasi antara lain SameSite cookie dan CSRF token sesuai arsitektur.',
    a: 'Orang lain memanfaatkan sesi yang masih terbuka untuk bertindak atas nama pengguna.',
  },
  {
    c: 'security',
    t: 'RBAC',
    d: 'Role-Based Access Control: hak akses diberikan berdasarkan peran seperti admin, editor, dan viewer.',
    a: 'Kunci ruangan dibagikan berdasarkan jabatan.',
  },
  {
    c: 'security',
    t: 'Least privilege',
    d: 'Prinsip memberi pengguna, service, atau API hanya izin minimum yang dibutuhkan.',
    a: 'Kunci hanya untuk ruangan yang memang perlu dimasuki.',
  },
  {
    c: 'security',
    t: 'Input sanitization',
    d: 'Membersihkan atau menormalkan input sesuai konteks penggunaan. Ini berbeda dari validasi; sanitasi tidak boleh dijadikan satu-satunya pertahanan.',
    a: 'Membersihkan bahan sebelum digunakan, sambil tetap memeriksa apakah bahan itu valid.',
  },
  {
    c: 'security',
    t: 'HTTPS & TLS',
    d: 'TLS mengenkripsi koneksi antara client dan server serta membantu memastikan identitas server. HTTPS adalah HTTP yang berjalan di atas TLS.',
    a: 'Amplop tersegel untuk komunikasi jaringan.',
  },
  {
    c: 'security',
    t: 'Secret management',
    d: 'Cara menyimpan, membatasi akses, merotasi, dan mencabut secret seperti API key. Secret tidak boleh ditanam di frontend karena kode frontend dapat dilihat pengguna.',
    a: 'Kunci brankas disimpan di tempat terbatas, bukan ditempel di pintu.',
  },
  {
    c: 'security',
    t: 'Privacy policy',
    d: 'Halaman yang menjelaskan data apa yang dikumpulkan, untuk apa, berapa lama disimpan, dan hak pengguna. Form yang mengumpulkan data pribadi (seperti email) sebaiknya menautkannya.',
  }
);
