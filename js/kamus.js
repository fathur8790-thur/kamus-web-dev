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
    // kategori dipilih lewat sidebar; di sini hanya filter tambahan
    fEl.innerHTML = html`<label class="sw"
      ><input type="checkbox" id="only" ${onlyNew ? 'checked' : ''} /> Sembunyikan yang sudah
      paham</label
    >`;
  }
  // Sorot kata yang dicari. Memecah teks asli lalu meng-escape tiap bagian,
  // supaya pencarian seperti "amp" tidak merusak entitas HTML.
  function hl(text, q) {
    if (!q) return text;
    const parts = text.split(new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i'));
    return parts.map((p, k) => (k % 2 ? html`<mark>${p}</mark>` : p));
  }
  function render() {
    const q = norm(query.trim());
    let shown = 0;
    const sections = [];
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
      const relCount = i => (typeof KamusRel !== 'undefined' ? KamusRel.of(i).length : 0);
      const singleCat = cat !== 'all' && !q;
      sections.push(
        html`<section
          class="cat${singleCat ? ' single-cat' : ''}"
          id="cat-${c.k}"
          style="--c:var(--c-${c.k})"
        >
          <div class="cat-h">
            <h2>${c.n}</h2>
            <span>${c.s}</span><small>${kc}/${items.length}</small
            ><button
              type="button"
              class="cat-quiz"
              data-quiz="${c.k}"
              aria-label="Kuis kategori ${c.n}"
            >
              Kuis
            </button>
          </div>
          <div class="grid">
            ${items.map(({ t, i }) => {
              const hasEx = typeof EXAMPLES !== 'undefined' && EXAMPLES[t.t];
              const rc = relCount(i);
              const hasPg = Boolean(PG_MAP[t.t]);
              const hasFoot = Boolean(hasEx || rc >= 2 || hasPg);
              return html`<article
                class="card${known.has(t.t) ? ' known' : ''}"
                data-i="${i}"
                id="t-${i}"
              >
                <h3>${hl(t.t, q)}</h3>
                <button
                  type="button"
                  class="know"
                  aria-pressed="${known.has(t.t)}"
                  aria-label="Tandai ${t.t} sudah dipahami"
                  title="Sudah paham"
                >
                  <span class="know-ck" aria-hidden="true">✓</span>
                </button>
                <p>${hl(t.d, q)}</p>
                ${t.a ? html`<p class="ana"><b>Analogi:</b> ${hl(t.a, q)}</p>` : ''}${
                  t.p ? html`<p class="tip"><b>Tips prompt</b>${hl(t.p, q)}</p>` : ''
                }${
                  hasFoot
                    ? html`<div class="card-foot">
                      ${
                        hasEx
                          ? html`<button
                            type="button"
                            class="card-act"
                            data-open-ex="${i}"
                            aria-haspopup="dialog"
                          >
                            <span>${EXAMPLES[t.t].run ? 'Contoh kode + demo' : 'Contoh kode'}</span
                            ><span class="card-act-ic" aria-hidden="true">↗</span>
                          </button>`
                          : ''
                      }${
                        rc >= 2
                          ? html`<button
                            type="button"
                            class="card-act"
                            data-open-rel="${i}"
                            aria-haspopup="dialog"
                          >
                            <span>Peta hubungan (${rc})</span
                            ><span class="card-act-ic" aria-hidden="true">↗</span>
                          </button>`
                          : ''
                      }${
                        hasPg
                          ? html`<button type="button" class="pg-link" data-pg="${PG_MAP[t.t]}">
                            ▶ Coba di Playground
                          </button>`
                          : ''
                      }
                    </div>`
                    : ''
                }
              </article>`;
            })}
          </div>
        </section>`
      );
    });
    $('#list').innerHTML = html`${sections}`;
    $('#empty').hidden = shown > 0;
    const titleEl = $('#kamus-title');
    if (titleEl) {
      const cObj = CATS.find(c => c.k === cat);
      titleEl.textContent = q ? `Hasil untuk “${query.trim()}”` : cObj ? cObj.n : 'Semua istilah';
    }
    $('#result-count').textContent = `${shown} istilah ditampilkan`;
    syncCount();
  }
  let countInit = false;
  function syncCount() {
    const kn = $('#kn');
    if (!countInit || typeof animateCount !== 'function') {
      kn.dataset.countVal = String(known.size);
      kn.textContent = String(known.size);
      countInit = true;
    } else {
      animateCount(kn, known.size);
    }
    $('#tot').textContent = TERMS.length;
    $('#mt').style.width = (known.size / TERMS.length) * 100 + '%';
    const pct = $('#kn-pct');
    if (pct) pct.textContent = Math.round((known.size / TERMS.length) * 100) + '%';
  }

  // #13 Animated undo toast (interruptible)
  let undoEl = null;
  let undoAction = null;
  let undoTimer = null;
  function hideUndoToast() {
    if (!undoEl) return;
    undoEl.classList.remove('show');
    undoAction = null;
    clearTimeout(undoTimer);
  }
  function showUndoToast(msg, onUndo) {
    if (!undoEl) {
      undoEl = document.createElement('div');
      undoEl.className = 'undo-toast';
      undoEl.setAttribute('role', 'status');
      undoEl.setAttribute('aria-live', 'polite');
      undoEl.innerHTML = html`<span class="undo-msg"></span
        ><button type="button" class="undo-btn">Urungkan</button>`;
      document.body.appendChild(undoEl);
      undoEl.querySelector('.undo-btn').addEventListener('click', () => {
        const fn = undoAction;
        hideUndoToast();
        if (fn) fn();
      });
    }
    undoEl.querySelector('.undo-msg').textContent = msg;
    undoAction = onUndo;
    undoEl.classList.add('show');
    clearTimeout(undoTimer);
    undoTimer = setTimeout(hideUndoToast, 6000);
  }
  fEl.addEventListener('change', e => {
    if (e.target.id === 'only') {
      onlyNew = e.target.checked;
      render();
    }
  });
  $('#list').addEventListener('click', e => {
    const b = e.target.closest('.know');
    if (!b) return;
    const card = b.closest('.card');
    const idx = Number(card.dataset.i);
    const t = TERMS[idx].t;
    const added = !known.has(t);
    added ? known.add(t) : known.delete(t);
    ls.s('kamus:known', JSON.stringify([...known]));
    document.dispatchEvent(new Event('kamus-progress'));
    if (onlyNew && added) {
      card.classList.add('known');
      b.setAttribute('aria-pressed', 'true');
      b.disabled = true;
      syncCount();
      const finish = () => {
        if (onlyNew) render();
      };
      if (typeof prefersReducedMotion === 'function' && !prefersReducedMotion() && card.animate) {
        card.animate(
          [
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: 'translateX(18px) scale(0.97)' },
          ],
          { duration: 220, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' }
        ).onfinish = finish;
      } else {
        finish();
      }
      showUndoToast(`“${t}” ditandai paham`, () => {
        known.delete(t);
        ls.s('kamus:known', JSON.stringify([...known]));
        document.dispatchEvent(new Event('kamus-progress'));
        render();
        const restored = $('#t-' + idx);
        if (restored) {
          restored.classList.remove('flash');
          void restored.offsetWidth;
          restored.classList.add('flash');
        }
      });
    } else if (onlyNew) {
      render();
    } else {
      card.classList.toggle('known', known.has(t));
      b.setAttribute('aria-pressed', known.has(t));
      syncCount();
    }
  });
  // pencarian: hasil tampil di halaman Kamus (semua kategori); nav.js yang berpindah halaman
  let tm;
  const search = () => {
    query = $('#q').value;
    document.dispatchEvent(new CustomEvent('kamus-query', { detail: query }));
    render();
  };
  $('#q').addEventListener('input', () => {
    clearTimeout(tm);
    tm = setTimeout(search, 120);
  });
  $('#q').addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    clearTimeout(tm);
    search();
    window.scrollTo({ top: 0, behavior: 'auto' });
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
  // dialog bersama untuk Contoh kode + demo dan Peta hubungan (grid kartu tetap ringkas & simetris)
  const termDlg = document.createElement('dialog');
  termDlg.className = 'term-dlg';
  termDlg.setAttribute('aria-labelledby', 'term-dlg-title');
  termDlg.innerHTML = html`<div class="term-dlg-in">
    <div class="term-dlg-top">
      <div>
        <span class="term-dlg-sub" id="term-dlg-sub"></span>
        <h2 id="term-dlg-title"></h2>
      </div>
      <button type="button" class="kuis-x" aria-label="Tutup dialog">✕</button>
    </div>
    <div class="term-dlg-body"></div>
  </div>`;
  document.body.appendChild(termDlg);
  const dlgTitle = termDlg.querySelector('#term-dlg-title');
  const dlgSub = termDlg.querySelector('#term-dlg-sub');
  const dlgBody = termDlg.querySelector('.term-dlg-body');
  let dlgOpener = null;
  let dlgRestore = true;
  termDlg.querySelector('.kuis-x').addEventListener('click', () => termDlg.close());
  termDlg.addEventListener('click', e => {
    if (e.target === termDlg) termDlg.close();
  });
  termDlg.addEventListener('close', () => {
    dlgBody.innerHTML = '';
    if (dlgRestore && dlgOpener && dlgOpener.isConnected) dlgOpener.focus();
    dlgOpener = null;
    dlgRestore = true;
  });
  window.KamusModal = {
    open(term, sub, fill, opener) {
      dlgOpener = opener || document.activeElement;
      dlgRestore = true;
      termDlg.style.setProperty('--c', `var(--c-${term.c})`);
      dlgSub.textContent = sub;
      dlgTitle.textContent = term.t;
      dlgBody.innerHTML = '';
      fill(dlgBody);
      if (!termDlg.open) termDlg.showModal();
      const first =
        dlgBody.querySelector('button, pre[tabindex]') || termDlg.querySelector('.kuis-x');
      if (first) first.focus();
    },
    closeQuiet() {
      if (!termDlg.open) return;
      dlgRestore = false;
      termDlg.close();
    },
  };

  // contoh kode + demo di dalam dialog modal
  const BASE =
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<style>body{font:14px/1.5 system-ui,sans-serif;margin:12px;color:#222;background:#fff}code{background:#f1f5f9;padding:0 4px;border-radius:4px}</style>';
  $('#list').addEventListener('click', e => {
    const btn = e.target.closest('[data-open-ex]');
    if (!btn) return;
    const t = TERMS[btn.dataset.openEx];
    const ex = EXAMPLES[t.t];
    if (!ex) return;
    window.KamusModal.open(
      t,
      ex.run ? 'Contoh kode + demo' : 'Contoh kode',
      body => {
        const pre = document.createElement('pre');
        pre.className = 'ex-code';
        pre.tabIndex = 0;
        pre.setAttribute('aria-label', 'Kode contoh ' + t.t);
        const code = document.createElement('code');
        code.textContent = ex.code;
        pre.appendChild(code);
        const bar = document.createElement('div');
        bar.className = 'ex-bar';
        const lang = document.createElement('span');
        lang.textContent = ex.lang;
        const copy = document.createElement('button');
        copy.type = 'button';
        copy.className = 'ex-copy';
        copy.innerHTML = html`<span class="ex-copy-ic" aria-hidden="true"
            >${raw(
              '<svg class="cp" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg><svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
            )}</span
          ><span class="ex-copy-lbl">Salin</span>`;
        let copyTimer = null;
        const lbl = copy.querySelector('.ex-copy-lbl');
        copy.addEventListener('click', async () => {
          clearTimeout(copyTimer);
          try {
            await navigator.clipboard.writeText(ex.code);
            copy.classList.add('copied');
            lbl.textContent = 'Tersalin';
          } catch {
            copy.classList.remove('copied');
            lbl.textContent = 'Gagal menyalin';
          }
          copyTimer = setTimeout(() => {
            copy.classList.remove('copied');
            lbl.textContent = 'Salin';
          }, 1600);
        });
        bar.append(lang, copy);
        const wrap = document.createElement('div');
        wrap.className = 'ex-code-wrap';
        wrap.append(bar, pre);
        body.append(wrap);
        if (ex.run) {
          const fr = document.createElement('iframe');
          fr.className = 'ex-demo';
          fr.title = 'Demo: ' + t.t;
          fr.setAttribute('sandbox', 'allow-scripts');
          fr.loading = 'lazy';
          fr.style.height = Math.max(ex.h || 180, 180) + 'px';
          fr.srcdoc = BASE + ex.code;
          body.append(fr);
        }
        if (ex.note) {
          const n = document.createElement('p');
          n.className = 'ex-note';
          n.textContent = ex.note;
          body.append(n);
        }
      },
      btn
    );
  });

  // jump to term
  function go(name) {
    if (window.KamusModal) window.KamusModal.closeQuiet();
    query = '';
    $('#q').value = '';
    onlyNew = false;
    KamusNav.forget();
    const n = norm(name);
    const wb = new RegExp('\\b' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b');
    let i = TERMS.findIndex(t => norm(t.t) === n);
    if (i < 0) i = TERMS.findIndex(t => wb.test(norm(t.t)));
    if (i < 0) i = TERMS.findIndex(t => norm(t.t).startsWith(n));
    if (i < 0) i = TERMS.findIndex(t => norm(t.t).includes(n));
    if (i < 0) return;
    cat = TERMS[i].c;
    chips();
    KamusNav.show('kamus', cat, { keepQuery: true, keepScroll: true });
    render();
    const el = $('#t-' + i);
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
  window.KamusApp = {
    setCat(k, keep) {
      cat = k || 'all';
      if (!keep) {
        query = '';
        $('#q').value = '';
      }
      chips();
      render();
    },
    clearQuery() {
      if (query || $('#q').value) {
        query = '';
        $('#q').value = '';
        render();
      }
    },
  };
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
  cat = KamusNav.cat() || 'all';
  chips();
  render();
  // ekspor / impor progres (JSON), tanpa server
  const status = $('#progress-status');
  const say = msg => {
    status.textContent = msg;
  };
  const maxScore = () =>
    typeof PRACTICE_QUESTIONS !== 'undefined' ? PRACTICE_QUESTIONS.length : 0;
  $('#export-progress').addEventListener('click', () => {
    const best = parseInt(ls.g('kamus:pgbest') || '0', 10) || 0;
    const payload = {
      app: 'kamus-web-dev',
      version: 1,
      exportedAt: new Date().toISOString(),
      known: [...known],
      pgbest: best,
    };
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kamus-web-dev-progres.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    say(`Progres diekspor: ${known.size} istilah dipahami.`);
  });
  $('#import-progress').addEventListener('click', () => $('#import-file').click());
  $('#import-file').addEventListener('change', async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error('Berkas terlalu besar.');
      const d = JSON.parse(await file.text());
      if (!d || d.app !== 'kamus-web-dev' || d.version !== 1 || !Array.isArray(d.known))
        throw new Error('Bukan berkas progres Kamus Web Dev.');
      const valid = new Set(TERMS.map(t => t.t));
      const incoming = d.known.filter(x => typeof x === 'string' && valid.has(x));
      const best = Math.min(Math.max(parseInt(d.pgbest, 10) || 0, 0), maxScore());
      const added = incoming.filter(x => !known.has(x)).length;
      if (!confirm(`Gabungkan ${incoming.length} istilah dari berkas ini (${added} baru)?`)) return;
      incoming.forEach(x => known.add(x));
      ls.s('kamus:known', JSON.stringify([...known]));
      document.dispatchEvent(new Event('kamus-progress'));
      const cur = parseInt(ls.g('kamus:pgbest') || '0', 10) || 0;
      if (best > cur) ls.s('kamus:pgbest', String(best));
      render();
      say(`Progres digabungkan: ${added} istilah baru, total ${known.size}.`);
    } catch (err) {
      say(`Impor gagal. ${err.message || 'Berkasnya tidak bisa dibaca.'}`);
    }
  });
  $('#reset-progress').addEventListener('click', () => {
    if (!known.size) return;
    if (confirm('Hapus semua tanda istilah yang sudah dipahami?')) {
      const backup = [...known];
      known.clear();
      ls.s('kamus:known', '[]');
      document.dispatchEvent(new Event('kamus-progress'));
      render();
      say('Progres direset.');
      showUndoToast(`${backup.length} tanda paham dihapus`, () => {
        backup.forEach(x => known.add(x));
        ls.s('kamus:known', JSON.stringify([...known]));
        document.dispatchEvent(new Event('kamus-progress'));
        render();
        say(`Progres dikembalikan: ${known.size} istilah dipahami.`);
      });
    }
  });
})();
