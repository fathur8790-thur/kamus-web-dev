// Pembantu bersama: templating HTML yang otomatis meng-escape & helper micro-interaction.
//   el.innerHTML = html`<p>${teksDariData}</p>`;   // teksDariData di-escape sendiri
//   html`<ul>${daftar.map(x => html`<li>${x}</li>`)}</ul>`;  // array dan html`` bersarang aman
//   raw('<b>tebal</b>')                             // satu-satunya cara memasukkan HTML mentah
// Nilai null/undefined jadi kosong; angka dan boolean jadi teks.
const { html, raw, esc, prefersReducedMotion, animateCount, bindTabIndicator, slideEnter } =
  (() => {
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

    const EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
    const prefersReducedMotion = () =>
      typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

    // #03 Number counter: angka menggulung halus (interruptible, patuh reduced-motion)
    const countRafs = new WeakMap();
    function animateCount(el, target, opt = {}) {
      if (!el) return;
      const prevRaf = countRafs.get(el);
      if (prevRaf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(prevRaf);
      const ms = opt.ms == null ? 360 : opt.ms;
      const minDiff = opt.minDiff == null ? 2 : opt.minDiff;
      const rawFrom =
        el.dataset.countVal != null ? Number(el.dataset.countVal) : Number(el.textContent);
      const from = Number.isFinite(rawFrom) ? rawFrom : target;
      if (
        prefersReducedMotion() ||
        typeof requestAnimationFrame !== 'function' ||
        Math.abs(target - from) < minDiff ||
        ms <= 0
      ) {
        el.dataset.countVal = String(target);
        el.textContent = String(target);
        return;
      }
      const t0 = performance.now();
      const tick = now => {
        const p = Math.min(1, (now - t0) / ms);
        const eased = 1 - Math.pow(1 - p, 3);
        const cur = from + (target - from) * eased;
        el.dataset.countVal = String(cur);
        el.textContent = String(Math.round(cur));
        if (p < 1) {
          countRafs.set(el, requestAnimationFrame(tick));
        } else {
          el.dataset.countVal = String(target);
          el.textContent = String(target);
          countRafs.delete(el);
        }
      };
      countRafs.set(el, requestAnimationFrame(tick));
    }

    // #02 Sliding tab indicator (desktop) + dropdown rapi otomatis di mobile (<= 42rem)
    const CHEV_SVG =
      '<svg class="tab-dd-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';
    const CK_SVG =
      '<svg class="tab-dd-ck" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    function bindTabIndicator(container, opt = {}) {
      if (!container) return { sync() {} };
      const sel = opt.selector || '[aria-pressed="true"], [aria-selected="true"]';
      container.classList.add('has-tab-ind');
      if (opt.underline) container.classList.add('is-underline');
      else container.classList.add('is-segmented');
      let ind = container.querySelector(':scope > .tab-ind');
      if (!ind) {
        ind = document.createElement('span');
        ind.className = 'tab-ind';
        ind.setAttribute('aria-hidden', 'true');
        container.prepend(ind);
      }

      // Dropdown pendamping untuk tampilan mobile (tersinkron otomatis dengan tombol asli)
      let dd = null;
      let ddBtn = null;
      let ddVal = null;
      let ddMenu = null;
      if (
        typeof document !== 'undefined' &&
        container.parentElement &&
        opt.mobileDropdown !== false
      ) {
        dd = document.createElement('div');
        dd.className =
          'tab-dd' +
          (opt.full ? ' is-full' : '') +
          (opt.align === 'right' ? ' is-right' : '') +
          (opt.underline ? ' is-code' : '');
        const lbl = opt.label || '';
        const aLbl = opt.ariaLabel || lbl || 'opsi';
        dd.innerHTML = html`<button
            type="button"
            class="tab-dd-btn"
            aria-haspopup="listbox"
            aria-expanded="false"
            aria-label="Pilih ${aLbl}"
          >
            ${lbl ? html`<span class="tab-dd-lbl">${lbl}</span>` : ''}<span
              class="tab-dd-val"
            ></span
            >${raw(CHEV_SVG)}
          </button>
          <div class="tab-dd-menu" role="listbox" aria-label="${aLbl}" hidden></div>`;
        container.insertAdjacentElement('afterend', dd);
        ddBtn = dd.querySelector('.tab-dd-btn');
        ddVal = dd.querySelector('.tab-dd-val');
        ddMenu = dd.querySelector('.tab-dd-menu');

        const setOpen = open => {
          ddMenu.hidden = !open;
          dd.classList.toggle('open', open);
          ddBtn.setAttribute('aria-expanded', String(open));
          if (open) {
            const cur = ddMenu.querySelector('[aria-selected="true"]') || ddMenu.firstElementChild;
            if (cur) cur.focus();
          }
        };
        ddBtn.addEventListener('click', () => setOpen(ddMenu.hidden));
        ddMenu.addEventListener('click', e => {
          const item = e.target.closest('button[data-dd-i]');
          if (!item) return;
          const idx = Number(item.dataset.ddI);
          const btns = [...container.querySelectorAll(':scope > button')];
          setOpen(false);
          if (btns[idx]) btns[idx].click();
          ddBtn.focus();
        });
        ddMenu.addEventListener('keydown', e => {
          const items = [...ddMenu.querySelectorAll('button[data-dd-i]')];
          const i = items.indexOf(document.activeElement);
          if (e.key === 'Escape') {
            e.preventDefault();
            setOpen(false);
            ddBtn.focus();
          } else if (e.key === 'ArrowDown' && items.length) {
            e.preventDefault();
            items[(i + 1) % items.length].focus();
          } else if (e.key === 'ArrowUp' && items.length) {
            e.preventDefault();
            items[(i - 1 + items.length) % items.length].focus();
          }
        });
        document.addEventListener('click', e => {
          if (!ddMenu.hidden && !dd.contains(e.target)) setOpen(false);
        });
      }

      let placed = false;
      function syncDropdown() {
        if (!dd) return;
        const btns = [...container.querySelectorAll(':scope > button')];
        const active = container.querySelector(sel) || btns[0];
        const labelText = b => (b ? b.textContent.replace(/\s+/g, ' ').trim() : '');
        ddVal.textContent = labelText(active);
        ddMenu.innerHTML = html`${btns.map((b, i) => {
          const on = b === active;
          return html`<button
            type="button"
            role="option"
            data-dd-i="${i}"
            aria-selected="${on}"
            class="${on ? 'on' : ''}"
          >
            <span>${labelText(b)}</span>${raw(CK_SVG)}
          </button>`;
        })}`;
      }

      function sync(instant) {
        syncDropdown();
        if (!ind.isConnected || ind.parentElement !== container) container.prepend(ind);
        const active = container.querySelector(sel);
        if (!active || !active.offsetWidth) {
          ind.style.opacity = '0';
          placed = false;
          return;
        }
        const snap = !!instant || !placed || prefersReducedMotion();
        if (snap) ind.style.transition = 'none';
        ind.style.opacity = '1';
        ind.style.width = active.offsetWidth + 'px';
        ind.style.height = active.offsetHeight + 'px';
        ind.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
        placed = true;
        if (snap && typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              ind.style.transition = '';
            })
          );
        }
      }
      if (typeof addEventListener === 'function') {
        addEventListener('resize', () => sync(true));
        if (typeof document !== 'undefined') {
          document.addEventListener('view-change', () => {
            if (typeof requestAnimationFrame === 'function')
              requestAnimationFrame(() => sync(true));
            else sync(true);
          });
        }
      }
      if (typeof ResizeObserver === 'function') {
        const ro = new ResizeObserver(() => sync(true));
        ro.observe(container);
      }
      sync(true);
      return { sync };
    }

    // #09 Slide direction: animasi masuk ringan sesuai arah maju (+1) / mundur (-1), interruptible
    const slideAnims = new WeakMap();
    function slideEnter(el, dir = 1, opt = {}) {
      if (!el || prefersReducedMotion() || typeof el.animate !== 'function') return;
      const prev = slideAnims.get(el);
      if (prev) prev.cancel();
      const dist = opt.dist == null ? 16 : opt.dist;
      const ms = opt.ms == null ? 220 : opt.ms;
      const anim = el.animate(
        [
          { opacity: 0, transform: `translateX(${dir * dist}px)` },
          { opacity: 1, transform: 'none' },
        ],
        { duration: ms, easing: EASE }
      );
      slideAnims.set(el, anim);
    }

    return { html, raw, esc, prefersReducedMotion, animateCount, bindTabIndicator, slideEnter };
  })();
