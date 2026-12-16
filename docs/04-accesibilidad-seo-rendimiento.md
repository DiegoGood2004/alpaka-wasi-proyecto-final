# Accesibilidad, SEO y rendimiento — Alpaka Wasi

## 1. Resultados Lighthouse móvil

Valores reportados por el equipo tras dos mediciones de Lighthouse móvil. No se adjuntaron los archivos HTML/PDF de las auditorías al repositorio, por lo que deben conservarse como capturas o reportes exportados si el docente los solicita.

| Indicador | Antes | Después |
|---|---:|---:|
| Rendimiento | 72 | 96 |
| Accesibilidad | 95 | 95 |
| Buenas prácticas | 100 | 100 |
| SEO | 100 | 100 |

**Interpretación:** el rendimiento reportado aumentó 24 puntos; los otros indicadores se mantuvieron. La segunda medición mostró además una advertencia relacionada con IndexedDB, por lo que conviene repetirla en una ventana de incógnito y guardar el reporte final.

## 2. Cambios de rendimiento aplicados

- Se sustituyó la carga de Tailwind desde CDN por Tailwind CSS 3.4.17 compilado localmente.
- Se usan imágenes WebP con variantes de tamaño 480 y 960 px.
- Se ajustaron atributos de imágenes responsivas (`srcset`/`sizes`) en recursos revisados.
- El proyecto conserva `npm run build:css` para regenerar el CSS compilado.

**Pendiente de evidencia:** guardar los reportes Lighthouse reales antes y después. Confirmar `loading="lazy"` en imágenes no críticas y que las imágenes principales no se carguen de forma diferida si son críticas para el primer render.

## 3. Auditoría de accesibilidad WAVE

Resultados comunicados por el equipo:

- AIM Score inicial: 4/10.
- AIM Score posterior: 8.2/10.
- Errores generales posteriores: 0 reportados.
- Persistieron errores de contraste: el recuento final comunicado fue de 3 o 4; **revisar WAVE nuevamente para registrar el número exacto**.
- También se reportaron alertas, características, estructura y elementos ARIA que requieren revisión contextual.

Se incorporó un indicador `:focus-visible` y una regla `prefers-reduced-motion` en `assets/css/styles.css`.

**Estado:** mejora documentada, pero la auditoría no debe declararse totalmente corregida mientras persistan observaciones de contraste. Revisar los colores y repetir WAVE o axe antes de marcar R15 como completado.

## 4. SEO

- Las siete páginas cuentan con título, descripción y un único `h1`, comprobado por pruebas automatizadas.
- `sitemap.xml` contiene las siete URL de GitHub Pages.
- `robots.txt` identifica el sitemap publicado.
- Sitio: https://diegood2004.github.io/alpaka-wasi-proyecto-final/

## 5. Pruebas cruzadas

| Comprobación | Estado |
|---|---|
| Google Chrome | Páginas y resoluciones 320, 768 y 1024 px reportadas como comprobadas. |
| Edge o Firefox | Pendiente de prueba y captura. |
| Teclado en menú, acordeón, carrusel y lightbox | Pendiente de prueba completa. |
| Contraste WCAG AA | Pendiente de resolver observaciones restantes. |

No marcar como completada una auditoría hasta adjuntar su evidencia y volver a revisar los errores.
