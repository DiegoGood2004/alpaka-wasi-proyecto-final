# Lista de verificación de accesibilidad, SEO y rendimiento

## Accesibilidad (R15 / C9)
- [ ] Ejecutar WAVE o axe en las siete páginas.
- [ ] Corregir todos los errores detectados y revisar advertencias.
- [ ] Verificar contraste de texto y controles conforme a WCAG AA.
- [ ] Navegar por todos los componentes usando solo teclado.
- [ ] Confirmar foco visible y orden lógico.
- [ ] Verificar nombre accesible de botones e inputs.
- [ ] Confirmar que `aria-expanded`, `aria-pressed` y `aria-live` reflejen el estado real.
- [ ] Volver a ejecutar la auditoría tras las correcciones.

## SEO y rendimiento (R14 / C8)
- [ ] Confirmar título y meta descripción únicos en las siete páginas.
- [ ] Reemplazar el dominio de ejemplo en `sitemap.xml` y `robots.txt` tras publicar.
- [ ] Confirmar que cada página importante sea enlazable desde navegación interna.
- [ ] Revisar textos alternativos descriptivos.
- [ ] Medir Lighthouse móvil y escritorio antes de optimizar.
- [ ] Optimizar imágenes y revisar `srcset`, `sizes`, dimensiones y `loading`.
- [ ] Repetir Lighthouse y conservar los reportes reales antes/después.

## Pruebas cruzadas (R16 / C10)
- [ ] Chrome actualizado.
- [ ] Segundo navegador (Firefox o Edge).
- [ ] 320 px, 768 px y 1024 px.
- [ ] Comprobar enlaces, imágenes, carga JSON, formularios y navegación.
- [ ] Registrar fecha, navegador, resolución, resultado y observaciones.

Los resultados y puntuaciones deben completarse únicamente después de realizar las pruebas.
## Resultados obtenidos en el proyecto

### Lighthouse móvil

| Indicador | Antes | Después |
|---|---:|---:|
| Rendimiento | 72 | 96 |
| Accesibilidad | 95 | 95 |
| Buenas prácticas | 100 | 100 |
| SEO | 100 | 100 |

Resultados registrados a partir de las mediciones realizadas por el equipo.

### WAVE
- AIM Score final reportado: 8.2/10.
- No se reportaron errores generales.
- Persistieron observaciones de contraste y alertas pendientes de revisión.

### Responsive
Se comprobó el sitio en 320 px, 768 px y 1024 px.
No se observó desbordamiento horizontal.

### Pendientes
- Revisar los contrastes restantes.
- Adjuntar capturas de las auditorías.
- Completar pruebas en un segundo navegador.