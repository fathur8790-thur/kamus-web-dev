// Pembantu tes e2e: membuka index.html lewat file:// (situs ini memang bisa dibuka tanpa server).
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

// createRequire menghormati NODE_PATH, jadi playwright global maupun lokal sama-sama terbaca.
const { chromium } = createRequire(import.meta.url)('playwright');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const PAGE = pathToFileURL(join(root, 'index.html')).href;
export const ROUTES = [
  '#/beranda',
  '#/belajar/jalur',
  '#/belajar/alur',
  '#/kamus',
  '#/kamus/css',
  '#/playground',
  '#/progres',
];

export async function launch() {
  return chromium.launch();
}

/** Buka halaman baru dan kumpulkan error JavaScript. Font Google gagal di sandbox, jadi diabaikan. */
export async function open(browser, { hash = '', width = 1280, height = 800, ...ctx } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, ...ctx });
  const page = await context.newPage();
  page.errors = [];
  page.on('pageerror', e => page.errors.push(String(e)));
  page.on('console', m => {
    if (m.type() === 'error' && !/fonts|ERR_|Failed to load resource/.test(m.text()))
      page.errors.push(m.text());
  });
  await page.goto(PAGE + hash);
  await page.waitForTimeout(400);
  return page;
}

export const visibleViews = page =>
  page.evaluate(() =>
    [...document.querySelectorAll('.view')].filter(v => !v.hidden).map(v => v.dataset.view)
  );
