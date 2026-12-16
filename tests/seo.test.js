const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const base = 'https://diegogood2004.github.io/alpaka-wasi-proyecto-final/';

test('sitemap contiene las siete URLs públicas', () => {
  const xml = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');

  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(match => match[1]);

  const expected = [
    base,
    ...['nosotros', 'catalogo', 'galeria', 'testimonios', 'faq', 'contacto']
      .map(page => `${base}${page}.html`)
  ];

  assert.deepEqual(urls, expected);
});

test('robots.txt permite el rastreo e identifica el sitemap', () => {
  const robots = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');

  assert.match(robots, /^User-agent:\s*\*/m);
  assert.match(robots, /^Allow:\s*\/\s*$/m);
  assert.ok(robots.includes(`Sitemap: ${base}sitemap.xml`));
});