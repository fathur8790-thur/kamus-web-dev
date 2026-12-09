// Sidebar + router hash. Satu "halaman" tampil sekali waktu; isi halaman ada di index.html (div.view).
// Rute: #/beranda  #/belajar/jalur  #/belajar/alur  #/kamus  #/kamus/<kategori>  #/playground  #/progres
// Bergantung pada: CATS, TERMS. Dipanggil oleh kamus.js dan playground.js lewat window.KamusNav.
const KamusNav = (() => {
  const $ = (s, r = document) => r.querySelector(s);
  const app = $('#app');
  const side = $('#side');
  if (!app || !side || typeof CATS === 'undefined')
    return { show() {}, route: () => '', cat: () => 'all', forget() {} };
  const ls = {
    g(k) {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    s(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch {
        /* abaikan */
      }
    },
  };

  const GROUPS = [
    { n: 'Fondasi', cats: ['dasar', 'layout', 'css', 'uiux'] },
    { n: 'Membangun', cats: ['framework', 'frontend', 'backend', 'bahasa'] },
    { n: 'Alat & cara kerja', cats: ['terminal', 'deploy', 'github', 'workflow', 'vibe'] },
    { n: 'Kualitas', cats: ['pwa', 'security', 'testing', 'architecture', 'a11y', 'banding'] },
  ];
  const ICON = {
    home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
    learn: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 7h6"/>',
    dict: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    play: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M10 13l4 2-4 2z"/>',
    prog: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    caret: '<path d="m6 9 6 6 6-6"/>',
    chev: '<path d="m15 6-6 6 6 6"/>',
  };
  // ICON berisi konstanta tepercaya di berkas ini, jadi boleh mentah
  const svg = k =>
    raw(
      `<svg class="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON[k]}</svg>`
    );
  const catName = k => (CATS.find(c => c.k === k) || {}).n || k;
  const count = k => TERMS.filter(t => t.c === k).length;

  // ---------- sidebar markup
  side.innerHTML = html` <div class="side-head">
      <a class="logo" href="#/beranda" aria-label="Kamus Web Dev, ke Beranda"
        ><b>&lt;/&gt;</b><span class="lbl">Kamus Web Dev</span></a
      >
      <button
        type="button"
        class="side-toggle"
        id="side-toggle"
        aria-label="Ciutkan menu"
        aria-expanded="true"
      >
        ${svg('chev')}
      </button>
    </div>
    <nav class="side-nav" aria-label="Menu utama">
      <ul>
        <li>
          <a href="#/beranda" data-r="beranda" title="Beranda"
            >${svg('home')}<span class="lbl">Beranda</span></a
          >
        </li>
        <li class="grp" data-g="belajar">
          <button
            type="button"
            class="grp-h"
            aria-expanded="true"
            aria-controls="g-belajar"
            data-def="#/belajar/jalur"
            title="Belajar"
          >
            ${svg('learn')}<span class="lbl">Belajar</span>${svg('caret')}
          </button>
          <ul id="g-belajar">
            <li><a href="#/belajar/jalur" data-r="belajar/jalur">Jalur belajar</a></li>
            <li><a href="#/belajar/alur" data-r="belajar/alur">Alur GitHub</a></li>
          </ul>
        </li>
        <li class="grp" data-g="kamus">
          <button
            type="button"
            class="grp-h"
            aria-expanded="true"
            aria-controls="g-kamus"
            data-def="#/kamus"
            title="Kamus"
          >
            ${svg('dict')}<span class="lbl">Kamus</span>${svg('caret')}
          </button>
          <ul id="g-kamus">
            <li>
              <a href="#/kamus" data-r="kamus">Semua istilah <small>${TERMS.length}</small></a>
            </li>
            ${GROUPS.map(
              (g, gi) =>
                html`<li class="sub" data-s="${gi}">
                  <button type="button" class="sub-h" aria-expanded="false" aria-controls="s-${gi}">
                    ${g.n}${svg('caret')}
                  </button>
                  <ul id="s-${gi}">
                    ${g.cats.map(
                      k =>
                        html`<li>
                          <a href="#/kamus/${k}" data-r="kamus/${k}" style="--c:var(--c-${k})"
                            ><i class="dot"></i>${catName(k)} <small>${count(k)}</small></a
                          >
                        </li>`
                    )}
                  </ul>
                </li>`
            )}
          </ul>
        </li>
        <li>
          <a href="#/playground" data-r="playground" title="Website Playground"
            >${svg('play')}<span class="lbl">Playground</span></a
          >
        </li>
        <li>
          <a href="#/progres" data-r="progres" title="Progres & data"
            >${svg('prog')}<span class="lbl">Progres &amp; data</span></a
          >
        </li>
      </ul>
    </nav>
    <div class="side-foot lbl">
      <small>Sudah dipahami</small><b id="side-kn">0</b><small> / ${TERMS.length}</small>
      <div class="meter"><i id="side-mt"></i></div>
    </div>`;

  const views = [...document.querySelectorAll('.view')];
  const links = [...side.querySelectorAll('a[data-r]')];
  const toggle = $('#side-toggle');
  const opener = $('#side-open');
  const backdrop = $('#side-backdrop');
  const wide = window.matchMedia('(min-width: 57.01rem)');

  // ---------- ciut / lebar (desktop) dan laci (HP)
  let pref = ls.g('kamus:side') === 'mini' ? 'mini' : 'full';
  let mini = pref === 'mini';
  let current = '';
  let curCat = 'all';
  function applyMini() {
    app.classList.toggle('is-mini', mini && wide.matches);
    const m = mini && wide.matches;
    toggle.setAttribute('aria-expanded', String(!m));
    toggle.setAttribute('aria-label', m ? 'Perluas menu' : 'Ciutkan menu');
  }
  toggle.addEventListener('click', () => {
    mini = !mini;
    if (current !== 'playground') {
      pref = mini ? 'mini' : 'full';
      ls.s('kamus:side', pref);
    }
    applyMini();
  });
  wide.addEventListener('change', () => {
    closeDrawer();
    applyMini();
  });

  function openDrawer() {
    app.classList.add('drawer');
    backdrop.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    opener.setAttribute('aria-label', 'Tutup menu');
    const first = side.querySelector('a, button');
    first && first.focus();
  }
  function closeDrawer(restore) {
    if (!app.classList.contains('drawer')) return;
    app.classList.remove('drawer');
    backdrop.hidden = true;
    opener.setAttribute('aria-expanded', 'false');
    opener.setAttribute('aria-label', 'Buka menu');
    if (restore) opener.focus();
  }
  opener.addEventListener('click', () =>
    app.classList.contains('drawer') ? closeDrawer(true) : openDrawer()
  );
  backdrop.addEventListener('click', () => closeDrawer(true));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && app.classList.contains('drawer')) closeDrawer(true);
  });

  // ---------- grup yang bisa dilipat
  side.addEventListener('click', e => {
    const gh = e.target.closest('.grp-h');
    if (gh) {
      if (mini && wide.matches) {
        location.hash = gh.dataset.def; // ciut: tombol grup langsung membuka halaman utamanya
        return;
      }
      gh.setAttribute('aria-expanded', String(gh.getAttribute('aria-expanded') !== 'true'));
      return;
    }
    const sh = e.target.closest('.sub-h');
    if (sh) {
      sh.setAttribute('aria-expanded', String(sh.getAttribute('aria-expanded') !== 'true'));
      return;
    }
    if (e.target.closest('a[data-r], .logo')) closeDrawer();
  });

  // ---------- router
  let before = null;
  const TITLE = 'Kamus Web Dev';
  function parse(hash) {
    const h = (hash || '').replace(/^#\/?/, '');
    if (h === 'playground') return { view: 'playground', r: 'playground' };
    if (h === 'progres') return { view: 'progres', r: 'progres' };
    if (h === 'belajar/alur') return { view: 'alur', r: 'belajar/alur' };
    if (h === 'belajar/jalur' || h === 'belajar') return { view: 'jalur', r: 'belajar/jalur' };
    if (h === 'kamus') return { view: 'kamus', r: 'kamus', cat: 'all' };
    const m = h.match(/^kamus\/([a-z0-9]+)$/);
    if (m && CATS.some(c => c.k === m[1])) return { view: 'kamus', r: h, cat: m[1] };
    return { view: 'beranda', r: 'beranda' };
  }
  function show(route, cat, opt = {}) {
    const hash = route === 'kamus' && cat && cat !== 'all' ? `#/kamus/${cat}` : `#/${route}`;
    apply(parse(hash), opt);
    try {
      if (location.hash !== hash) history.pushState(null, '', hash);
    } catch {
      /* file:// atau sandbox: abaikan */
    }
  }
  function apply(p, opt = {}) {
    current = p.view;
    curCat = p.cat || 'all';
    if (!opt.keepQuery) {
      before = null;
      window.KamusApp && window.KamusApp.clearQuery();
    }
    // Playground butuh lebar: ciutkan otomatis, kembalikan saat keluar
    mini = p.view === 'playground' ? true : pref === 'mini';
    applyMini();
    views.forEach(v => {
      v.hidden = v.dataset.view !== p.view;
    });
    if (p.view === 'kamus' && window.KamusApp) window.KamusApp.setCat(p.cat, opt.keepQuery);
    links.forEach(a => {
      const on = a.dataset.r === p.r;
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    // buka grup yang sedang aktif
    if (p.view === 'jalur' || p.view === 'alur') open('[data-g="belajar"] > .grp-h');
    if (p.view === 'kamus') {
      open('[data-g="kamus"] > .grp-h');
      const gi = GROUPS.findIndex(g => g.cats.includes(p.cat));
      if (gi >= 0) open(`.sub[data-s="${gi}"] > .sub-h`);
    }
    const v = views.find(x => x.dataset.view === p.view);
    const label = p.view === 'kamus' && p.cat !== 'all' ? catName(p.cat) : v.dataset.title;
    document.title = `${label} | ${TITLE}`;
    document.dispatchEvent(
      new CustomEvent('view-change', { detail: { view: p.view, cat: p.cat } })
    );
    if (!opt.keepScroll) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (!opt.noFocus) {
        const h = v.querySelector('h1, h2');
        if (h) {
          h.tabIndex = -1;
          h.focus({ preventScroll: true });
        }
      }
    }
  }
  function open(sel) {
    const b = side.querySelector(sel);
    if (b) b.setAttribute('aria-expanded', 'true');
  }
  window.addEventListener('hashchange', () => {
    const p = parse(location.hash);
    if (p.r === (links.find(a => a.getAttribute('aria-current'))?.dataset.r || '')) return;
    apply(p);
  });

  // ---------- progres di dasar sidebar
  let sideProgInit = false;
  function prog() {
    let n = 0;
    try {
      n = JSON.parse(localStorage.getItem('kamus:known') || '[]').length;
    } catch {
      /* abaikan */
    }
    const kn = $('#side-kn');
    if (kn) {
      if (!sideProgInit || typeof animateCount !== 'function') {
        kn.dataset.countVal = String(n);
        kn.textContent = String(n);
      } else {
        animateCount(kn, n);
      }
      sideProgInit = true;
    }
    const mt = $('#side-mt');
    if (mt) mt.style.width = (n / TERMS.length) * 100 + '%';
  }
  document.addEventListener('kamus-progress', prog);
  prog();

  // ---------- pencarian: arahkan ke daftar hasil
  document.addEventListener('kamus-query', e => {
    const q = e.detail.trim();
    if (q) {
      if (!before) before = location.hash || '#/beranda';
      const p = parse(location.hash);
      if (p.view !== 'kamus' || p.cat !== 'all')
        show('kamus', 'all', { keepQuery: true, noFocus: true });
    } else if (before) {
      const b = before;
      before = null;
      apply(parse(b), { keepScroll: true, noFocus: true });
      try {
        history.replaceState(null, '', b);
      } catch {
        /* abaikan */
      }
    }
  });

  // mulai
  applyMini();
  apply(parse(location.hash), { noFocus: true });
  return {
    show,
    route: () => current,
    cat: () => curCat,
    forget: () => {
      before = null;
    },
  };
})();
