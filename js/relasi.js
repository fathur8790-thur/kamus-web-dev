// Peta hubungan antaristilah. Hubungan dihitung otomatis: istilah A terhubung ke B bila definisi A menyebut nama B.
// Pengecualian manual (untuk istilah perbandingan) ada di EXTRA.
const KamusRel = (() => {
  if (typeof TERMS === 'undefined') return { of: () => [] };
  const EXTRA = {
    'Flexbox vs Grid': ['Flexbox', 'CSS Grid'],
    'margin vs padding': ['Box model'],
    'localStorage vs sessionStorage vs cookie': ['localStorage', 'Session & Cookie'],
    'Session vs JWT': ['Token / JWT', 'Session & Cookie', 'Authentication vs Authorization'],
    'GET vs POST': ['POST request', 'HTTP / HTTPS', 'REST API'],
    'REST vs GraphQL': ['REST API', 'GraphQL'],
    'Git vs GitHub': ['Git', 'GitHub'],
    'dependencies vs devDependencies': ['package.json', 'npm / pnpm / yarn'],
    'Mobile-first vs desktop-first': ['Mobile-first', 'Media query', 'Responsive web design'],
    'class vs id (CSS)': ['Specificity & cascade', 'CSS'],
    'display: none vs visibility: hidden': ['Accessibility (a11y)', 'Overflow'],
    'inline vs block vs inline-block': ['Box model', 'CSS'],
    '== vs ===': ['JavaScript (JS)'],
    'null vs undefined': ['JavaScript (JS)'],
    'let vs const vs var': ['JavaScript (JS)'],
  };
  const re = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // nama istilah -> kata yang dicari di definisi
  const aliases = t => {
    if (t.c === 'banding') return [];
    const out = new Set();
    const base = t.t.replace(/\s*\(([^)]*)\)\s*/g, ' ').trim();
    const paren = [...t.t.matchAll(/\(([^)]+)\)/g)].map(m => m[1]);
    [base, ...paren, ...base.split(/\s*(?:\/|&|,)\s*/)].forEach(a => {
      a = a.trim();
      if (a.length >= 3 && !/^(the|dan|vs)$/i.test(a)) out.add(a);
    });
    return [...out];
  };
  const pats = TERMS.map(t =>
    aliases(t).map(a => ({
      a,
      rx: new RegExp(
        '(^|[^A-Za-z0-9])' + re(a) + '(?![A-Za-z0-9])',
        /^[A-Z0-9.]+$/.test(a) ? '' : 'i'
      ),
    }))
  );
  // buang alias yang terlalu umum (muncul di banyak definisi)
  const df = pats.map(ps => ps.map(p => TERMS.filter(x => p.rx.test(x.d)).length));
  const out = TERMS.map(() => new Set());
  const inn = TERMS.map(() => new Set());
  TERMS.forEach((src, i) => {
    pats.forEach((ps, j) => {
      if (i === j) return;
      if (ps.some((p, k) => df[j][k] <= 12 && p.rx.test(src.d))) {
        out[i].add(j);
        inn[j].add(i);
      }
    });
  });
  const idx = new Map(TERMS.map((t, i) => [t.t, i]));
  for (const [name, list] of Object.entries(EXTRA)) {
    const i = idx.get(name);
    if (i == null) continue;
    list.forEach(n => {
      const j = idx.get(n);
      if (j == null) return;
      out[i].add(j);
      inn[j].add(i);
    });
  }
  // kemiripan topik (untuk melengkapi istilah yang jarang disebut): kata penting yang sama di definisi
  const SW = new Set(
    'yang dengan untuk dari pada atau dalam saat bisa agar karena lebih tidak jadi seperti misalnya adalah hanya setiap sebuah suatu dapat akan juga sudah masih tetapi tanpa antar oleh itu ini kamu halaman data kode'.split(
      ' '
    )
  );
  const words = TERMS.map(
    t =>
      new Set(
        (t.t + ' ' + t.d)
          .toLowerCase()
          .match(/[a-z][a-z0-9.]{3,}/g)
          ?.filter(w => !SW.has(w)) || []
      )
  );
  const dfw = new Map();
  words.forEach(s => s.forEach(w => dfw.set(w, (dfw.get(w) || 0) + 1)));
  const sim = (i, j) => {
    let sc = 0;
    words[i].forEach(w => {
      if (words[j].has(w)) sc += 1 / Math.log(2 + dfw.get(w));
    });
    return sc + (TERMS[i].c === TERMS[j].c ? 0.35 : 0);
  };
  const cache = new Map();
  const similar = new Set();
  function of(i) {
    if (cache.has(i)) return cache.get(i);
    const set = new Set([...out[i], ...inn[i]]);
    const list = [...set]
      .map(j => ({
        j,
        score:
          (out[i].has(j) && inn[i].has(j) ? 3 : 0) +
          (TERMS[j].c === TERMS[i].c ? 1 : 0) +
          (out[i].has(j) ? 1 : 0),
      }))
      .sort((a, b) => b.score - a.score || a.j - b.j)
      .slice(0, 6)
      .map(x => x.j);
    if (list.length < 3) {
      const have = new Set(list);
      TERMS.map((_, j) => ({ j, s: j === i || have.has(j) ? 0 : sim(i, j) }))
        .filter(x => x.s >= 0.6)
        .sort((a, b) => b.s - a.s)
        .slice(0, 3 - list.length)
        .forEach(x => {
          list.push(x.j);
          similar.add(i + ':' + x.j);
        });
    }
    cache.set(i, list);
    return list;
  }
  return { of, similar: (i, j) => similar.has(i + ':' + j) };
})();

// Peta radial di dalam kartu, dibuat saat dibuka pertama kali
document.addEventListener(
  'toggle',
  e => {
    const d = e.target;
    if (!d.matches || !d.matches('details.rel') || !d.open) return;
    const box = d.querySelector('.ex-body');
    if (box.dataset.ready) return;
    box.dataset.ready = '1';
    const i = +d.dataset.rel;
    const ns = KamusRel.of(i);
    const n = ns.length;
    const pos = k => {
      const ang = -Math.PI / 2 + (k * 2 * Math.PI) / n;
      return { x: 50 + 36 * Math.cos(ang), y: 50 + 36 * Math.sin(ang) };
    };
    const lines = ns
      .map((_, k) => {
        const p = pos(k);
        return `<line${KamusRel.similar(i, ns[k]) ? ' class="sim"' : ''} x1="50" y1="50" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}"/>`;
      })
      .join('');
    const nodes = ns
      .map((j, k) => {
        const p = pos(k);
        const t = TERMS[j];
        return `<button type="button" class="rel-n" style="left:${p.x.toFixed(1)}%;top:${p.y.toFixed(1)}%;--c:var(--c-${t.c})" data-go="${t.t.replace(/"/g, '&quot;')}" title="${t.t.replace(/"/g, '&quot;')}">${t.t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])}</button>`;
      })
      .join('');
    const me = TERMS[i].t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
    box.innerHTML = `<div class="rel-map"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">${lines}</svg><span class="rel-c">${me}</span>${nodes}</div><p class="ex-note">Garis lurus: istilah saling menyebut di definisinya. Garis putus-putus: topiknya mirip. Klik istilah untuk membukanya.</p>`;
  },
  true
);
