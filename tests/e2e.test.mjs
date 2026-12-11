// Tes uji-asap alur utama. Jalankan: npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { launch, open, visibleViews, ROUTES } from './helpers.mjs';

let browser;
before(async () => {
  browser = await launch();
});
after(async () => {
  await browser.close();
});

test('setiap rute: satu view, satu h1, judul tab, tanpa error dan tanpa scroll horizontal', async () => {
  for (const [width, label] of [
    [1280, 'desktop'],
    [390, 'hp'],
  ]) {
    const page = await open(browser, { width });
    for (const r of ROUTES) {
      await page.goto(page.url().split('#')[0] + r);
      await page.reload();
      await page.waitForTimeout(300);
      const views = await visibleViews(page);
      assert.equal(views.length, 1, `${label} ${r}: view aktif ${views}`);
      const h1 = await page.locator('.view:not([hidden]) h1:visible').count();
      assert.equal(h1, 1, `${label} ${r}: jumlah h1 terlihat`);
      assert.ok((await page.title()).includes('Kamus Web Dev'), `${label} ${r}: judul`);
      const h = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      assert.equal(h, false, `${label} ${r}: scroll horizontal`);
    }
    assert.deepEqual(page.errors, [], `${label}: error JS`);
    await page.context().close();
  }
});

