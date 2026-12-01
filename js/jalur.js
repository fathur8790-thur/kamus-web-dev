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

  function draw() {
    const known = readKnown();
    const count = l => {
      const all = l.steps.flatMap(s => s.terms);
      return [all.filter(t => known.has(t)).length, all.length];
    };
    tabs.innerHTML = html`${LEVELS.map(l => {
      const [a, b] = count(l);
      return html`<button type="button" data-k="${l.k}" aria-pressed="${l.k === level}">
        ${l.n} <small>${a}/${b}</small>
      </button>`;
    })}`;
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

  tabs.addEventListener('click', e => {
    const b = e.target.closest('button[data-k]');
    if (!b) return;
    level = b.dataset.k;
    try {
      localStorage.setItem(TAB, level);
    } catch {
      /* abaikan */
    }
    draw();
    tabs.querySelector(`[data-k="${level}"]`).focus();
  });
  document.addEventListener('kamus-progress', draw);
  draw();
})();
