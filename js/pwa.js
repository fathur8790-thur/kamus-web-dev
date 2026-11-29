// PWA: registrasi service worker, tombol pasang, indikator offline.
(function () {
  var btn = document.getElementById('install-btn'),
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
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function () {
      deferred = null;
      btn.hidden = true;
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
