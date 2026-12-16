const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const css = fs.readFileSync('assets/css/styles.css', 'utf8');
const js = fs.readFileSync('assets/js/main.js', 'utf8');

test('existen indicadores de teclado y movimiento reducido', () => {
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.skip-link:focus/);
});

test('los componentes JavaScript utilizan estados accesibles', () => {
  assert.match(js, /aria-expanded/);
  assert.match(js, /aria-hidden/);
  assert.match(js, /aria-pressed/);
  assert.match(js, /showModal/);
});