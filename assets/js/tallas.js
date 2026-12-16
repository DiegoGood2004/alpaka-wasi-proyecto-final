/* Alpaka Wasi · lógica pura de recomendación de tallas
 * Tabla ilustrativa para el proyecto académico; no es una tabla comercial validada.
 */
(() => {
  'use strict';
  const SIZE_RANGES = Object.freeze([
    Object.freeze({ size: 'S', min: 84, max: 92 }),
    Object.freeze({ size: 'M', min: 93, max: 100 }),
    Object.freeze({ size: 'L', min: 101, max: 108 }),
    Object.freeze({ size: 'XL', min: 109, max: 116 })
  ]);

  function recommendSize(measurement) {
    const chest = Number(measurement);
    if (!Number.isFinite(chest) || !Number.isInteger(chest) || chest < 50 || chest > 160) {
      return { ok: false, code: 'INVALID', message: 'Ingresa un número entero entre 50 y 160 cm.' };
    }
    const range = SIZE_RANGES.find((item) => chest >= item.min && chest <= item.max);
    if (!range) {
      return { ok: false, code: 'OUT_OF_RANGE', message: 'La medida está fuera de los rangos de muestra. Consulta con la tienda.' };
    }
    return { ok: true, code: 'MATCH', size: range.size, min: range.min, max: range.max };
  }

  // API pequeña y comprobable; no depende del DOM ni del almacenamiento del navegador.
  window.AlpakaWasiTallas = Object.freeze({ recommendSize, ranges: SIZE_RANGES });
})();
