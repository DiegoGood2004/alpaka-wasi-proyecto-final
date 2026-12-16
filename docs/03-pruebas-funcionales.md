# Matriz de pruebas funcionales — Alpaka Wasi

**Criterio de registro:** solo se marca como aprobado lo que el equipo ya comprobó en el navegador o mediante las pruebas automatizadas. Los casos no confirmados quedan pendientes para no declarar resultados ficticios.

| ID | Módulo | Prueba | Resultado esperado | Estado / evidencia disponible |
|---|---|---|---|---|
| PF-01 | Navegación | Recorrer los enlaces de las siete páginas | Cada enlace abre la página correcta | **Aprobado** — recorrido de las siete páginas en Chrome, reportado por el equipo. |
| PF-02 | Menú móvil | Abrir/cerrar el menú y navegar | El menú cambia `aria-expanded` y se cierra al navegar | Pendiente de prueba específica. |
| PF-03 | Catálogo | Cargar catálogo por `fetch` | Aparecen 12 productos | **Aprobado** — se verificaron 12 productos en el catálogo. |
| PF-04 | Filtro | Filtrar por categoría | Muestra solo productos de la categoría elegida | **Aprobado** — filtro comprobado por el equipo. |
| PF-05 | Filtro | Filtrar por color | Muestra solo productos del color elegido | **Aprobado** — filtro comprobado por el equipo. |
| PF-06 | Búsqueda | Buscar un producto, por ejemplo «chalina» | Se muestran coincidencias | **Aprobado** — búsqueda comprobada por el equipo. |
| PF-07 | Ordenamiento | Ordenar por precio ascendente y descendente | El orden coincide con los precios | Pendiente de prueba específica. |
| PF-08 | Favoritos | Marcar y desmarcar productos | Estado y contador se actualizan | **Aprobado** — agregar y quitar favoritos comprobado. |
| PF-09 | Persistencia | Recargar después de guardar un favorito | El favorito permanece en el mismo navegador | **Aprobado** — persistencia comprobada. |
| PF-10 | Favoritos | Vaciar la lista | Lista vacía y contador en cero | **Aprobado** — vaciado de lista comprobado. |
| PF-11 | Tallas | Probar límites y rangos de S, M, L y XL | Sugiere la talla del rango correspondiente | **Aprobado en pruebas automatizadas** — casos de rangos ejecutados por `npm test`; demostrar también en navegador. |
| PF-12 | Tallas | Probar medidas no válidas o fuera de rango | Rechaza entradas inválidas e informa fuera de rango | **Aprobado en pruebas automatizadas** — validaciones ejecutadas por `npm test`. |
| PF-13 | Galería | Abrir imagen y cerrar con Escape | Lightbox abre y se cierra | Pendiente de prueba específica. |
| PF-14 | FAQ | Abrir preguntas consecutivas | Acordeón muestra el comportamiento definido | Pendiente de prueba específica. |
| PF-15 | Testimonios | Usar anterior, siguiente y controles | Cambia el testimonio activo | Pendiente de prueba específica. |
| PF-16 | Contacto | Enviar formulario vacío | El navegador señala campos obligatorios | Pendiente de prueba específica. |
| PF-17 | Contacto | Enviar datos ficticios válidos | Muestra confirmación simulada sin transmitir datos | Pendiente de prueba específica. |
| PF-18 | Responsive | Revisar 320, 768 y 1024 px | Sin desbordamiento horizontal | **Aprobado** — tres anchos comprobados en Chrome, reportado por el equipo. |

## Pruebas automatizadas

Ejecución reportada desde la raíz del proyecto:

- `npm run build:css`: compilación correcta.
- `npm run check`: sin errores de sintaxis JavaScript.
- `npm test`: 10 pruebas aprobadas, 0 fallidas.

Las pruebas automatizadas cubren la estructura de las siete páginas, metadatos básicos, atributos `alt`, catálogo JSON, sitemap, carga local de Tailwind y lógica de la guía de tallas. No sustituyen las pruebas manuales de PF-02, PF-07 y PF-13 a PF-17.

## Datos para completar la ficha de pruebas cruzadas

| Navegador | Resoluciones | Estado |
|---|---|---|
| Google Chrome | 320, 768 y 1024 px | Comprobado por el equipo. |
| Microsoft Edge o Firefox | 320, 768 y 1024 px | **Pendiente** — ejecutar al menos una segunda prueba de navegador. |

Registrar fecha, navegador, resolución y capturas reales antes de marcar los casos pendientes como aprobados.

## Pruebas automatizadas adicionales

El proyecto utiliza Node.js y el módulo `node:test`.

Para ejecutar las pruebas desde la raíz:

```bash
npm test
npm run check
@'

## Ejecución de pruebas automatizadas

Comandos:
- npm test
- npm run check

Las pruebas cubren estructura HTML, catálogo JSON, SEO, formulario, accesibilidad y guía de tallas.

