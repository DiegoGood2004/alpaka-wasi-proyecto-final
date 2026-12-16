const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const products = JSON.parse(
  fs.readFileSync('data/productos.json', 'utf8')
);
const js = fs.readFileSync('assets/js/catalogo.js', 'utf8');

test('los productos tienen identificadores únicos', () => {
  const ids = products.map(item => item.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('los colores tienen formato hexadecimal válido', () => {
  for (const product of products) {
    assert.match(product.colorHex, /^#[0-9a-fA-F]{6}$/);
  }
});

test('el catálogo valida favoritos y evita insertar datos con innerHTML', () => {
  assert.match(js, /Array\.isArray\(parsed\)/);
  assert.match(js, /typeof id === 'string'/);
  assert.match(js, /validIds\.has\(id\)/);
  assert.doesNotMatch(js, /\.innerHTML\s*=/);
});