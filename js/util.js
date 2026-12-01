// Pembantu bersama: templating HTML yang otomatis meng-escape.
//   el.innerHTML = html`<p>${teksDariData}</p>`;   // teksDariData di-escape sendiri
//   html`<ul>${daftar.map(x => html`<li>${x}</li>`)}</ul>`;  // array dan html`` bersarang aman
//   raw('<b>tebal</b>')                             // satu-satunya cara memasukkan HTML mentah
// Nilai null/undefined jadi kosong; angka dan boolean jadi teks.
const { html, raw, esc } = (() => {
  const MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = s => String(s).replace(/[&<>"']/g, c => MAP[c]);
  class Safe {
    constructor(s) {
      this.s = s;
    }
    toString() {
      return this.s;
    }
  }
  const raw = s => new Safe(String(s));
  const part = v =>
    v instanceof Safe ? v.s : Array.isArray(v) ? v.map(part).join('') : v == null ? '' : esc(v);
  const html = (strings, ...vals) =>
    new Safe(strings.reduce((out, s, i) => out + s + (i < vals.length ? part(vals[i]) : ''), ''));
  return { html, raw, esc };
})();
