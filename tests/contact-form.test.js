const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('contacto.html', 'utf8');
const js = fs.readFileSync('assets/js/main.js', 'utf8');

test('el formulario contiene todos los campos obligatorios', () => {
  for (const name of ['name', 'email', 'phone', 'location', 'product', 'size']) {
    assert.match(html, new RegExp(`name="${name}"[^>]*required`));
  }
});

test('el formulario valida y comunica el resultado accesiblemente', () => {
  assert.match(html, /type="email"/);
  assert.match(html, /type="tel"/);
  assert.match(html, /id="form-feedback" role="status" aria-live="polite"/);
  assert.match(js, /checkValidity\(\)/);
  assert.match(js, /phonePattern/);
  assert.match(js, /no se enviaron ni guardaron tus datos/i);
});