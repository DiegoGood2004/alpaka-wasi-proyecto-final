// Pruebas unitarias de la lógica pura de tallas (sin DOM ni librerías externas).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('assets/js/tallas.js', 'utf8');
const context = { window: {} };
vm.runInNewContext(source, context);
const recommendSize = context.window.AlpakaWasiTallas.recommendSize;

test('recomienda S en el límite inferior y superior', () => {
  assert.equal(recommendSize(84).size, 'S');
  assert.equal(recommendSize(92).size, 'S');
});
test('recomienda M, L y XL en sus rangos', () => {
  assert.equal(recommendSize(96).size, 'M');
  assert.equal(recommendSize(104).size, 'L');
  assert.equal(recommendSize(112).size, 'XL');
});
test('rechaza valores no enteros y fuera de validación', () => {
  assert.equal(recommendSize('abc').code, 'INVALID');
  assert.equal(recommendSize(95.5).code, 'INVALID');
  assert.equal(recommendSize(49).code, 'INVALID');
  assert.equal(recommendSize(161).code, 'INVALID');
});
test('informa cuando una medida válida no coincide con los rangos de muestra', () => {
  assert.equal(recommendSize(80).code, 'OUT_OF_RANGE');
  assert.equal(recommendSize(120).code, 'OUT_OF_RANGE');
});
