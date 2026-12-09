// Tes unit js/util.js (templating yang meng-escape otomatis). Tanpa browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const src = readFileSync(new URL('../js/util.js', import.meta.url), 'utf8');
const { html, raw, esc, prefersReducedMotion, animateCount, slideEnter } = vm.runInNewContext(
  `${src}; ({ html, raw, esc, prefersReducedMotion, animateCount, slideEnter })`
);
const str = x => String(x);

test('esc meng-escape lima karakter berbahaya', () => {
  assert.equal(esc(`<a href="x" t='y'>&`), '&lt;a href=&quot;x&quot; t=&#39;y&#39;&gt;&amp;');
});

test('html meng-escape nilai tetapi bukan teks templatenya', () => {
  const evil = '<img src=x onerror=alert(1)>';
  assert.equal(str(html`<p>${evil}</p>`), '<p>&lt;img src=x onerror=alert(1)&gt;</p>');
});

test('html di dalam atribut tidak bisa keluar dari kutipan', () => {
  const evil = '" onmouseover="alert(1)';
  assert.equal(
    str(html`<a title="${evil}">x</a>`),
    '<a title="&quot; onmouseover=&quot;alert(1)">x</a>'
  );
});

test('html bersarang dan array tidak di-escape dua kali', () => {
  const items = ['a<b', 'c'].map(x => html`<li>${x}</li>`);
  const out = str(html`<ul>${items}</ul>`);
  assert.equal(out, '<ul><li>a&lt;b</li><li>c</li></ul>');
});

test('raw adalah satu-satunya jalan HTML mentah', () => {
  assert.equal(str(html`<p>${raw('<b>ok</b>')}</p>`), '<p><b>ok</b></p>');
  assert.equal(str(html`<p>${'<b>ok</b>'}</p>`), '<p>&lt;b&gt;ok&lt;/b&gt;</p>');
});

test('null dan undefined kosong; angka dan boolean menjadi teks', () => {
  assert.equal(str(html`[${null}][${undefined}][${0}][${false}][${true}]`), '[][][0][false][true]');
});

test('string biasa di dalam array ikut di-escape', () => {
  assert.equal(str(html`${['<', '&']}`), '&lt;&amp;');
});

test('prefersReducedMotion aman tanpa matchMedia dan animateCount langsung set nilai', () => {
  assert.equal(prefersReducedMotion(), false);
  const el = { dataset: {}, textContent: '0' };
  animateCount(el, 42);
  assert.equal(el.textContent, '42');
  assert.equal(el.dataset.countVal, '42');
  assert.doesNotThrow(() => slideEnter(el, 1));
});
