const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('existe la documentación obligatoria del proyecto', () => {
  const files = [
    'README.md',
    'docs/01-planificacion.md',
    'docs/02-sitemap-wireframes.md',
    'docs/03-pruebas-funcionales.md',
    'docs/04-accesibilidad-seo-rendimiento.md',
    'docs/05-creditos-y-bitacora-ia.md',
    'docs/06-guion-sustentacion.md',
    'docs/07-checklist-entrega.md'
  ];

  for (const file of files) {
    const fullPath = path.join(process.cwd(), file);
    assert.ok(fs.existsSync(fullPath), `Falta ${file}`);
    assert.ok(fs.statSync(fullPath).size > 0, `${file} está vacío`);
  }
});