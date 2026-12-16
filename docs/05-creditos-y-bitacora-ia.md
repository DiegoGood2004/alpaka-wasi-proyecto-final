# Créditos, transparencia y bitácora de IA — Alpaka Wasi

## Naturaleza del proyecto

Alpaka Wasi es una empresa ficticia de prendas de alpaca ubicada en Puno. Los productos, precios, personajes y testimonios son recursos académicos ficticios. Los testimonios deben permanecer rotulados como «testimonio de ejemplo (ficticio)».

## Declaración de uso de IA

Durante el desarrollo se utilizó un asistente de IA como apoyo para planificar la estructura, proponer y revisar fragmentos de HTML/CSS/JavaScript, resolver problemas de configuración, mejorar la documentación y organizar las pruebas. El equipo revisó los cambios, ejecutó la compilación y las pruebas automatizadas y comprobó las funciones principales en el navegador. La responsabilidad del código y de la entrega corresponde al estudiante/equipo.

Los prompts de la siguiente tabla son **resúmenes del trabajo realizado**, no transcripciones literales completas. Si el docente exige prompts textuales, deben recuperarse del historial original.

## Bitácora de IA

| N.° | Prompt o tarea (resumen) | Resultado propuesto por IA | Verificación humana / corrección |
|---:|---|---|---|
| 1 | Planificar un sitio de siete páginas para Alpaka Wasi conforme a la ficha del Proyecto 6. | Estructura de navegación, secciones, identidad visual y contenido. | Se contrastó la estructura con la ficha asignada: siete páginas, negocio ficticio en Puno y paleta indicada. |
| 2 | Apoyar la implementación de HTML semántico, Tailwind CSS y diseño responsivo. | Fragmentos de interfaz, estilos y organización de recursos. | Se recorrieron las siete páginas en Chrome y se revisaron 320, 768 y 1024 px. Las pruebas de proyecto verifican títulos, descripciones, H1 y `alt`. |
| 3 | Implementar catálogo desde JSON, filtros, favoritos persistentes y guía de tallas. | Lógica de carga, filtros, almacenamiento local y recomendación de talla. | Se probaron 12 productos, filtros, búsqueda, favoritos y persistencia. `npm test` aprobó los casos automatizados de talla. |
| 4 | Diagnosticar errores de compilación, Git/GitHub, SEO, rendimiento y documentación. | Pasos de corrección, comandos y textos de documentación. | Se ejecutaron `npm run build:css`, `npm run check` y `npm test` (10/10). Se publicaron el repositorio y GitHub Pages. Las observaciones de contraste y pruebas cruzadas siguen pendientes. |

## Créditos de recursos visuales y tipográficos

| Recurso | Procedencia conocida | Acción antes de la entrega |
|---|---|---|
| Archivos SVG de `assets/img/src/` | Archivos fuente locales incluidos en el proyecto. | Confirmar si fueron dibujados por el equipo o generados con IA y declarar la procedencia exacta. No atribuir autoría no comprobada. |
| Imágenes WebP de `assets/img/` | Versiones WebP locales preparadas a partir de recursos del proyecto. | Verificar su correspondencia con los SVG de origen. |
| Cormorant Garamond y Nunito | Google Fonts. | Incluir la atribución/licencia de cada familia según la ficha oficial de Google Fonts. |

**Pendiente crítico:** confirmar el origen y la licencia de cada imagen y registrar los créditos en el informe. La guía del curso exige citar fuente y licencia de las imágenes en el informe y en una sección de créditos. No declarar que todos los recursos son propios si no se puede comprobar.
