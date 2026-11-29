// Halaman Kamus: render kartu istilah, pencarian, filter, progres, tema, lompat ke istilah.
// Bergantung pada: TERMS, CATS, PG_MAP (js/data/*).
(function () {
  const $ = (s, r = document) => r.querySelector(s);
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
  const esc = s =>
    s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let known = new Set();
  try {
    known = new Set(JSON.parse(ls.g('kamus:known') || '[]'));
  } catch (e) {}
  let cat = 'all',
    onlyNew = false,
    query = '';
  const norm = s => s.toLowerCase();
  // filters
  const fEl = $('#filters');
  function chips() {
    const mk = (k, n, count) =>
      `<button type="button" class="chip" data-k="${k}" aria-pressed="${cat === k}" ${k !== 'all' ? `style="--c:var(--c-${k})"` : ''}>${k !== 'all' ? '<span class="d"></span>' : ''}${n} <small>${count}</small></button>`;
    fEl.innerHTML =
      mk('all', 'Semua', TERMS.length) +
      CATS.map(c => mk(c.k, c.n, TERMS.filter(t => t.c === c.k).length)).join('') +
      `<label class="sw"><input type="checkbox" id="only" ${onlyNew ? 'checked' : ''}> Sembunyikan yang sudah paham</label>`;
  }
  function hl(text, q) {
    const e = esc(text);
    if (!q) return e;
    const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
    return e.replace(re, '<mark>$1</mark>');
  }
  function render() {
    const q = norm(query.trim());
    let shown = 0,
      html = '';
    CATS.forEach(c => {
      if (cat !== 'all' && cat !== c.k) return;
      const items = TERMS.map((t, i) => ({ t, i })).filter(
        ({ t }) =>
          t.c === c.k &&
          (!onlyNew || !known.has(t.t)) &&
          (!q || norm(t.t + ' ' + t.d + ' ' + (t.a || '') + ' ' + (t.p || '')).includes(q))
      );
      if (!items.length) return;
      shown += items.length;
      const kc = items.filter(({ t }) => known.has(t.t)).length;
      html +=
        `<section class="cat" id="cat-${c.k}" style="--c:var(--c-${c.k})"><div class="cat-h"><h2>${c.n}</h2><span>${c.s}</span><small>${kc}/${items.length}</small></div><div class="grid">` +
        items
          .map(
            ({ t, i }) =>
              `<article class="card${known.has(t.t) ? ' known' : ''}" data-i="${i}" id="t-${i}"><h3>${hl(t.t, q)}</h3><button type="button" class="know" aria-pressed="${known.has(t.t)}" aria-label="Tandai ${esc(t.t)} sudah dipahami" title="Sudah paham">✓</button><p>${hl(t.d, q)}</p>${t.a ? `<p class="ana"><b>Analogi:</b> ${hl(t.a, q)}</p>` : ''}${t.p ? `<p class="tip"><b>Tips prompt</b>${hl(t.p, q)}</p>` : ''}${PG_MAP[t.t] ? `<button type="button" class="pg-link" data-pg="${PG_MAP[t.t]}">▶ Coba di Playground</button>` : ''}</article>`
          )
          .join('') +
        `</div></section>`;
    });
    $('#list').innerHTML = html;
    $('#empty').hidden = shown > 0;
    $('#result-count').textContent = `${shown} istilah ditampilkan`;
    $('#kn').textContent = known.size;
    $('#tot').textContent = TERMS.length;
    $('#mt').style.width = (known.size / TERMS.length) * 100 + '%';
  }
  fEl.addEventListener('click', e => {
    const b = e.target.closest('.chip');
    if (b) {
      cat = b.dataset.k;
      chips();
      render();
    }
  });
  fEl.addEventListener('change', e => {
    if (e.target.id === 'only') {
      onlyNew = e.target.checked;
      render();
    }
  });
  $('#list').addEventListener('click', e => {
    const b = e.target.closest('.know');
    if (!b) return;
    const t = TERMS[b.closest('.card').dataset.i].t;
    known.has(t) ? known.delete(t) : known.add(t);
    ls.s('kamus:known', JSON.stringify([...known]));
    if (onlyNew) render();
    else {
      const card = b.closest('.card');
      card.classList.toggle('known', known.has(t));
      b.setAttribute('aria-pressed', known.has(t));
      $('#kn').textContent = known.size;
      $('#mt').style.width = (known.size / TERMS.length) * 100 + '%';
    }
  });
  let tm;
  $('#q').addEventListener('input', e => {
    clearTimeout(tm);
    tm = setTimeout(() => {
      query = e.target.value;
      render();
    }, 120);
  });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      $('#q').focus();
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][data-go]')) {
      e.preventDefault();
      go(e.target.dataset.go);
    }
  });
  // jump to term
  function go(name) {
    query = '';
    $('#q').value = '';
    cat = 'all';
    onlyNew = false;
    chips();
    render();
    const n = norm(name);
    const wb = new RegExp('\\b' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b');
    let i = TERMS.findIndex(t => norm(t.t) === n);
    if (i < 0) i = TERMS.findIndex(t => wb.test(norm(t.t)));
    if (i < 0) i = TERMS.findIndex(t => norm(t.t).startsWith(n));
    if (i < 0) i = TERMS.findIndex(t => norm(t.t).includes(n));
    const el = i >= 0 && $('#t-' + i);
    if (!el) return;
    el.scrollIntoView({ block: 'center' });
    el.classList.remove('flash');
    void el.offsetWidth;
    el.classList.add('flash');
  }
  document.addEventListener(
    'click',
    e => {
      const g = e.target.closest('[data-go]');
      if (g) {
        e.preventDefault();
        e.stopPropagation();
        go(g.dataset.go);
      }
    },
    true
  );
  $('#list').addEventListener('click', e => {
    const b = e.target.closest('.pg-link');
    if (b) document.dispatchEvent(new CustomEvent('pg-open', { detail: b.dataset.pg }));
  });
  window.KamusGo = go;
  // theme
  const root = document.documentElement,
    tb = $('#theme');
  try {
    const s = ls.g('kamus:theme');
    if (s) root.dataset.theme = s;
  } catch (e) {}
  tb.addEventListener('click', () => {
    const dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme:dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    ls.s('kamus:theme', root.dataset.theme);
  });
  chips();
  render();
  $('#reset-progress').addEventListener('click', () => {
    if (!known.size) return;
    if (confirm('Hapus semua tanda istilah yang sudah dipahami?')) {
      known.clear();
      ls.s('kamus:known', '[]');
      render();
    }
  });
})();
