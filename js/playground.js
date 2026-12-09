// Website Playground: component tree, inspector, toko demo (keranjang, sort, detail, drawer, modal, toast), practice.
// Bergantung pada: TERMS (resolveTerm), COMPONENTS, CATALOG, PRACTICE_QUESTIONS (js/data/*) dan window.KamusGo (js/kamus.js).
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const ls = {
    g(k) {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    s(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch (e) {}
    },
  };
  const pg = $('#playground');
  if (!pg || typeof KamusNav === 'undefined') return;
  const smooth = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';

  const data = COMPONENTS;
  let selected = null,
    codeTab = 'html',
    mode = 'explore',
    activeFilter = 'All',
    sortKey = 'featured';
  const inspector = $('#pg-inspector'),
    codeOut = $('#pg-code-content'),
    status = $('#pg-status');
  const modesInd =
    typeof bindTabIndicator === 'function'
      ? bindTabIndicator($('.pg-modes'), { label: 'Mode', full: true })
      : { sync() {} };
  const devicesInd =
    typeof bindTabIndicator === 'function'
      ? bindTabIndicator($('.pg-devices'), { ariaLabel: 'tampilan perangkat', align: 'right' })
      : { sync() {} };
  const codeInd =
    typeof bindTabIndicator === 'function'
      ? bindTabIndicator($('.pg-code-tabs'), { underline: true, label: 'Kode' })
      : { sync() {} };
  const store = $('#store'),
    layer = $('#pg-layer'),
    home = $('#store-home'),
    detail = $('#store-detail'),
    urlEl = $('#pg-url');
  const HOME_IDS = [
    'hero',
    'product-list',
    'category-filter',
    'dropdown',
    'product-card',
    'newsletter',
  ];

  // ---------- pindah halaman (router ada di js/nav.js)
  function setPage(play, o = {}) {
    closeAll();
    KamusNav.show(play ? 'playground' : 'kamus', 'all', {
      keepScroll: !!o.keepScroll,
      keepQuery: true,
      noFocus: true,
    });
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-open-playground]')) setPage(true);
  });
  document.addEventListener('view-change', e => {
    document.body.classList.toggle('playground-mode', e.detail.view === 'playground');
    if (e.detail.view !== 'playground') closeAll();
  });

  // ---------- Kamus integration
  const ALIAS = {
    'Responsive Design': 'Responsive web design',
    Navigation: 'Navigation links',
    'Product card': 'Card',
    'Form validation': 'Form & validasi',
    Privacy: 'Privacy policy',
    Dialog: 'Modal / Dialog',
    Snackbar: 'Toast / Snackbar',
    Feedback: 'Feedback states',
    Accessibility: 'Accessibility (a11y)',
    Filtering: 'Filtering & sorting',
    Sorting: 'Filtering & sorting',
  };
  function resolveTerm(x) {
    const n = (ALIAS[x] || x).toLowerCase();
    return (
      TERMS.find(t => t.t.toLowerCase() === n) ||
      TERMS.find(t =>
        t.t
          .toLowerCase()
          .split(/[\s\/&()]+/)
          .includes(n)
      ) ||
      TERMS.find(t => t.t.toLowerCase().includes(n)) ||
      null
    );
  }
  window.__resolveTerm = resolveTerm;
  function openInKamus(name) {
    setPage(false, { keepScroll: true });
    setTimeout(() => window.KamusGo && window.KamusGo(name), 30);
  }
  document.addEventListener('pg-open', e => {
    setPage(true);
    setMode('inspect');
    select(e.detail, { scroll: true });
    setTimeout(() => {
      const c = $('#pg-browser');
      c && c.scrollIntoView({ behavior: smooth, block: 'center' });
    }, 50);
  });

  // ---------- inspector + code
  function highlight(id) {
    $$('.store [data-component]').forEach(el =>
      el.classList.toggle('pg-hit', el.dataset.component === id)
    );
    $$('#pg-tree [data-component]').forEach(el =>
      el.setAttribute('aria-pressed', String(el.dataset.component === id))
    );
  }
  const DEMO = {
    cart: 'Buka Bag',
    modal: 'Tampilkan modal',
    toast: 'Tampilkan toast',
    drawer: 'Buka drawer',
    dropdown: 'Buka dropdown',
    'product-detail': 'Buka detail produk',
  };
  function renderInspector() {
    const d = data[selected];
    if (!d) return;
    highlight(selected);
    const rel = d.related.map(x => {
      const t = resolveTerm(x);
      return t
        ? html`<button type="button" data-related="${t.t}" title="Buka “${t.t}” di Kamus">
            ${x}
          </button>`
        : html`<button type="button" disabled title="Belum ada di Kamus">${x}</button>`;
    });
    const demo = DEMO[selected];
    inspector.innerHTML = html`<div class="pg-label">${d.type}</div>
      <h3>${d.name}</h3>
      <p>${d.desc}</p>
      <div class="pg-info-block">
        <strong>Fungsi utama</strong>
        <ul>
          ${d.func.map(x => html`<li>${x}</li>`)}
        </ul>
      </div>
      <div class="pg-info-block">
        <strong>Cara kerja</strong>
        <p>${d.how}</p>
      </div>
      <div class="pg-info-block">
        <strong>Teknologi terkait</strong>
        <p>${d.tech}</p>
      </div>
      <div class="pg-info-block">
        <strong>Contoh penggunaan</strong>
        <p>${d.use}</p>
      </div>
      ${
        demo
          ? html`<button type="button" class="pg-demo" data-demo="${selected}">▶ ${demo}</button>`
          : ''
      }
      <div class="pg-info-block">
        <strong>Istilah terkait (buka di Kamus)</strong>
        <div class="pg-related">${rel}</div>
      </div>`;
    renderCode();
    status.textContent = `Komponen aktif: ${d.name}`;
  }
  function renderCode() {
    if (!data[selected]) {
      codeOut.textContent = '';
      return;
    }
    codeOut.textContent = data[selected][codeTab];
    $$('[data-code]').forEach(b =>
      b.setAttribute('aria-pressed', String(b.dataset.code === codeTab))
    );
    codeInd.sync();
  }
  function clearSelection() {
    selected = null;
    highlight(null);
    codeOut.textContent = '';
    inspector.innerHTML =
      '<div class="pg-label">Practice</div><h3>Pilih komponen</h3><p>Klik bagian pada website atau Component Tree untuk menjawab tantangan.</p>';
  }
  function scrollStore(el, offset = 54) {
    if (!el) return;
    const top =
      el.getBoundingClientRect().top - store.getBoundingClientRect().top + store.scrollTop - offset;
    store.scrollTo({ top: Math.max(0, top), behavior: smooth });
  }
  function select(id, o = {}) {
    if (!data[id]) return;
    if (id === 'product-detail' && detail.hidden) showDetail(current || 'Everyday Pack');
    else if (HOME_IDS.includes(id) && !detail.hidden) showHome();
    selected = id;
    renderInspector();
    if (o.scroll) {
      const el = $$(`#store [data-component="${id}"]`).find(x => x.offsetParent !== null);
      if (el) scrollStore(el);
    }
    if (o.demo && mode !== 'practice') runDemo(id);
  }
  function runDemo(id) {
    if (id === 'modal' || id === 'cart') openModal();
    else if (id === 'toast') showToast('Contoh: item berhasil ditambahkan ke bag');
    else if (id === 'drawer') openDrawer();
    else if (id === 'dropdown') toggleSort(true);
    else if (id === 'product-detail') showDetail(current || 'Everyday Pack');
  }
  $('#pg-tree').addEventListener('click', e => {
    const b = e.target.closest('[data-component]');
    if (b) select(b.dataset.component, { demo: true, scroll: true });
  });
  $$('[data-code]').forEach(b =>
    b.addEventListener('click', () => {
      codeTab = b.dataset.code;
      renderCode();
    })
  );
  inspector.addEventListener('click', e => {
    const r = e.target.closest('[data-related]');
    if (r) {
      openInKamus(r.dataset.related);
      return;
    }
    const d = e.target.closest('[data-demo]');
    if (d) runDemo(d.dataset.demo);
  });

  // ---------- catalogue, cart, routing
  const BASE = 'https://nova-store.demo';
  const cart = new Map();
  let current = null,
    dq = 1;
  const rp = n => 'Rp ' + n.toLocaleString('id-ID');
  const qty = () => {
    let n = 0;
    cart.forEach(v => (n += v));
    return n;
  };
  const syncCart = () => {
    $('#cart-count').textContent = qty();
  };
  function addToCart(n, k = 1) {
    cart.set(n, (cart.get(n) || 0) + k);
    syncCart();
  }
  function setUrl(path) {
    urlEl.textContent = BASE + path;
  }
  function showHome() {
    detail.hidden = true;
    home.hidden = false;
    setUrl('');
  }
  function showDetail(name) {
    const p = CATALOG[name];
    if (!p) return;
    current = name;
    dq = 1;
    detail.innerHTML = html`<nav class="sd-crumb" aria-label="Breadcrumb">
        <button type="button" data-home>Home</button><span>›</span
        ><button type="button" data-products>Products</button><span>›</span
        ><span aria-current="page">${name}</span>
      </nav>
      <div class="sd-grid">
        <div class="sd-art"><b>${p.icon}</b></div>
        <div>
          <h3>${name}</h3>
          <p class="sd-price">${rp(p.price)}</p>
          <p>${p.desc}</p>
          <ul>
            ${p.spec.map(x => html`<li>${x}</li>`)}
          </ul>
          <div class="sd-qty">
            <button type="button" data-dq="-1" aria-label="Kurangi jumlah">−</button
            ><b id="sd-q" aria-live="polite">1</b
            ><button type="button" data-dq="1" aria-label="Tambah jumlah">+</button>
          </div>
          <button type="button" class="store-primary" data-detail-add>Add to bag</button>
        </div>
      </div>`;
    home.hidden = true;
    detail.hidden = false;
    setUrl('/products/' + p.slug);
    store.scrollTo({ top: 0 });
    selected = 'product-detail';
    renderInspector();
    status.textContent = `Rute berubah ke /products/${p.slug}. Pada SPA, halaman tidak dimuat ulang.`;
  }
  function setFilter(name) {
    activeFilter = name;
    $$('[data-filter]').forEach(b => b.classList.toggle('active', b.dataset.filter === name));
    $$('[data-product-category]').forEach(
      c => (c.hidden = name !== 'All' && c.dataset.productCategory !== name)
    );
  }

  // ---------- sort dropdown
  const sortBtn = $('#sort-btn'),
    sortMenu = $('#sort-menu');
  const SORTS = { featured: 'Featured', asc: 'Price: low to high', desc: 'Price: high to low' };
  function toggleSort(open) {
    sortMenu.hidden = !open;
    sortBtn.setAttribute('aria-expanded', String(open));
  }
  const flipAnims = new WeakMap();
  function applySort(k, animate = true) {
    sortKey = k;
    const wrap = $('.store-products');
    const cards = [...wrap.children];
    const canAnim =
      animate &&
      typeof prefersReducedMotion === 'function' &&
      !prefersReducedMotion() &&
      wrap.offsetParent !== null;
    const first = canAnim ? new Map(cards.map(c => [c, c.getBoundingClientRect()])) : null;
    cards
      .sort((a, b) =>
        k === 'asc'
          ? a.dataset.price - b.dataset.price
          : k === 'desc'
            ? b.dataset.price - a.dataset.price
            : a.dataset.i - b.dataset.i
      )
      .forEach(c => wrap.appendChild(c));
    if (first) {
      cards.forEach(c => {
        if (c.hidden || typeof c.animate !== 'function') return;
        const prev = first.get(c);
        const next = c.getBoundingClientRect();
        const dx = prev.left - next.left;
        const dy = prev.top - next.top;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
        const old = flipAnims.get(c);
        if (old) old.cancel();
        flipAnims.set(
          c,
          c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], {
            duration: 320,
            easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
          })
        );
      });
    }
    sortBtn.textContent = `Sort: ${SORTS[k]} ▾`;
    $$('[data-sort]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.sort === k)));
    status.textContent = `Urutan: ${SORTS[k]}. Data tidak berubah, hanya urutan tampilan.`;
  }

  // ---------- store click handling
  function goNav(k) {
    showHome();
    if (k === 'Home') store.scrollTo({ top: 0, behavior: smooth });
    if (k === 'Products') scrollStore($('[data-component="product-list"]', store));
    if (k === 'About') scrollStore($('[data-component="footer"]', store), 0);
  }
  store.addEventListener('click', e => {
    const t = e.target,
      comp = t.closest('[data-component]');
    if (t.closest('#hero-cta')) {
      select('product-list');
      scrollStore($('[data-component="product-list"]', store));
      return;
    }
    if (t.closest('#store-cart')) {
      select('cart');
      openModal();
      return;
    }
    if (t.closest('#store-menu')) {
      select('drawer');
      openDrawer();
      return;
    }
    if (t.closest('#sort-btn')) {
      select('dropdown');
      toggleSort(sortMenu.hidden);
      return;
    }
    const so = t.closest('[data-sort]');
    if (so) {
      applySort(so.dataset.sort);
      toggleSort(false);
      select('dropdown');
      return;
    }
    const add = t.closest('[data-add]');
    if (add) {
      const n = add.dataset.add;
      addToCart(n);
      select('product-card');
      status.textContent = `${n} ditambahkan ke bag. Jumlah item: ${qty()}.`;
      showToast(`${n} added to bag`);
      return;
    }
    const op = t.closest('[data-open]');
    if (op) {
      showDetail(op.dataset.open);
      return;
    }
    if (t.closest('[data-home]')) {
      goNav('Home');
      select('navbar');
      return;
    }
    if (t.closest('[data-products]')) {
      goNav('Products');
      select('product-list');
      return;
    }
    const dqb = t.closest('[data-dq]');
    if (dqb) {
      dq = Math.max(1, dq + Number(dqb.dataset.dq));
      $('#sd-q').textContent = dq;
      return;
    }
    if (t.closest('[data-detail-add]')) {
      addToCart(current, dq);
      showToast(`${dq} × ${current} added to bag`);
      dq = 1;
      $('#sd-q').textContent = 1;
      return;
    }
    const f = t.closest('[data-filter]');
    if (f) {
      setFilter(f.dataset.filter);
      select('category-filter');
      status.textContent = `Filter aktif: ${activeFilter}`;
      return;
    }
    if (t.closest('[data-viewall]')) {
      setFilter('All');
      select('product-list');
      showToast('Menampilkan semua produk');
      return;
    }
    const nav = t.closest('[data-store-nav]');
    if (nav) {
      const k = nav.dataset.storeNav;
      goNav(k);
      select('navigation');
      status.textContent = `Menu ${k} dipilih. Pada website nyata, ini akan mengarahkan ke route atau section terkait.`;
      return;
    }
    if (comp && !t.closest('input')) select(comp.dataset.component);
  });
  document.addEventListener('click', e => {
    if (!sortMenu.hidden && !e.target.closest('.store-sort')) toggleSort(false);
  });
  // keyboard access for non-button components
  $$('#store [data-component],#store [data-open]').forEach(el => {
    if (/^(BUTTON|A|INPUT)$/.test(el.tagName)) return;
    el.tabIndex = 0;
    const d = data[el.dataset.component];
    if (d) el.setAttribute('aria-label', d.name);
    if (el.dataset.open) {
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', 'Lihat detail ' + el.dataset.open);
    }
    el.addEventListener('keydown', e => {
      if (e.target === el && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        el.dataset.open ? showDetail(el.dataset.open) : select(el.dataset.component);
      }
    });
  });
  $('#newsletter-form').addEventListener('submit', e => {
    e.preventDefault();
    const input = e.currentTarget.querySelector('input');
    select('newsletter');
    showToast(`Simulasi: ${input.value} berhasil didaftarkan.`);
    e.currentTarget.reset();
  });

  // ---------- device
  function setDevice(m) {
    $('#pg-browser').classList.toggle('mobile', m);
    $('#device-desktop').setAttribute('aria-pressed', String(!m));
    $('#device-mobile').setAttribute('aria-pressed', String(m));
    devicesInd.sync();
    closeAll();
    status.textContent = m
      ? 'Tampilan mobile (390px): menu berubah menjadi hamburger yang membuka drawer.'
      : 'Tampilan desktop.';
  }
  $('#device-desktop').addEventListener('click', () => setDevice(false));
  $('#device-mobile').addEventListener('click', () => setDevice(true));

  // ---------- toast (inside preview, interruptible + optional undo)
  let toastUndo = null;
  function hideToast() {
    const t = $('#pg-toast', layer);
    if (!t) return;
    t.classList.remove('show');
    toastUndo = null;
    clearTimeout(showToast.timer);
  }
  function showToast(message, opt = {}) {
    let t = $('#pg-toast', layer);
    if (!t) {
      t = document.createElement('div');
      t.id = 'pg-toast';
      t.className = 'pg-toast';
      t.setAttribute('role', 'status');
      t.setAttribute('aria-live', 'polite');
      t.innerHTML = html`<span class="pg-toast-msg"></span
        ><button type="button" class="pg-toast-undo" hidden>Urungkan</button>`;
      layer.appendChild(t);
      t.querySelector('.pg-toast-undo').addEventListener('click', () => {
        const fn = toastUndo;
        hideToast();
        if (fn) fn();
      });
    }
    t.querySelector('.pg-toast-msg').textContent = message;
    const uBtn = t.querySelector('.pg-toast-undo');
    toastUndo = typeof opt.onUndo === 'function' ? opt.onUndo : null;
    uBtn.hidden = !toastUndo;
    t.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(hideToast, toastUndo ? 5500 : 2300);
  }

  // ---------- modal (cart, inside preview)
  let back = null,
    lastFocus = null,
    drawer = null,
    drawerFocus = null;
  function renderModal() {
    const body = $('#pg-modal-body', back);
    if (!cart.size) {
      body.innerHTML = '<p>Bag masih kosong. Tambahkan produk lewat tombol “Add to bag”.</p>';
      $('#pg-modal-clear', back).hidden = true;
      return;
    }
    let total = 0;
    const rows = [...cart].map(([n, q]) => {
      total += CATALOG[n].price * q;
      return html`<li>
        <span>${n}<br /><small>${rp(CATALOG[n].price)}</small></span
        ><span class="q"
          ><button type="button" data-dec="${n}" aria-label="Kurangi ${n}">−</button><b>${q}</b
          ><button type="button" data-inc="${n}" aria-label="Tambah ${n}">+</button></span
        >
      </li>`;
    });
    body.innerHTML = html`<ul>
        ${rows}
      </ul>
      <div class="sum"><span>Subtotal</span><span>${rp(total)}</span></div>
      <p>Ini demo front-end: tidak ada pembayaran atau pesanan yang dibuat.</p>`;
    $('#pg-modal-clear', back).hidden = false;
  }
  function openModal() {
    closeDrawer(true);
    toggleSort(false);
    if (!back) {
      back = document.createElement('div');
      back.id = 'pg-cart-modal';
      back.className = 'pg-modal-backdrop';
      back.hidden = true;
      back.innerHTML =
        '<div class="pg-modal" role="dialog" aria-modal="true" aria-labelledby="pg-modal-title" tabindex="-1"><h3 id="pg-modal-title">Your shopping bag</h3><div id="pg-modal-body"></div><div class="acts"><button type="button" id="pg-modal-close">Continue shopping</button><button type="button" class="ghost" id="pg-modal-clear">Kosongkan</button></div></div>';
      layer.appendChild(back);
      back.addEventListener('click', e => {
        if (e.target === back) {
          closeModal();
          return;
        }
        const inc = e.target.closest('[data-inc]'),
          dec = e.target.closest('[data-dec]');
        if (inc) cart.set(inc.dataset.inc, cart.get(inc.dataset.inc) + 1);
        if (dec) {
          const n = dec.dataset.dec,
            q = cart.get(n) - 1;
          q <= 0 ? cart.delete(n) : cart.set(n, q);
        }
        if (inc || dec) {
          syncCart();
          renderModal();
        }
      });
      $('#pg-modal-close', back).addEventListener('click', closeModal);
      $('#pg-modal-clear', back).addEventListener('click', () => {
        if (!cart.size) return;
        const backup = new Map(cart);
        cart.clear();
        syncCart();
        renderModal();
        closeModal(true);
        showToast('Bag dikosongkan', {
          onUndo() {
            backup.forEach((q, n) => cart.set(n, q));
            syncCart();
            if (back && !back.hidden) renderModal();
            status.textContent = `Isi bag dikembalikan (${qty()} item).`;
          },
        });
      });
    }
    lastFocus = document.activeElement;
    renderModal();
    back.hidden = false;
    $('#pg-modal-close', back).focus();
    status.textContent =
      'Modal terbuka di dalam preview. Tekan Escape atau Continue shopping untuk menutup.';
  }
  function closeModal(quiet) {
    if (!back || back.hidden) return;
    back.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    if (!quiet) status.textContent = 'Modal ditutup.';
  }

  // ---------- drawer (inside preview)
  function openDrawer() {
    closeModal(true);
    toggleSort(false);
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 'pg-drawer';
      drawer.className = 'pg-scrim';
      drawer.hidden = true;
      drawer.innerHTML =
        '<aside class="pg-drawer" role="dialog" aria-modal="true" aria-label="Menu navigasi"><div class="dr-head"><b>NOVA<span>.</span></b><button type="button" data-drclose aria-label="Tutup menu">✕</button></div><button type="button" data-dnav="Home">Home</button><button type="button" data-dnav="Products">Products</button><button type="button" data-dnav="About">About</button></aside>';
      layer.appendChild(drawer);
      drawer.addEventListener('click', e => {
        if (e.target === drawer || e.target.closest('[data-drclose]')) {
          closeDrawer();
          return;
        }
        const n = e.target.closest('[data-dnav]');
        if (n) {
          closeDrawer(true);
          goNav(n.dataset.dnav);
          select('navigation');
          status.textContent = `Menu ${n.dataset.dnav} dipilih dari drawer.`;
        }
      });
    }
    drawerFocus = document.activeElement;
    drawer.hidden = false;
    $('[data-drclose]', drawer).focus();
    status.textContent = 'Drawer terbuka di dalam preview. Tekan Escape untuk menutup.';
  }
  function closeDrawer(quiet) {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    if (drawerFocus && drawerFocus.focus) drawerFocus.focus();
    if (quiet !== true) status.textContent = 'Drawer ditutup.';
  }
  function closeAll() {
    closeModal(true);
    closeDrawer(true);
    toggleSort(false);
  }

  document.addEventListener('keydown', e => {
    const open = [back, drawer].find(x => x && !x.hidden);
    if (e.key === 'Escape') {
      if (open) {
        e.preventDefault();
        open === back ? closeModal() : closeDrawer();
        return;
      }
      if (!sortMenu.hidden) {
        e.preventDefault();
        toggleSort(false);
        sortBtn.focus();
      }
      return;
    }
    if (e.key === 'Tab' && open) {
      const f = $$('button:not([hidden]):not([disabled])', open);
      if (!f.length) return;
      const a = f[0],
        z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    }
  });

  // ---------- modes
  function setMode(next, instant) {
    mode = next;
    ['explore', 'inspect', 'practice'].forEach(m =>
      $('#mode-' + m).setAttribute('aria-pressed', String(m === mode))
    );
    modesInd.sync(instant);
    $('#pg-practice').hidden = mode !== 'practice';
    $('#pg-code').hidden = mode === 'explore';
    if (mode !== 'explore') requestAnimationFrame(() => codeInd.sync(true));
    if (mode === 'practice') {
      startPractice();
    } else if (!selected) select('navbar');
    if (mode === 'inspect')
      status.textContent =
        'Inspect mode: pilih komponen untuk melihat kode HTML, CSS, JavaScript, dan React.';
    if (mode === 'explore')
      status.textContent =
        'Explore mode: klik bagian website untuk memahami fungsinya. Pindah ke Inspect untuk melihat kode.';
  }
  $('#mode-explore').addEventListener('click', () => setMode('explore'));
  $('#mode-inspect').addEventListener('click', () => setMode('inspect'));
  $('#mode-practice').addEventListener('click', () => setMode('practice'));

  // ---------- practice quiz
  let qi = 0,
    score = 0,
    wrong = 0,
    solved = false,
    finished = false;
  const fb = $('#practice-feedback'),
    btnCheck = $('#practice-check'),
    btnNext = $('#practice-next'),
    btnHint = $('#practice-hint');
  function startPractice() {
    qi = 0;
    score = 0;
    finished = false;
    showQ();
  }
  function showQ() {
    solved = false;
    wrong = 0;
    clearSelection();
    if (qi >= PRACTICE_QUESTIONS.length) {
      finished = true;
      const best = Math.max(score, parseInt(ls.g('kamus:pgbest') || '0', 10) || 0);
      ls.s('kamus:pgbest', String(best));
      $('#practice-step').textContent = 'Selesai';
      $('#practice-title').textContent = `Skor ${score} / ${PRACTICE_QUESTIONS.length}`;
      $('#practice-question').textContent =
        `Jawaban benar pada percobaan pertama: ${score} dari ${PRACTICE_QUESTIONS.length}. Skor terbaik di browser ini: ${best}.`;
      fb.textContent = '';
      fb.className = 'pq-feedback';
      btnCheck.hidden = true;
      btnHint.hidden = true;
      btnNext.hidden = false;
      btnNext.textContent = 'Ulangi ↺';
      return;
    }
    $('#practice-step').textContent = `Challenge ${qi + 1} / ${PRACTICE_QUESTIONS.length}`;
    $('#practice-title').textContent = 'Quick challenge';
    $('#practice-question').textContent = PRACTICE_QUESTIONS[qi].q;
    fb.textContent = '';
    fb.className = 'pq-feedback';
    btnCheck.hidden = false;
    btnCheck.disabled = false;
    btnCheck.textContent = 'Periksa jawaban';
    btnHint.hidden = false;
    btnNext.hidden = true;
    btnNext.textContent = 'Berikutnya →';
    status.textContent = 'Practice mode: pilih komponen yang tepat lalu klik Periksa jawaban.';
  }
  btnHint.addEventListener('click', () => {
    fb.className = 'pq-feedback';
    fb.textContent = 'Petunjuk: ' + PRACTICE_QUESTIONS[qi].h;
  });
  btnCheck.addEventListener('click', () => {
    if (solved || finished) return;
    if (!selected) {
      fb.className = 'pq-feedback bad';
      fb.textContent = 'Pilih dulu sebuah komponen di website atau Component Tree.';
      return;
    }
    if (selected === PRACTICE_QUESTIONS[qi].a) {
      solved = true;
      if (wrong === 0) score++;
      fb.className = 'pq-feedback ok';
      fb.textContent = 'Benar! ' + PRACTICE_QUESTIONS[qi].e;
      btnCheck.textContent = 'Selesai ✓';
      btnCheck.disabled = true;
      btnNext.hidden = false;
      btnNext.textContent = qi === PRACTICE_QUESTIONS.length - 1 ? 'Lihat skor →' : 'Berikutnya →';
      btnNext.focus();
    } else {
      wrong++;
      fb.className = 'pq-feedback bad';
      fb.textContent = `Belum tepat: yang kamu pilih adalah “${data[selected].name}”. Coba lagi atau klik Petunjuk.`;
    }
  });
  btnNext.addEventListener('click', () => {
    if (finished) {
      startPractice();
      return;
    }
    qi++;
    showQ();
  });

  // ---------- init
  applySort('featured', false);
  setMode('explore', true);
  devicesInd.sync(true);
})();
