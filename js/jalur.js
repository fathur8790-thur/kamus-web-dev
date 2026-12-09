// Jalur belajar bertingkat (data: js/data/levels.js). Progres dibaca dari penanda "sudah paham" di Kamus.
(() => {
  const root = document.getElementById('jalur-belajar');
  if (!root || typeof LEVELS === 'undefined') return;
  const KEY = 'kamus:known';
  const TAB = 'kamus:jalur';
  const readKnown = () => {
    try {
      return new Set(JSON.parse(localStorage.getItem(KEY) || '[]'));
    } catch {
      return new Set();
    }
  };
  let level = LEVELS[0].k;
  try {
    const saved = localStorage.getItem(TAB);
    if (LEVELS.some(l => l.k === saved)) level = saved;
  } catch {
    /* tanpa penyimpanan: pakai bawaan */
  }

  root.innerHTML = `
    <p class="sec-label" aria-hidden="true"><b>01</b> Belajar</p>
    <h1>Jalur belajar</h1>
    <p class="sub">Pilih tingkatmu, lalu ikuti langkahnya satu per satu. Tanda paham ikut tersimpan di kartu istilah.</p>
    <div class="jl-tabs" role="group" aria-label="Tingkat"></div>
    <div class="jl-body" aria-live="polite"></div>`;
  const tabs = root.querySelector('.jl-tabs');
  const body = root.querySelector('.jl-body');
  tabs.innerHTML = html`${LEVELS.map(
    l =>
      html`<button type="button" data-k="${l.k}" aria-pressed="${l.k === level}">
        ${l.n} <small></small>
      </button>`
  )}`;
  const tabBtns = [...tabs.querySelectorAll('button[data-k]')];
  const tabInd =
    typeof bindTabIndicator === 'function'
      ? bindTabIndicator(tabs, { label: 'Tingkat', full: true })
      : { sync() {} };

  function draw(instant) {
    const known = readKnown();
    const count = l => {
      const all = l.steps.flatMap(s => s.terms);
      return [all.filter(t => known.has(t)).length, all.length];
    };
    LEVELS.forEach((l, i) => {
      const [a, b] = count(l);
      const btn = tabBtns[i];
      btn.setAttribute('aria-pressed', String(l.k === level));
      btn.querySelector('small').textContent = `${a}/${b}`;
    });
    tabInd.sync(instant);
    const l = LEVELS.find(x => x.k === level);
    const [a, b] = count(l);
    body.innerHTML = html`<p class="jl-s">${l.s}</p>
      <div class="jl-meter" role="img" aria-label="${a} dari ${b} istilah dipahami">
        <i style="width:${(a / b) * 100}%"></i>
      </div>
      <ol class="jl-steps">
        ${l.steps.map((st, i) => {
          const done = st.terms.filter(t => known.has(t)).length;
          return html`<li>
            <div class="jl-h">
              <span class="n">${i + 1}</span><b>${st.t}</b><small>${done}/${st.terms.length}</small>
            </div>
            <div class="jl-terms">
              ${st.terms.map(
                t =>
                  html`<button
                    type="button"
                    class="jl-term${known.has(t) ? ' ok' : ''}"
                    data-go="${t}"
                  >
                    ${
                      known.has(t)
                        ? raw(
                            '<span aria-hidden="true">✓ </span><span class="sr">Sudah paham: </span>'
                          )
                        : ''
                    }${t}
                  </button>`
              )}
            </div>
          </li>`;
        })}
      </ol>`;
  }

  function pickLevel(next, focus) {
    if (next === level) return;
    level = next;
    try {
      localStorage.setItem(TAB, level);
    } catch {
      /* abaikan */
    }
    draw(false);
    if (focus) tabs.querySelector(`[data-k="${level}"]`).focus();
  }
  tabs.addEventListener('click', e => {
    const b = e.target.closest('button[data-k]');
    if (!b) return;
    pickLevel(b.dataset.k, true);
  });
  tabs.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = LEVELS.findIndex(l => l.k === level);
    if (i < 0) return;
    e.preventDefault();
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + LEVELS.length) % LEVELS.length;
    pickLevel(LEVELS[next].k, true);
  });
  document.addEventListener('kamus-progress', () => draw(true));
  draw(true);
})();
