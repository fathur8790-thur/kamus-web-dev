// Kuis per kategori: dibuat otomatis dari definisi istilah ("istilah apakah ini?"). Tanpa soal tertulis tangan.
(() => {
  if (typeof TERMS === 'undefined' || typeof CATS === 'undefined') return;
  const N = 5;
  const STOP = new Set(['vs', 'dan', 'di', 'ke', 'the', 'and', 'dari', 'atau']);
  const shuffle = a => {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };
  // sembunyikan kata dari nama istilah di dalam definisi agar jawabannya tidak langsung terbaca
  function mask(term) {
    const words = term.t
      .split(/[^A-Za-z0-9.]+/)
      .filter(w => w.length >= 3 && !STOP.has(w.toLowerCase()));
    let d = term.d;
    for (const w of words) {
      d = d.replace(
        new RegExp(
          '(^|[^A-Za-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z0-9])',
          'gi'
        ),
        '$1_____'
      );
    }
    return d;
  }

  const dlg = document.createElement('dialog');
  dlg.className = 'kuis';
  dlg.setAttribute('aria-labelledby', 'kuis-judul');
  dlg.innerHTML = `<div class="kuis-in"><div class="kuis-top"><h2 id="kuis-judul"></h2><button type="button" class="kuis-x" aria-label="Tutup kuis">✕</button></div><div class="kuis-body"></div></div>`;
  document.body.appendChild(dlg);
  const title = dlg.querySelector('#kuis-judul');
  const body = dlg.querySelector('.kuis-body');
  dlg.querySelector('.kuis-x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => {
    if (e.target === dlg) dlg.close();
  });

  let qs = [];
  let idx = 0;
  let score = 0;
  let wrong = [];
  let cat = null;
  let opener = null;

  function start(k) {
    cat = CATS.find(c => c.k === k);
    const pool = TERMS.filter(t => t.c === k && t.d.length > 30);
    if (pool.length < 4) return;
    qs = shuffle(pool)
      .slice(0, N)
      .map(t => ({
        t,
        opts: shuffle([t, ...shuffle(pool.filter(x => x !== t)).slice(0, 3)]),
        q: mask(t),
      }));
    idx = 0;
    score = 0;
    wrong = [];
    title.textContent = 'Kuis: ' + cat.n;
    ask(false);
  }

  function ask(animate) {
    const x = qs[idx];
    body.innerHTML = html` <p class="kuis-n">Soal ${idx + 1} dari ${qs.length}</p>
      <p class="kuis-q">Istilah apakah ini?</p>
      <blockquote class="kuis-d">${x.q}</blockquote>
      <div class="kuis-opts" role="group" aria-label="Pilihan jawaban">
        ${x.opts.map(
          (o, i) => html`<button type="button" class="kuis-o" data-i="${i}">${o.t}</button>`
        )}
      </div>
      <p class="kuis-fb" role="status"></p>
      <div class="kuis-act"></div>`;
    if (animate && typeof slideEnter === 'function') slideEnter(body, 1, { dist: 18, ms: 220 });
    body.querySelector('.kuis-o').focus();
  }

  function answer(btn) {
    const x = qs[idx];
    const pick = x.opts[+btn.dataset.i];
    const ok = pick === x.t;
    if (ok) score++;
    else wrong.push(x.t.t);
    body.querySelectorAll('.kuis-o').forEach(b => {
      const o = x.opts[+b.dataset.i];
      b.disabled = true;
      if (o === x.t) {
        b.classList.add('ok');
        b.insertAdjacentHTML('afterbegin', '<span aria-hidden="true">✓ </span>');
      } else if (b === btn) {
        b.classList.add('no');
        b.insertAdjacentHTML('afterbegin', '<span aria-hidden="true">✗ </span>');
      }
    });
    body.querySelector('.kuis-fb').innerHTML = ok
      ? 'Benar.'
      : html`Belum tepat. Jawabannya: <b>${x.t.t}</b>.`;
    const last = idx === qs.length - 1;
    const act = body.querySelector('.kuis-act');
    act.innerHTML = html`<button type="button" class="reset-btn" id="kuis-next">
      ${last ? 'Lihat hasil' : 'Soal berikutnya →'}
    </button>`;
    act.firstChild.focus();
  }

  function result() {
    title.textContent = 'Hasil: ' + cat.n;
    body.innerHTML = html` <p class="kuis-score"><b>0</b> dari ${qs.length} benar</p>
      ${
        wrong.length
          ? html`<p>Istilah yang perlu diulang:</p>
            <div class="jl-terms">
              ${wrong.map(
                t => html`<button type="button" class="jl-term" data-go="${t}">${t}</button>`
              )}
            </div>`
          : raw('<p>Semua benar. Kamu bisa menandai istilah kategori ini sebagai paham.</p>')
      }
      <div class="kuis-act">
        <button type="button" class="reset-btn" id="kuis-again">Ulangi dengan soal baru</button>
        <button type="button" class="reset-btn" id="kuis-close">Tutup</button>
      </div>`;
    const sc = body.querySelector('.kuis-score b');
    if (typeof animateCount === 'function') animateCount(sc, score, { ms: 420, minDiff: 1 });
    else sc.textContent = String(score);
    if (typeof slideEnter === 'function') slideEnter(body, 1, { dist: 18, ms: 220 });
    body.querySelector('#kuis-again').focus();
  }

  body.addEventListener('click', e => {
    const o = e.target.closest('.kuis-o');
    if (o && !o.disabled) return answer(o);
    if (e.target.closest('#kuis-next')) {
      idx++;
      return idx < qs.length ? ask(true) : result();
    }
    if (e.target.closest('#kuis-again')) return start(cat.k);
    if (e.target.closest('#kuis-close')) return dlg.close();
    if (e.target.closest('[data-go]')) dlg.close();
  });
  dlg.addEventListener('close', () => {
    if (opener && opener.isConnected) opener.focus();
  });

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-quiz]');
    if (!b) return;
    opener = b;
    start(b.dataset.quiz);
    dlg.showModal();
  });
})();
