// Alur GitHub: peta interaktif perjalanan satu perubahan dari branch sampai deploy.
// Berdiri sendiri: hanya butuh #alur-github di index.html. Tautan istilah memakai data-go (ditangani kamus.js).
(() => {
  const root = document.getElementById('alur-github');
  if (!root) return;

  const STEPS = [
    {
      t: 'Mulai dari main',
      cmd: 'git pull',
      d: 'Sebelum bekerja, samakan komputermu dengan versi terbaru di GitHub. Dua garis main (milikmu dan di GitHub) harus sejajar.',
      where: 'Komputermu dan GitHub sama-sama di commit terakhir.',
      terms: ['Pull & fetch', 'Main branch'],
    },
    {
      t: 'Buat branch',
      cmd: 'git switch -c fitur/navbar',
      d: 'Buat cabang kerja baru dari main. Kamu bebas mengubah apa saja tanpa mengganggu versi utama.',
      where: 'Branch baru hanya ada di komputermu. GitHub belum tahu.',
      terms: ['Feature branch', 'Branch'],
    },
    {
      t: 'Commit',
      cmd: 'git add .\ngit commit -m "feat: tambah navbar"',
      d: 'Pilih perubahan lewat staging, lalu simpan sebagai commit dengan pesan yang jelas. Satu commit sebaiknya satu topik.',
      where: 'Dua commit tersimpan di komputermu. Belum terlihat siapa pun.',
      terms: ['Staging area (git add)', 'Commit', 'Conventional Commits'],
    },
    {
      t: 'Push',
      cmd: 'git push -u origin fitur/navbar',
      d: 'Kirim branch dan commit-mu ke GitHub. Sekarang kerjamu tercadang dan bisa dilihat tim.',
      where: 'Branch fitur/navbar muncul di GitHub.',
      terms: ['Push', 'Remote & origin'],
    },
    {
      t: 'Buka Pull Request',
      cmd: 'Di GitHub: Compare & pull request',
      d: 'Ajukan penggabungan ke main. GitHub Actions otomatis menjalankan pemeriksaan (format, test), hasilnya tampil sebagai centang hijau atau silang merah.',
      where: 'PR terbuka. Pemeriksaan otomatis berjalan dan lulus.',
      terms: ['Pull Request (PR)', 'GitHub Actions', 'Status check', 'Review di Pull Request'],
    },
    {
      t: 'Review dan merge',
      cmd: 'Di GitHub: Merge pull request',
      d: 'Setelah direview dan pemeriksaan lulus, gabungkan ke main. Aturan branch protection bisa mewajibkan syarat ini.',
      where: 'Perubahan masuk ke main di GitHub lewat satu commit merge.',
      terms: ['Merge, squash, rebase', 'Branch protection', 'Merge conflict'],
    },
    {
      t: 'Deploy dan sinkron',
      cmd: 'git switch main\ngit pull',
      d: 'GitHub Pages memublikasikan versi baru secara otomatis. Di komputermu, tarik main terbaru lalu hapus branch yang sudah selesai.',
      where: 'Situs tayang. Komputermu kembali sejajar dengan GitHub.',
      terms: ['GitHub Pages', 'Pull & fetch', 'CI/CD'],
    },
  ];

  // Posisi di kanvas SVG
  const X = { c1: 110, c2: 210, f1: 320, f2: 420, m: 560 };
  const Y = { lm: 70, lf: 130, rm: 220, rf: 280 };
  const dot = (cls, x, y, from, to) =>
    html`<circle
      class="fl-dot ${cls}"
      cx="${x}"
      cy="${y}"
      r="9"
      data-from="${from}"
      ${to ? raw(` data-to="${to}"`) : ''}
    />`;
  const fork = (y, from, extra = '') =>
    html`<path
      class="fl-line fl-feat ${extra}"
      d="M${X.c2} ${y === Y.lf ? Y.lm : Y.rm} C ${X.c2 + 50} ${y === Y.lf ? Y.lm : Y.rm} ${
        X.c2 + 60
      } ${y} ${X.f1} ${y} L ${X.f2} ${y}"
      data-from="${from}"
      data-dim="7"
    />`;

  const svg = html` <svg viewBox="0 0 700 320" class="fl-svg" aria-hidden="true" focusable="false">
    <defs>
      <marker
        id="fl-arrow"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0 0 L10 5 L0 10 z" class="fl-arrowhead" />
      </marker>
    </defs>
    <rect class="fl-lane" x="8" y="14" width="684" height="150" rx="12" />
    <rect class="fl-lane" x="8" y="176" width="684" height="134" rx="12" />
    <text class="fl-lane-t" x="676" y="34" text-anchor="end">KOMPUTERMU</text>
    <text class="fl-lane-t" x="676" y="300" text-anchor="end">GITHUB</text>

    <path class="fl-line" d="M40 ${Y.lm} H660" />
    <path class="fl-line" d="M40 ${Y.rm} H660" />
    <text class="fl-lbl" x="44" y="${Y.lm - 14}">main</text>
    <text class="fl-lbl" x="44" y="${Y.rm - 14}">main</text>
    ${dot('fl-main', X.c1, Y.lm, 1)}${dot('fl-main', X.c2, Y.lm, 1)}
    ${dot('fl-main', X.c1, Y.rm, 1)}${dot('fl-main', X.c2, Y.rm, 1)} ${fork(Y.lf, 2)}
    <g data-from="2" data-dim="7">
      <text class="fl-lbl fl-lbl-f" x="${X.f1 - 30}" y="${Y.lf + 30}">fitur/navbar</text>
    </g>
    ${dot('fl-feat', X.f1, Y.lf, 3)}${dot('fl-feat', X.f2, Y.lf, 3)} ${fork(Y.rf, 4)}
    <g data-from="4" data-dim="7">
      <text class="fl-lbl fl-lbl-f" x="${X.f1 - 30}" y="${Y.rf + 30}">fitur/navbar</text>
    </g>
    ${dot('fl-feat', X.f1, Y.rf, 4)}${dot('fl-feat', X.f2, Y.rf, 4)}

    <path
      class="fl-arrow"
      d="M${X.f2} ${Y.lf + 12} V${Y.rf - 14}"
      data-from="4"
      data-to="4"
      marker-end="url(#fl-arrow)"
    />
    <text class="fl-note" x="${X.f2 + 12}" y="${(Y.lf + Y.rf) / 2 + 4}" data-from="4" data-to="4">
      git push
    </text>

    <g data-from="5" data-to="5">
      <rect class="fl-badge" x="${X.f2 + 28}" y="${Y.rf - 14}" width="170" height="28" rx="14" />
      <text class="fl-badge-t" x="${X.f2 + 113}" y="${Y.rf + 5}" text-anchor="middle">
        PR #1 · check ✔
      </text>
    </g>

    <path
      class="fl-line fl-merge"
      d="M${X.f2} ${Y.rf} C ${X.f2 + 70} ${Y.rf} ${X.m - 70} ${Y.rm} ${X.m} ${Y.rm}"
      data-from="6"
    />
    ${dot('fl-merge', X.m, Y.rm, 6)}
    <text class="fl-note" x="${X.m}" y="${Y.rm + 30}" text-anchor="middle" data-from="6">
      merge
    </text>

    <g data-from="7">
      <rect
        class="fl-badge fl-ok"
        x="${X.m + 22}"
        y="${Y.rm - 38}"
        width="104"
        height="26"
        rx="13"
      />
      <text class="fl-badge-t" x="${X.m + 74}" y="${Y.rm - 20}" text-anchor="middle">
        Pages tayang ✔
      </text>
    </g>
    <path
      class="fl-arrow"
      d="M${X.m} ${Y.rm - 16} V${Y.lm + 16}"
      data-from="7"
      marker-end="url(#fl-arrow)"
    />
    <text class="fl-note" x="${X.m + 12}" y="${(Y.lm + Y.rm) / 2 - 2}" data-from="7">git pull</text>
    ${dot('fl-merge', X.m, Y.lm, 7)}
  </svg>`;

  root.innerHTML = html` <p class="sec-label" aria-hidden="true"><b>02</b> Belajar</p>
    <h1>Alur kerja GitHub</h1>
    <p class="sub">
      Ikuti perjalanan satu perubahan, dari ide sampai tayang. Klik langkahnya atau pakai tombol
      panah.
    </p>
    <ol class="fl-steps" id="fl-steps"></ol>
    <div class="fl-stage" tabindex="0" role="region" aria-label="Diagram alur GitHub">${svg}</div>
    <div class="fl-detail" aria-live="polite">
      <div class="fl-text">
        <h3 id="fl-title"></h3>
        <p id="fl-desc"></p>
        <p class="fl-where" id="fl-where"></p>
      </div>
      <div class="fl-side">
        <pre class="fl-cmd" id="fl-cmd" tabindex="0" aria-label="Perintah"></pre>
        <div class="fl-terms" id="fl-terms"></div>
      </div>
    </div>
    <div class="fl-ctrl">
      <button type="button" class="reset-btn" id="fl-prev">← Sebelumnya</button>
      <button type="button" class="reset-btn" id="fl-next">Berikutnya →</button>
      <button type="button" class="reset-btn" id="fl-play" aria-pressed="false">
        Putar otomatis
      </button>
    </div>`;

  const stepsEl = root.querySelector('#fl-steps');
  stepsEl.innerHTML = html`${STEPS.map(
    (s, i) =>
      html`<li>
        <button type="button" data-i="${i}">
          <span class="n">${i + 1}</span><span>${s.t}</span>
        </button>
      </li>`
  )}`;
  const btns = [...stepsEl.querySelectorAll('button')];
  const marks = [...root.querySelectorAll('.fl-svg [data-from]')];
  const $ = id => root.querySelector('#' + id);

  let cur = 0;
  let timer = null;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const detailEl = root.querySelector('.fl-detail');

  function show(i, animate = true) {
    const prev = cur;
    cur = Math.max(0, Math.min(STEPS.length - 1, i));
    const n = cur + 1;
    const s = STEPS[cur];
    marks.forEach(el => {
      const from = +el.dataset.from;
      const to = el.dataset.to ? +el.dataset.to : 99;
      const dim = el.dataset.dim ? n >= +el.dataset.dim : false;
      el.classList.toggle('on', n >= from && n <= to);
      el.classList.toggle('dim', dim);
    });
    btns.forEach((b, k) => {
      b.classList.toggle('done', k < cur);
      if (k === cur) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
    $('fl-title').textContent = `${n}. ${s.t}`;
    $('fl-desc').textContent = s.d;
    $('fl-where').textContent = s.where;
    $('fl-cmd').textContent = s.cmd;
    $('fl-terms').innerHTML = html`<span>Istilah terkait:</span>${s.terms.map(
      t => html`<button type="button" class="fl-term" data-go="${t}">${t}</button>`
    )}`;
    $('fl-prev').disabled = cur === 0;
    $('fl-next').disabled = cur === STEPS.length - 1;
    if (animate && cur !== prev && typeof slideEnter === 'function') {
      slideEnter(detailEl, cur > prev ? 1 : -1, { dist: 16, ms: 220 });
    }
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
    const p = $('fl-play');
    p.setAttribute('aria-pressed', 'false');
    p.textContent = 'Putar otomatis';
  }
  function play() {
    if (cur >= STEPS.length - 1) show(0);
    const p = $('fl-play');
    p.setAttribute('aria-pressed', 'true');
    p.textContent = 'Berhenti';
    timer = setInterval(() => {
      if (cur >= STEPS.length - 1) return stop();
      show(cur + 1);
      if (cur >= STEPS.length - 1) stop();
    }, 3500);
  }

  stepsEl.addEventListener('click', e => {
    const b = e.target.closest('button[data-i]');
    if (!b) return;
    stop();
    show(+b.dataset.i);
  });
  stepsEl.addEventListener('keydown', e => {
    const k = e.key;
    if (k !== 'ArrowRight' && k !== 'ArrowLeft') return;
    e.preventDefault();
    stop();
    show(cur + (k === 'ArrowRight' ? 1 : -1));
    btns[cur].focus();
  });
  $('fl-prev').addEventListener('click', () => {
    stop();
    show(cur - 1);
  });
  $('fl-next').addEventListener('click', () => {
    stop();
    show(cur + 1);
  });
  const playBtn = $('fl-play');
  if (reduce) playBtn.hidden = true;
  playBtn.addEventListener('click', () => (timer ? stop() : play()));

  show(0, false);
})();
