// Jalur belajar bertingkat. Nama istilah harus sama persis dengan nama di js/data/terms (dicek oleh npm run check).
const LEVELS = [
  {
    k: 'pemula',
    n: 'Pemula',
    s: 'Kenali cara kerja web dan buat halaman pertamamu.',
    steps: [
      {
        t: 'Bagaimana web bekerja',
        terms: ['Browser', 'Client & Server', 'URL', 'Domain', 'HTTP / HTTPS', 'Localhost'],
      },
      {
        t: 'Tiga bahasa utama',
        terms: ['HTML', 'CSS', 'JavaScript (JS)', 'Semantic HTML', 'DOM'],
      },
      {
        t: 'Tata letak dasar',
        terms: [
          'Box model',
          'Flexbox',
          'Responsive web design',
          'Viewport',
          'Header',
          'Navbar',
          'Footer',
        ],
      },
      {
        t: 'Alat kerja',
        terms: [
          'VS Code',
          'CLI / Terminal',
          'Direktori kerja (pwd, cd, ls)',
          'DevTools',
          'Git',
          'GitHub',
        ],
      },
      { t: 'Tayang pertama', terms: ['Deploy', 'Hosting', 'GitHub Pages', 'Commit', 'Branch'] },
    ],
  },
  {
    k: 'menengah',
    n: 'Menengah',
    s: 'Bangun aplikasi interaktif dengan data dan kerja tim.',
    steps: [
      {
        t: 'CSS yang lebih matang',
        terms: [
          'CSS Grid',
          'Media query',
          'Mobile-first',
          'CSS variable',
          'Position',
          'Transition & animation',
        ],
      },
      {
        t: 'JavaScript untuk interaksi',
        terms: [
          'Event handling',
          'Async / Await & Promise',
          'API',
          'JSON',
          'Query parameter',
          'localStorage',
        ],
      },
      {
        t: 'Framework dan komponen',
        terms: [
          'npm / pnpm / yarn',
          'package.json',
          'Library vs Framework',
          'React',
          'Component',
          'Props',
          'State',
          'Tailwind CSS',
        ],
      },
      {
        t: 'Data dan akun',
        terms: [
          'Database',
          'REST API',
          'CRUD',
          'SELECT',
          'Authentication vs Authorization',
          'Session & Cookie',
          'Environment variable (.env)',
        ],
      },
      {
        t: 'Kualitas dan kolaborasi',
        terms: [
          'Pull Request (PR)',
          'GitHub Flow',
          'Accessibility (a11y)',
          'SEO',
          'Form & validasi',
          'Debugging',
          'TypeScript (TS)',
        ],
      },
      {
        t: 'Bekerja dengan AI',
        terms: ['Vibe coding', 'Prompt', 'Hallucination', 'Iterasi kecil', 'Code review'],
      },
    ],
  },
  {
    k: 'lanjut',
    n: 'Lanjut',
    s: 'Cepat, aman, teruji, dan siap dirawat tim.',
    steps: [
      {
        t: 'Performa dan PWA',
        terms: [
          'PWA',
          'Service Worker',
          'Core Web Vitals',
          'Lighthouse',
          'Lazy loading',
          'CDN',
          'CSR, SSR, SSG',
        ],
      },
      {
        t: 'Keamanan',
        terms: [
          'Token / JWT',
          'CORS',
          'CSRF',
          'XSS',
          'SQL injection',
          'Password hashing',
          'Least privilege',
          'Secret management',
        ],
      },
      {
        t: 'Pengujian',
        terms: [
          'Test (unit, e2e)',
          'Integration testing',
          'Regression testing',
          'Test coverage',
          'Boundary value analysis',
        ],
      },
      {
        t: 'Arsitektur dan data lanjut',
        terms: [
          'Separation of concerns',
          'MVC',
          'Modular architecture',
          'Database migration',
          'Index database',
          'Transaction',
          'Serverless',
        ],
      },
      {
        t: 'Rilis dan otomatisasi',
        terms: [
          'CI/CD',
          'GitHub Actions',
          'Branch protection',
          'Docker / Container',
          'Rollback',
          'Technical debt',
        ],
      },
    ],
  },
];
