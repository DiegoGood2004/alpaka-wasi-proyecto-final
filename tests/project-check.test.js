const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const pages = ['index.html','nosotros.html','catalogo.html','galeria.html','testimonios.html','faq.html','contacto.html'];
const root = process.cwd();

test('existen las siete páginas del proyecto', () => {
  for (const page of pages) assert.ok(fs.existsSync(path.join(root, page)), `Falta ${page}`);
});

test('cada página tiene título, descripción y exactamente un H1', () => {
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), 'utf8');
    assert.match(html, /<title>[^<]+<\/title>/i, `${page}: falta title`);
    assert.match(html, /<meta\s+name="description"\s+content="[^"]+"\s*\/?\s*>/i, `${page}: falta meta description`);
    assert.equal((html.match(/<h1\b/gi) || []).length, 1, `${page}: debe tener un solo H1`);
  }
});

test('todas las imágenes HTML tienen atributo alt', () => {
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), 'utf8');
    for (const tag of html.match(/<img\b[^>]*>/gi) || []) {
      assert.match(tag, /\balt\s*=/i, `${page}: imagen sin alt: ${tag.slice(0,100)}`);
    }
  }
});

test('JSON contiene 12 productos en cuatro categorías', () => {
  const items = JSON.parse(fs.readFileSync(path.join(root,'data/productos.json'),'utf8'));
  assert.equal(items.length, 12);
  assert.equal(new Set(items.map(item => item.category)).size, 4);
  for (const item of items) {
    assert.ok(item.id && item.name && item.category && item.image);
    assert.ok(Number.isFinite(Number(item.price)) && Number(item.price) >= 0);
    assert.ok(fs.existsSync(path.join(root,'assets/img',`${item.image}-480.webp`)));
    assert.ok(fs.existsSync(path.join(root,'assets/img',`${item.image}-960.webp`)));
  }
});

test('sitemap referencia las siete páginas', () => {
  const xml = fs.readFileSync(
    path.join(root, 'sitemap.xml'), 'utf8'
  );

  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(match => match[1]);

  assert.equal(urls.length, 7);

  assert.ok(urls[0].endsWith('/'));

  for (const page of pages.slice(1)) {
    assert.ok(
      urls.some(url => url.endsWith(`/${page}`)),
      `sitemap.xml no incluye ${page}`
    );
  }
});


test('Tailwind CSS compilado localmente se carga', () => {
  for (const page of pages) {
    const html = fs.readFileSync(
      path.join(root, page), 'utf8'
    );

    assert.match(
      html,
      /href="assets\/css\/tailwind\.css"/
    );
  }

  assert.ok(
    fs.existsSync(
      path.join(root, 'assets/css/tailwind.css')
    ),
    'Falta el CSS compilado de Tailwind'
  );

  const allHtml = pages
    .map(page => fs.readFileSync(
      path.join(root, page), 'utf8'
    ))
    .join('\n');

  assert.match(allHtml, /\bflex\b/);
  assert.match(allHtml, /\bitems-center\b/);
  assert.match(allHtml, /\bjustify-between\b/);
});