test('kategori menampilkan kartu dan kuis kategori terbuka', async () => {
  const page = await open(browser, { hash: '#/kamus/css' });
  assert.ok((await page.locator('.card').count()) > 5);
  await page.locator('.cat-quiz').first().click();
  assert.equal(await page.evaluate(() => document.querySelector('dialog.kuis').open), true);
  await page.keyboard.press('Escape');
  assert.equal(await page.evaluate(() => document.querySelector('dialog.kuis').open), false);
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('pencarian mengarah ke Kamus dan mengosongkannya mengembalikan halaman asal', async () => {
  const page = await open(browser, { hash: '#/belajar/jalur' });
  await page.click('#q');
  await page.keyboard.type('flexbox');
  await page.waitForTimeout(400);
  assert.deepEqual(await visibleViews(page), ['kamus']);
  assert.match(await page.innerText('#result-count'), /ditampilkan/);
  await page.fill('#q', '');
  await page.waitForTimeout(400);
  assert.deepEqual(await visibleViews(page), ['jalur']);
  await page.context().close();
});

test('sorotan pencarian tidak merusak entitas HTML dan tidak menyuntik elemen', async () => {
  const page = await open(browser, { hash: '#/kamus' });
  for (const q of ['amp', 'lt', '<b>', '"']) {
    await page.fill('#q', q);
    await page.waitForTimeout(350);
    const res = await page.evaluate(() => ({
      stray: /&(<mark>)/.test(document.getElementById('list').innerHTML),
      injected: document.querySelectorAll('#list b:not(.n)').length,
    }));
    assert.equal(res.stray, false, `entitas rusak untuk "${q}"`);
    if (q === '<b>')
      assert.equal(res.injected, await page.locator('#list .ana b, #list .tip b').count());
  }
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('tautan istilah (data-go) membuka Kamus dan menyorot kartunya', async () => {
  const page = await open(browser, { hash: '#/beranda' });
  await page.locator('.top [data-go]').first().click();
  await page.waitForTimeout(500);
  assert.deepEqual(await visibleViews(page), ['kamus']);
  assert.ok((await page.locator('.flash').count()) >= 1);
  await page.context().close();
});

test('tanda paham tersimpan dan bertahan setelah reload', async () => {
  const page = await open(browser, { hash: '#/kamus/css' });
  await page.locator('.know').first().click();
  const n = await page.evaluate(() => JSON.parse(localStorage.getItem('kamus:known')).length);
  assert.equal(n, 1);
  await page.reload();
  await page.waitForTimeout(300);
  assert.equal(await page.locator('.card.known').count(), 1);
  await page.context().close();
});

test('ekspor lalu impor progres mengembalikan tanda paham', async () => {
  const page = await open(browser, { hash: '#/kamus/css' });
  await page.locator('.know').nth(0).click();
  await page.locator('.know').nth(1).click();
  await page.goto(page.url().split('#')[0] + '#/progres');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#export-progress')]);
  const path = await dl.path();
  await page.click('#reset-progress', { trial: true });
  page.once('dialog', d => d.accept());
  await page.click('#reset-progress');
  assert.equal(await page.evaluate(() => localStorage.getItem('kamus:known')), '[]');
  page.once('dialog', d => d.accept());
  await page.setInputFiles('#import-file', path);
  await page.waitForTimeout(300);
  assert.equal(
    await page.evaluate(() => JSON.parse(localStorage.getItem('kamus:known')).length),
    2
  );
  await page.context().close();
});

test('impor menolak berkas yang bukan progres Kamus', async () => {
  const page = await open(browser, { hash: '#/progres' });
  await page.setInputFiles('#import-file', {
    name: 'x.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"app":"lain"}'),
  });
  await page.waitForTimeout(300);
  assert.match(await page.innerText('#progress-status'), /Impor gagal/);
  await page.context().close();
});

test('sidebar bisa diciutkan, diingat, dan otomatis ciut di Playground', async () => {
  const page = await open(browser, { hash: '#/kamus/css' });
  const mini = pg =>
    pg.evaluate(() => document.getElementById('app').classList.contains('is-mini'));
  assert.equal(await mini(page), false);
  await page.click('#side-toggle');
  assert.equal(await mini(page), true);
  await page.reload();
  await page.waitForTimeout(300);
  assert.equal(await mini(page), true);
  await page.context().close();
  const p2 = await open(browser, { hash: '#/playground' });
  assert.equal(await mini(p2), true);
  await p2.context().close();
});

test('HP: sidebar jadi laci, bisa dibuka, ditutup Esc, fokus kembali', async () => {
  const page = await open(browser, { width: 390, height: 800 });
  assert.equal(await page.locator('#side').isVisible(), false);
  await page.click('.side-open');
  await page.locator('#side').waitFor({ state: 'visible', timeout: 2000 }); // laci meluncur masuk
  await page.keyboard.press('Escape');
  await page.locator('#side').waitFor({ state: 'hidden', timeout: 2000 });
  assert.equal(
    await page.evaluate(() => document.activeElement.className.includes('side-open')),
    true
  );
  await page.context().close();
});

test('menu aplikasi: buka, Esc menutup dan mengembalikan fokus, menampilkan versi', async () => {
  const page = await open(browser);
  await page.click('#app-menu-btn');
  assert.equal(await page.getAttribute('#app-menu-btn', 'aria-expanded'), 'true');
  assert.match(await page.innerText('#app-menu-note'), /Versi/);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#app-menu-panel').isHidden(), true);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'app-menu-btn');
  await page.context().close();
});

test('menu aplikasi tidak keluar layar di HP sempit', async () => {
  const page = await open(browser, { width: 360, height: 700 });
  await page.click('#app-menu-btn');
  const r = await page.evaluate(() => {
    const b = document.getElementById('app-menu-panel').getBoundingClientRect();
    return [b.left, b.right, innerWidth];
  });
  assert.ok(r[0] >= 0 && r[1] <= r[2], `panel ${r}`);
  await page.context().close();
});

test('tema gelap menyimpan pilihan', async () => {
  const page = await open(browser, { colorScheme: 'light' });
  await page.click('#theme');
  const t = await page.evaluate(() => document.documentElement.dataset.theme);
  assert.equal(t, 'dark');
  await page.reload();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark');
  await page.context().close();
});

test('aksesibilitas: tombol punya nama, teks nyata >= 12px, fokus keyboard terlihat', async () => {
  const page = await open(browser, { hash: '#/kamus/css' });
  const res = await page.evaluate(() => {
    const vis = e => {
      const r = e.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && !e.closest('[hidden]');
    };
    const noName = [...document.querySelectorAll('button,a')]
      .filter(vis)
      .filter(e => !(e.getAttribute('aria-label') || e.textContent.trim() || e.title))
      .map(e => e.id || e.className);
    const tiny = [];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      const e = n.parentElement;
      if (!n.textContent.trim() || !vis(e) || e.closest('script,style,svg,iframe,#playground'))
        continue;
      if (parseFloat(getComputedStyle(e).fontSize) < 12)
        tiny.push(n.textContent.trim().slice(0, 20));
    }
    return { noName, tiny };
  });
  assert.deepEqual(res.noName, [], 'tombol/tautan tanpa nama');
  assert.deepEqual(res.tiny, [], 'teks di bawah 12px');
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    const ok = await page.evaluate(() => {
      const c = getComputedStyle(document.activeElement);
      return c.outlineStyle !== 'none' || c.boxShadow !== 'none';
    });
    assert.ok(ok, `fokus tab ke-${i + 1} tanpa indikator`);
  }
  await page.context().close();
});

test('reduced-motion mematikan animasi', async () => {
  const page = await open(browser, { reducedMotion: 'reduce', hash: '#/kamus/css' });
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  await page.context().close();
});

test('animated undo mengembalikan istilah saat filter sembunyikan aktif', async () => {
  const page = await open(browser, { hash: '#/kamus/css' });
  await page.check('#only');
  const before = await page.locator('.card').count();
  await page.locator('.know').first().click();
  await page.waitForSelector('.undo-toast.show');
  await page.waitForTimeout(300);
  assert.equal(await page.locator('.card').count(), before - 1);
  await page.click('.undo-toast .undo-btn');
  await page.waitForTimeout(200);
  assert.equal(await page.locator('.card').count(), before);
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('tab indicator di Jalur belajar dan Playground serta sort FLIP berjalan tanpa error', async () => {
  const page = await open(browser, { hash: '#/belajar/jalur' });
  await page.locator('.jl-tabs button').nth(1).click();
  assert.equal(
    await page.evaluate(
      () => parseFloat(document.querySelector('.jl-tabs .tab-ind').style.width) > 0
    ),
    true
  );
  await page.goto(page.url().split('#')[0] + '#/playground');
  await page.waitForTimeout(300);
  await page.click('#mode-inspect');
  assert.equal(
    await page.evaluate(
      () => parseFloat(document.querySelector('.pg-modes .tab-ind').style.width) > 0
    ),
    true
  );
  await page.click('#sort-btn');
  await page.locator('[data-sort="asc"]').click();
  await page.waitForTimeout(350);
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('HP: tab indicator berubah jadi dropdown yang rapi dan berfungsi', async () => {
  const page = await open(browser, { width: 390, height: 800, hash: '#/playground' });
  assert.equal(await page.locator('.pg-modes').isVisible(), false);
  const ddBtn = page.locator('.playground-intro .tab-dd-btn');
  assert.equal(await ddBtn.isVisible(), true);
  await ddBtn.click();
  await page.locator('.playground-intro .tab-dd-menu button', { hasText: 'Inspect' }).click();
  assert.equal(await page.locator('#pg-code').isVisible(), true);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

test('contoh kode dan peta hubungan terbuka di modal tanpa mengubah tinggi grid kartu', async () => {
  const page = await open(browser, { hash: '#/kamus/dasar' });
  await page.locator('[data-open-ex]').first().click();
  assert.equal(await page.evaluate(() => document.querySelector('dialog.term-dlg').open), true);
  assert.ok((await page.locator('dialog.term-dlg .ex-code-wrap').count()) === 1);
  await page.keyboard.press('Escape');
  assert.equal(await page.evaluate(() => document.querySelector('dialog.term-dlg').open), false);
  await page.locator('[data-open-rel]').first().click();
  assert.equal(await page.evaluate(() => document.querySelector('dialog.term-dlg').open), true);
  await page.locator('dialog.term-dlg .rel-n[data-go]').first().click();
  await page.waitForTimeout(300);
  assert.equal(await page.evaluate(() => document.querySelector('dialog.term-dlg').open), false);
  assert.ok((await page.locator('.card.flash').count()) >= 1);
  assert.deepEqual(page.errors, []);
  await page.context().close();
});
