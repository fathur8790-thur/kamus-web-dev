// Data komponen Website Playground: penjelasan untuk Inspector dan contoh kode.
// Untuk menambah komponen: tambah entri di sini, tombol di Component Tree (index.html),
// dan atribut data-component pada elemen toko demo.
// code(...) menyambung baris kode dengan newline agar mudah dibaca dan diedit.
const code = (...lines) => lines.join('\n');

const COMPONENTS = {
  navbar: {
    name: 'Navbar',
    type: 'Navigation component',
    desc: 'Area navigasi utama yang membantu pengunjung berpindah ke halaman atau bagian penting website. Umumnya berada di bagian atas halaman dan dapat berisi logo, menu, serta akses akun atau keranjang.',
    func: [
      'Memberi orientasi lokasi kepada pengguna.',
      'Menyediakan akses cepat ke halaman penting.',
      'Menjaga pola navigasi tetap konsisten antarhalaman.',
    ],
    how: 'Pada desktop, menu biasanya tampil horizontal. Pada layar kecil, sebagian menu dapat dipindahkan ke tombol hamburger yang membuka panel navigasi.',
    tech: 'Semantic HTML <nav>, CSS Flexbox, responsive breakpoint, dan event handler untuk menu mobile.',
    use: 'Header toko online, menu dashboard, navigasi company profile.',
    related: ['Header', 'Navigation', 'Responsive Design', 'Hamburger menu'],
    html: code(
      '<header class="site-header">',
      '  <a class="logo" href="/">NOVA</a>',
      '  <nav aria-label="Main navigation">',
      '    <a href="/">Home</a>',
      '    <a href="/products">Products</a>',
      '  </nav>',
      '</header>'
    ),
    css: code(
      '.site-header {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  padding: 1rem 2rem;',
      '}'
    ),
    js: code(
      'const menuButton = document.querySelector(".menu-button");',
      'menuButton.addEventListener("click", () => {',
      '  document.body.classList.toggle("menu-open");',
      '});'
    ),
    react: code(
      'function Navbar() {',
      '  return (',
      '    <header className="site-header">',
      '      <a href="/">NOVA</a>',
      '      <nav aria-label="Main navigation">',
      '        <a href="/products">Products</a>',
      '      </nav>',
      '    </header>',
      '  );',
      '}'
    ),
  },

  logo: {
    name: 'Logo / Brand mark',
    type: 'Brand identity',
    desc: 'Elemen visual atau teks yang mewakili identitas brand. Logo biasanya menjadi tautan kembali ke halaman utama.',
    func: ['Membantu pengguna mengenali brand.', 'Menjadi titik orientasi di area header.'],
    how: 'Logo sering dibungkus anchor link sehingga dapat diklik untuk kembali ke homepage.',
    tech: 'HTML <a> dan <img> atau teks; SVG untuk logo vektor; alt text jika berupa gambar.',
    use: 'Logo toko, aplikasi SaaS, portal perusahaan.',
    related: ['Navbar', 'Anchor link', 'SVG'],
    html: code(
      '<a class="logo" href="/" aria-label="NOVA - Home">',
      '  <img src="/logo.svg" alt="NOVA">',
      '</a>'
    ),
    css: code('.logo img {', '  display: block;', '  width: 112px;', '  height: auto;', '}'),
    js: code('// Logo berupa link: browser menangani navigasinya.'),
    react: code('function Brand() {', '  return <a href="/" aria-label="NOVA home">NOVA</a>;', '}'),
  },

  navigation: {
    name: 'Navigation links',
    type: 'Navigation pattern',
    desc: 'Kumpulan tautan yang mengarahkan pengguna ke halaman atau section tertentu. Gunakan label yang jelas dan urutan yang sesuai prioritas.',
    func: ['Mempermudah pencarian konten.', 'Membuat struktur informasi mudah dipahami.'],
    how: 'Setiap item biasanya berupa anchor link untuk navigasi halaman. Untuk aksi, gunakan button, bukan anchor.',
    tech: 'HTML <nav>, <a>, aria-label, CSS gap/flexbox, routing pada aplikasi SPA.',
    use: 'Menu Home, Products, About, Contact.',
    related: ['Navbar', 'Anchor link', 'Routing', 'Accessibility'],
    html: code(
      '<nav aria-label="Main navigation">',
      '  <a href="/">Home</a>',
      '  <a href="/products">Products</a>',
      '  <a href="/about">About</a>',
      '</nav>'
    ),
    css: code('nav { display: flex; gap: 1rem; }', 'nav a { text-decoration: none; }'),
    js: code('// Link navigasi halaman biasa tidak membutuhkan JS.'),
    react: code(
      'const links = ["Home", "Products", "About"];',
      'function Navigation() {',
      '  return <nav>{links.map(x => <a key={x} href={`/${x.toLowerCase()}`}>{x}</a>)}</nav>;',
      '}'
    ),
  },

  cart: {
    name: 'Cart / Shopping bag',
    type: 'Interactive component',
    desc: 'Komponen untuk melihat ringkasan barang yang dipilih pengguna sebelum checkout. Angka pada ikon biasanya menunjukkan jumlah item di keranjang.',
    func: [
      'Menampilkan jumlah item yang dipilih.',
      'Membuka ringkasan keranjang.',
      'Menjadi pintu masuk ke proses checkout.',
    ],
    how: 'Klik tombol Bag pada simulasi untuk membuka modal. Pada aplikasi nyata, isi cart dikelola oleh state atau backend agar konsisten antarhalaman/perangkat.',
    tech: 'Button, state management, event handler, cart API, session atau database.',
    use: 'E-commerce, ticket booking, food ordering.',
    related: ['State', 'Modal', 'Checkout', 'CRUD'],
    html: code(
      '<button type="button" aria-label="Open shopping bag">',
      '  Bag (<span id="cart-count">2</span>)',
      '</button>'
    ),
    css: code(
      '.cart-button {',
      '  border: 1px solid #ddd;',
      '  border-radius: .5rem;',
      '  padding: .5rem .75rem;',
      '}'
    ),
    js: code(
      'let cartCount = 0;',
      'function addToCart() {',
      '  cartCount += 1;',
      '  document.querySelector("#cart-count").textContent = cartCount;',
      '}'
    ),
    react: code(
      'function CartButton({ count, onOpen }) {',
      '  return <button onClick={onOpen}>Bag ({count})</button>;',
      '}'
    ),
  },

  hero: {
    name: 'Hero section',
    type: 'Page section',
    desc: 'Area pembuka yang paling menonjol pada halaman. Biasanya menyampaikan value proposition, headline, deskripsi singkat, visual pendukung, dan call-to-action.',
    func: [
      'Menjelaskan pesan utama halaman.',
      'Mengarahkan perhatian ke tindakan prioritas.',
      'Membentuk kesan pertama pengunjung.',
    ],
    how: 'Disusun dengan hierarki tipografi dan layout yang kuat. CTA mengarahkan pengguna ke aksi berikutnya, misalnya melihat produk.',
    tech: 'Semantic section, heading hierarchy, CSS Grid/Flexbox, responsive image, CTA button/link.',
    use: 'Landing page, homepage, halaman campaign.',
    related: ['Landing page', 'CTA', 'Typography', 'Above the fold'],
    html: code(
      '<section class="hero">',
      '  <p>New collection</p>',
      '  <h1>Everyday essentials, made better.</h1>',
      '  <a href="/products">Explore collection</a>',
      '</section>'
    ),
    css: code(
      '.hero {',
      '  display: grid;',
      '  grid-template-columns: 1.2fr .8fr;',
      '  gap: 2rem;',
      '  padding: 4rem 2rem;',
      '}'
    ),
    js: code(
      'document.querySelector(".hero a")',
      '  .addEventListener("click", () => {',
      '    console.log("CTA clicked");',
      '  });'
    ),
    react: code(
      'function Hero() {',
      '  return <section className="hero">',
      '    <h1>Everyday essentials, made better.</h1>',
      '    <a href="/products">Explore collection</a>',
      '  </section>;',
      '}'
    ),
  },

  'product-list': {
    name: 'Product section / Product listing',
    type: 'Content section',
    desc: 'Bagian yang menampilkan kumpulan produk. Biasanya berisi judul, filter kategori, sorting, dan grid/list product card.',
    func: [
      'Menampilkan katalog produk.',
      'Membantu pengguna membandingkan pilihan.',
      'Menghubungkan katalog dengan detail produk.',
    ],
    how: 'Data produk umumnya berasal dari API atau database. Frontend mengubah data tersebut menjadi kumpulan Product Card.',
    tech: 'Array rendering, API fetch, grid layout, filtering, pagination atau infinite scroll.',
    use: 'Katalog e-commerce, daftar layanan, katalog aset.',
    related: ['Product card', 'API', 'Filtering', 'Pagination'],
    html: code(
      '<section aria-labelledby="products-title">',
      '  <h2 id="products-title">Curated for you</h2>',
      '  <div class="product-grid">...</div>',
      '</section>'
    ),
    css: code(
      '.product-grid {',
      '  display: grid;',
      '  grid-template-columns: repeat(3, 1fr);',
      '  gap: 1rem;',
      '}'
    ),
    js: code(
      'const visibleProducts = products.filter(product =>',
      '  activeCategory === "All" || product.category === activeCategory',
      ');'
    ),
    react: code(
      'function ProductList({ products }) {',
      '  return <div className="product-grid">',
      '    {products.map(product => <ProductCard key={product.id} product={product} />)}',
      '  </div>;',
      '}'
    ),
  },

  'category-filter': {
    name: 'Category filter',
    type: 'Filtering control',
    desc: 'Kontrol untuk menyaring daftar produk berdasarkan kategori atau atribut tertentu. Filter mengubah data yang ditampilkan, bukan menghapus data sumber.',
    func: ['Mengurangi pilihan yang tidak relevan.', 'Mempercepat pencarian produk.'],
    how: 'Ketika kategori dipilih, state kategori aktif berubah lalu daftar produk dihitung ulang berdasarkan kategori tersebut.',
    tech: 'Button/select, event handling, array.filter(), query parameters untuk filter server-side.',
    use: 'Filter kategori, status pesanan, departemen, rentang tanggal.',
    related: ['Filtering', 'State', 'Event handling', 'Query parameter'],
    html: code(
      '<div class="filters" aria-label="Product categories">',
      '  <button type="button" aria-pressed="true">All</button>',
      '  <button type="button">Accessories</button>',
      '</div>'
    ),
    css: code(
      '.filters { display: flex; gap: .5rem; }',
      '.filters button[aria-pressed="true"] { background: #edf1ff; }'
    ),
    js: code(
      'const filtered = products.filter(item =>',
      '  activeCategory === "All" || item.category === activeCategory',
      ');'
    ),
    react: code(
      'const [category, setCategory] = useState("All");',
      'const visible = products.filter(p => category === "All" || p.category === category);'
    ),
  },

  'product-card': {
    name: 'Product card',
    type: 'Reusable UI component',
    desc: 'Kartu ringkas yang merepresentasikan satu produk. Biasanya memuat gambar, nama, harga, label, rating, dan tombol aksi.',
    func: [
      'Menyajikan informasi produk secara konsisten.',
      'Mengarahkan ke detail produk.',
      'Menyediakan aksi cepat seperti Add to Cart.',
    ],
    how: 'Satu komponen card menerima data produk melalui props. Daftar produk merender banyak card dari array data.',
    tech: 'Component, props, reusable UI, CSS Grid, semantic button/link, data mapping.',
    use: 'Katalog produk, daftar artikel, dashboard data cards.',
    related: ['Component', 'Props', 'Array mapping', 'CTA'],
    html: code(
      '<article class="product-card">',
      '  <img src="bag.jpg" alt="Everyday Pack">',
      '  <h3>Everyday Pack</h3>',
      '  <p>Rp 289.000</p>',
      '  <button type="button">Add to bag</button>',
      '</article>'
    ),
    css: code(
      '.product-card {',
      '  border: 1px solid #e5e7eb;',
      '  border-radius: .75rem;',
      '  padding: .75rem;',
      '}'
    ),
    js: code('button.addEventListener("click", () => {', '  addToCart(product.id);', '});'),
    react: code(
      'function ProductCard({ product, onAdd }) {',
      '  return <article>',
      '    <h3>{product.name}</h3>',
      '    <p>{product.price}</p>',
      '    <button onClick={() => onAdd(product)}>Add to bag</button>',
      '  </article>;',
      '}'
    ),
  },

  newsletter: {
    name: 'Newsletter form',
    type: 'Form component',
    desc: 'Form untuk mengumpulkan alamat email pengguna yang ingin menerima informasi atau pembaruan. Form harus menjelaskan tujuan pengumpulan data dan memvalidasi input.',
    func: ['Mengumpulkan data kontak secara terstruktur.', 'Memberi jalur komunikasi lanjutan.'],
    how: 'Browser memeriksa format email dasar melalui input type=email. Saat submit, frontend mengirim data ke endpoint backend; simulasi ini hanya menampilkan notifikasi lokal.',
    tech: 'HTML form, input validation, submit event, API endpoint, consent dan privacy notice.',
    use: 'Newsletter, form kontak, registrasi minat.',
    related: ['Form validation', 'API', 'POST request', 'Privacy'],
    html: code(
      '<form id="newsletter">',
      '  <label for="email">Email address</label>',
      '  <input id="email" type="email" required>',
      '  <button type="submit">Subscribe</button>',
      '</form>'
    ),
    css: code('form { display: flex; gap: .5rem; }', 'input:focus { outline: 2px solid #3859d9; }'),
    js: code(
      'form.addEventListener("submit", async event => {',
      '  event.preventDefault();',
      '  const email = new FormData(form).get("email");',
      '  // Kirim ke backend melalui fetch()',
      '});'
    ),
    react: code(
      'function NewsletterForm() {',
      '  function handleSubmit(event) {',
      '    event.preventDefault();',
      '    // Validasi lalu kirim data ke API',
      '  }',
      '  return <form onSubmit={handleSubmit}>...</form>;',
      '}'
    ),
  },

  footer: {
    name: 'Footer',
    type: 'Page section',
    desc: 'Bagian penutup halaman yang biasanya memuat informasi tambahan seperti kontak, tautan bantuan, kebijakan privasi, syarat layanan, dan hak cipta.',
    func: [
      'Menyediakan informasi pendukung.',
      'Memberi akses ke tautan legal dan bantuan.',
      'Menutup struktur halaman secara konsisten.',
    ],
    how: 'Diletakkan setelah konten utama dan dapat dibagi menjadi beberapa kolom atau kelompok tautan.',
    tech: 'Semantic HTML <footer>, anchor links, CSS Grid/Flexbox.',
    use: 'Hampir semua website publik dan aplikasi web.',
    related: ['Semantic HTML', 'Navigation', 'Privacy policy'],
    html: code(
      '<footer class="site-footer">',
      '  <p>© 2026 NOVA Store</p>',
      '  <nav aria-label="Footer links">',
      '    <a href="/privacy">Privacy</a>',
      '    <a href="/terms">Terms</a>',
      '  </nav>',
      '</footer>'
    ),
    css: code(
      '.site-footer {',
      '  display: flex;',
      '  justify-content: space-between;',
      '  padding: 1.5rem;',
      '  background: #172033;',
      '  color: white;',
      '}'
    ),
    js: code('// Footer link menggunakan navigasi browser biasa.'),
    react: code('function Footer() {', '  return <footer>© 2026 NOVA Store</footer>;', '}'),
  },

  modal: {
    name: 'Modal',
    type: 'Overlay component',
    desc: 'Dialog yang tampil di atas konten utama untuk meminta perhatian atau menyelesaikan tugas tertentu. Modal biasanya mengharuskan pengguna menyelesaikan atau menutup dialog sebelum kembali ke konten.',
    func: ['Menampilkan detail atau konfirmasi.', 'Memusatkan perhatian pada satu tugas.'],
    how: 'Modal memiliki backdrop, panel dialog, tombol tutup, dan idealnya mengelola fokus keyboard serta Escape. Klik Bag pada simulasi akan membuka contoh modal.',
    tech: '<dialog>, aria-modal, focus management, keyboard events, state.',
    use: 'Konfirmasi hapus, detail cart, form edit.',
    related: ['Dialog', 'Drawer', 'Popover', 'Accessibility'],
    html: code(
      '<dialog open aria-labelledby="dialog-title">',
      '  <h2 id="dialog-title">Your bag</h2>',
      '  <p>Items selected: 2</p>',
      '  <button>Continue shopping</button>',
      '</dialog>'
    ),
    css: code(
      'dialog::backdrop { background: #11182777; }',
      'dialog { border: 0; border-radius: 12px; }'
    ),
    js: code('dialog.showModal();', 'closeButton.addEventListener("click", () => dialog.close());'),
    react: code(
      'function CartDialog({ open, onClose, count }) {',
      '  if (!open) return null;',
      '  return <div role="dialog" aria-modal="true">',
      '    <p>Items selected: {count}</p>',
      '    <button onClick={onClose}>Close</button>',
      '  </div>;',
      '}'
    ),
  },

  toast: {
    name: 'Toast notification',
    type: 'Feedback component',
    desc: 'Pesan singkat sementara yang memberi umpan balik atas aksi pengguna, misalnya item berhasil ditambahkan atau data gagal disimpan.',
    func: ['Mengonfirmasi hasil tindakan.', 'Memberi feedback tanpa mengganggu alur.'],
    how: 'Toast muncul sebentar setelah aksi dan kemudian menghilang. Pesan penting tidak boleh hanya disampaikan melalui warna.',
    tech: 'Live region aria-live, timeout, state, notification component.',
    use: 'Add to cart, save success, copy link, error notice.',
    related: ['Feedback', 'Snackbar', 'Event handling', 'Accessibility'],
    html: code('<div role="status" aria-live="polite">', '  Added to bag successfully.', '</div>'),
    css: code(
      '.toast {',
      '  position: fixed;',
      '  right: 1rem; bottom: 1rem;',
      '  padding: .75rem 1rem;',
      '  border-radius: .5rem;',
      '}'
    ),
    js: code(
      'function showToast(message) {',
      '  toast.textContent = message;',
      '  toast.hidden = false;',
      '  setTimeout(() => toast.hidden = true, 2500);',
      '}'
    ),
    react: code(
      'function Toast({ message }) {',
      '  return <div role="status" aria-live="polite">{message}</div>;',
      '}'
    ),
  },

  dropdown: {
    name: 'Sort dropdown',
    type: 'Selection menu',
    desc: 'Menu yang terbuka ke bawah untuk memilih satu opsi, misalnya urutan produk. Berbeda dengan modal, dropdown tidak menutupi seluruh halaman dan menutup saat pengguna memilih opsi, menekan Escape, atau mengklik di luar.',
    func: [
      'Menghemat ruang dengan menyembunyikan opsi sampai dibutuhkan.',
      'Membiarkan pengguna memilih satu nilai dari daftar singkat.',
      'Mengubah tampilan data tanpa pindah halaman.',
    ],
    how: 'Tombol memegang state terbuka/tertutup. Saat opsi dipilih, state urutan berubah lalu daftar produk disusun ulang. Coba pilih “Price: low to high” pada simulasi.',
    tech: 'Button dengan aria-haspopup dan aria-expanded, daftar opsi, event klik di luar, tombol Escape, posisi absolute pada CSS.',
    use: 'Urutkan produk, pilih bahasa, menu akun, aksi tambahan pada baris tabel.',
    related: ['Dropdown', 'Sorting', 'State', 'Event handling', 'Accessibility'],
    html: code(
      '<div class="sort">',
      '  <button aria-haspopup="listbox" aria-expanded="false">Sort: Featured</button>',
      '  <ul role="listbox" hidden>',
      '    <li><button role="option">Featured</button></li>',
      '    <li><button role="option">Price: low to high</button></li>',
      '  </ul>',
      '</div>'
    ),
    css: code(
      '.sort { position: relative; }',
      '.sort ul {',
      '  position: absolute;',
      '  top: calc(100% + 4px);',
      '  right: 0;',
      '  box-shadow: 0 10px 24px #14213b22;',
      '}'
    ),
    js: code(
      'button.addEventListener("click", () => {',
      '  const open = list.hidden;',
      '  list.hidden = !open;',
      '  button.setAttribute("aria-expanded", String(open));',
      '});',
      'document.addEventListener("click", e => {',
      '  if (!e.target.closest(".sort")) list.hidden = true;',
      '});'
    ),
    react: code(
      'function SortMenu({ value, onChange }) {',
      '  const [open, setOpen] = useState(false);',
      '  return (',
      '    <div className="sort">',
      '      <button aria-expanded={open} onClick={() => setOpen(!open)}>Sort: {value}</button>',
      '      {open && <ul role="listbox">...</ul>}',
      '    </div>',
      '  );',
      '}'
    ),
  },

  drawer: {
    name: 'Drawer menu',
    type: 'Overlay component',
    desc: 'Panel yang meluncur dari sisi layar, umumnya berisi menu navigasi di perangkat mobile. Seperti modal, drawer memakai latar gelap (backdrop) dan menahan fokus sampai ditutup.',
    func: [
      'Memuat navigasi lengkap tanpa memakan ruang di layar kecil.',
      'Memberi akses ke menu dengan satu ketukan jempol.',
    ],
    how: 'Tombol hamburger membuka drawer. Klik latar gelap, tombol tutup, atau tekan Escape untuk menutupnya. Pada simulasi, pilih Mobile lalu ketuk ☰.',
    tech: 'Overlay, transform translateX untuk animasi, aria-modal, focus trap, Escape handler, media query untuk menampilkan hamburger.',
    use: 'Menu mobile, filter di layar kecil, keranjang samping.',
    related: [
      'Drawer / Off-canvas',
      'Hamburger menu',
      'Overlay / Backdrop',
      'Responsive web design',
      'Accessibility',
    ],
    html: code(
      '<button aria-label="Open menu">☰</button>',
      '<aside class="drawer" role="dialog" aria-modal="true" aria-label="Menu">',
      '  <nav>...</nav>',
      '  <button aria-label="Close menu">✕</button>',
      '</aside>'
    ),
    css: code(
      '.drawer {',
      '  position: fixed;',
      '  inset: 0 auto 0 0;',
      '  width: min(78%, 260px);',
      '  transform: translateX(-100%);',
      '  transition: transform .22s;',
      '}',
      '.drawer.open { transform: none; }'
    ),
    js: code(
      'menuButton.addEventListener("click", () => drawer.classList.add("open"));',
      'document.addEventListener("keydown", e => {',
      '  if (e.key === "Escape") drawer.classList.remove("open");',
      '});'
    ),
    react: code(
      'function Drawer({ open, onClose, children }) {',
      '  if (!open) return null;',
      '  return (',
      '    <aside role="dialog" aria-modal="true">',
      '      <button onClick={onClose}>✕</button>',
      '      {children}',
      '    </aside>',
      '  );',
      '}'
    ),
  },

  'product-detail': {
    name: 'Product detail page',
    type: 'Page view',
    desc: 'Halaman yang menampilkan satu produk secara lengkap: gambar, harga, deskripsi, pilihan jumlah, dan tombol beli. Di aplikasi nyata setiap produk punya alamat URL sendiri.',
    func: [
      'Memberi informasi yang cukup untuk memutuskan membeli.',
      'Menyediakan aksi utama (Add to bag) di satu tempat.',
      'Membantu pengguna kembali lewat breadcrumb.',
    ],
    how: 'Klik nama atau gambar produk pada simulasi. Perhatikan alamat di bilah browser berubah menjadi /products/nama-produk tanpa memuat ulang halaman. Itulah routing pada SPA.',
    tech: 'Routing dinamis (/products/:slug), fetch data per produk, breadcrumb, state untuk jumlah, props pada komponen.',
    use: 'Detail produk, artikel, profil pengguna, halaman pesanan.',
    related: ['Routing', 'Breadcrumb', 'Props', 'State', 'Query parameter'],
    html: code(
      '<nav aria-label="Breadcrumb">Home › Products › Everyday Pack</nav>',
      '<article>',
      '  <h1>Everyday Pack</h1>',
      '  <p>Rp 289.000</p>',
      '  <button type="button">Add to bag</button>',
      '</article>'
    ),
    css: code(
      '.detail {',
      '  display: grid;',
      '  grid-template-columns: 1fr 1.2fr;',
      '  gap: 1rem;',
      '}',
      '@media (max-width: 520px) {',
      '  .detail { grid-template-columns: 1fr; }',
      '}'
    ),
    js: code(
      'const slug = location.pathname.split("/").pop();',
      'const product = await fetch(`/api/products/${slug}`).then(r => r.json());',
      'title.textContent = product.name;'
    ),
    react: code(
      'function ProductPage() {',
      '  const { slug } = useParams();',
      '  const product = useProduct(slug);',
      '  return <article><h1>{product.name}</h1></article>;',
      '}'
    ),
  },
};
