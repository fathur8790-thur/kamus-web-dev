// PWA: registrasi service worker, tombol pasang, indikator offline.
(function () {
  let btn = document.getElementById('install-btn'),
    pill = document.getElementById('net-pill'),
    deferred = null;
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
  addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    btn.hidden = false;
  });
  btn.addEventListener('click', function () {
    closeMenu();
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function () {
      deferred = null;
      btn.hidden = true;
    });
  });

  // menu aplikasi: pasang, periksa pembaruan, muat ulang
  let mBtn = document.getElementById('app-menu-btn'),
    panel = document.getElementById('app-menu-panel'),
    note = document.getElementById('app-menu-note'),
    upd = document.getElementById('update-btn'),
    rel = document.getElementById('reload-btn');
  function closeMenu(back) {
    if (panel.hidden) return;
    panel.hidden = true;
    mBtn.setAttribute('aria-expanded', 'false');
    if (back) mBtn.focus();
  }
  function version(pre) {
    if (!window.caches) return (note.textContent = 'Versi: tidak tersedia');
    caches
      .keys()
      .then(function (k) {
        let v = k.filter(function (n) {
          return n.indexOf('kamus-web-') === 0;
        })[0];
        note.textContent =
          (pre || 'Versi: ') + (v ? v.replace('kamus-web-', '') : 'belum tersimpan');
      })
      .catch(function () {
        note.textContent = 'Versi: tidak tersedia';
      });
  }
  mBtn.addEventListener('click', function () {
    let open = panel.hidden;
    panel.hidden = !open;
    mBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      version();
      let first = panel.querySelector('button:not([hidden])');
      if (first) first.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (!panel.contains(e.target) && !mBtn.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) closeMenu(true);
  });
  rel.addEventListener('click', function () {
    location.reload();
  });
  upd.addEventListener('click', function () {
    if (!navigator.onLine) {
      note.textContent = 'Sedang offline, tidak bisa memeriksa.';
      return;
    }
    if (!('serviceWorker' in navigator)) {
      location.reload();
      return;
    }
    note.textContent = 'Memeriksa pembaruan…';
    navigator.serviceWorker.getRegistration().then(function (reg) {
      if (!reg) {
        location.reload();
        return;
      }
      let changed = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        changed = true;
        note.textContent = 'Versi baru terpasang, memuat ulang…';
        setTimeout(function () {
          location.reload();
        }, 400);
      });
      reg.update().then(
        function () {
          setTimeout(function () {
            if (!changed) {
              version('Sudah terbaru: ');
            }
          }, 2500);
        },
        function () {
          note.textContent = 'Gagal memeriksa, coba lagi.';
        }
      );
    });
  });
  addEventListener('appinstalled', function () {
    btn.hidden = true;
  });
  function net() {
    pill.hidden = navigator.onLine;
  }
  addEventListener('online', net);
  addEventListener('offline', net);
  net();
})();
