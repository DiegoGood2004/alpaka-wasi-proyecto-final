# Alpaka Wasi — Proyecto Final de Desarrollo Web I

**Rediseño visual: Andean Premium**

Tienda web académica ficticia de prendas y accesorios inspirados en la fibra de alpaca, ambientada en Puno, Perú.

## 1. Tecnologías utilizadas

- HTML5 semántico.
- CSS3, Flexbox, Grid, variables y media queries.
- Tailwind CSS 3.4.17, compilado localmente mediante CLI.
- JavaScript para interacciones, validaciones y manipulación del DOM.
- JSON para los datos del catálogo.
- Node.js y npm para las herramientas de desarrollo y pruebas.
- Formato WebP para las imágenes optimizadas.

## 2. Requisitos

- Node.js 18 o superior.
- npm.
- Visual Studio Code.
- Extensión Live Server recomendada.

## 3. Instalación y ejecución

### Preparar el proyecto

Abre la carpeta del proyecto en Visual Studio Code y ejecuta:

```bash
npm install
npm run build:css
```

### Iniciar el sitio web

1. Abre `index.html` en Visual Studio Code.
2. Selecciona Open with Live Server.
3. Navega por las siete páginas mediante el menú principal.

No abras el catálogo directamente mediante `file://`, porque el navegador puede bloquear la lectura de `data/productos.json` mediante `fetch()`.

### Comandos disponibles

| Comando | Función |
|---|---|
| `npm run build:css` | Compila y minimiza Tailwind CSS. |
| `npm run watch:css` | Observa cambios en los archivos de estilos. |
| `npm run check` | Comprueba la sintaxis de los scripts JavaScript. |
| `npm test` | Ejecuta las pruebas automatizadas del proyecto. |

## 4. Páginas del sitio

1. `index.html` — Inicio y presentación de la colección.
2. `nosotros.html` — Historia del proyecto y proceso artesanal ilustrativo.
3. `catalogo.html` — Catálogo dinámico de productos.
4. `galeria.html` — Galería editorial con visor ampliado.
5. `testimonios.html` — Carrusel de testimonios ficticios.
6. `faq.html` — Preguntas frecuentes con respuestas desplegables.
7. `contacto.html` — Formulario de demostración.

## 5. Funcionalidades principales

- Catálogo de 12 productos cargados desde `data/productos.json`.
- Cuatro categorías de productos.
- Filtros por categoría y color.
- Búsqueda y ordenamiento.
- Sistema de favoritos con almacenamiento local mediante `localStorage`.
- Guía de tallas con validación de medidas.
- Menú de navegación adaptable.
- Galería con lightbox.
- Carrusel de testimonios.
- Acordeón de preguntas frecuentes.
- Formulario de contacto con validación y respuesta de demostración.

## 6. Diseño visual

El rediseño utiliza una identidad visual denominada Andean Premium.

Paleta principal:

- Verde bosque: `#253D32`.
- Verde salvia: `#788675`.
- Terracota: `#B86A4A`.
- Marfil natural: `#F5F1E9`.
- Cacao: `#292722`.
- Oro envejecido: `#B49A70`.

Tipografías: Cormorant Garamond para encabezados y Nunito para textos generales.

El diseño incluye adaptaciones para escritorio, tabletas y dispositivos móviles.

## 7. Imágenes y recursos gráficos

Las imágenes del proyecto utilizan formato WebP y variantes responsivas de 480 y 960 píxeles cuando están disponibles.

Se emplean atributos `srcset`, `sizes`, dimensiones explícitas y carga diferida cuando corresponde.

Las imágenes son recursos editoriales ilustrativos. Las imágenes generadas mediante inteligencia artificial representan modelos, escenas y productos ficticios; no constituyen fotografías documentales de clientes, artesanos, instalaciones o inventarios reales.

Las imágenes no acreditan la composición ni la autenticidad comercial de ningún producto.

## 8. Pruebas y validación

Para ejecutar las pruebas automatizadas:

```bash
npm run check
npm test
```

La última ejecución de validación del proyecto registró:

- 20 pruebas aprobadas.
- 0 pruebas fallidas.
- Compilación CSS correcta.
- Sintaxis JavaScript correcta.
- Verificación de las siete páginas.
- Comprobación de las rutas de recursos locales.

Las pruebas automatizadas no sustituyen las comprobaciones manuales en navegador.

La documentación de pruebas funcionales se encuentra en `docs/03-pruebas-funcionales.md`.

## 9. Estructura del proyecto

```text
alpaka-wasi/
├── assets/
│   ├── css/
│   ├── js/
│   └── img/
├── data/
│   └── productos.json
├── docs/
├── reports/
├── tests/
├── index.html
├── nosotros.html
├── catalogo.html
├── galeria.html
├── testimonios.html
├── faq.html
├── contacto.html
├── package.json
├── package-lock.json
├── tailwind.config.js
├── sitemap.xml
├── robots.txt
└── README.md
```

## 10. SEO y publicación

Las siete páginas incluyen:

- Título y metadescripción.
- Un encabezado principal H1.
- Idioma español y configuración viewport.
- URL canónica.
- Metadatos Open Graph.
- Metadatos Twitter Card.
- Texto alternativo en las imágenes.

El archivo `sitemap.xml` contiene las siete direcciones del sitio y `robots.txt` referencia el sitemap.

Dirección base configurada para GitHub Pages:

https://diegogood2004.github.io/alpaka-wasi-proyecto-final/

La publicación de modificaciones requiere actualizar el repositorio y comprobar la versión desplegada.

## 11. Limitaciones de la demostración académica

Alpaka Wasi es una empresa ficticia desarrollada con fines educativos.

- Los productos, precios, perfiles y testimonios son de muestra.
- Los rangos de tallas son didácticos y no representan una tabla comercial validada.
- El formulario valida y simula el resultado, pero no envía ni almacena datos.
- El número de WhatsApp está pendiente de configuración con información autorizada.
- No existe una pasarela de pagos ni un sistema real de pedidos.
- La disponibilidad de productos no representa inventario comercial.

## 12. Documentación académica

La carpeta `docs/` contiene:

- Planificación.
- Mapa del sitio y wireframes.
- Pruebas funcionales.
- Accesibilidad, SEO y rendimiento.
- Créditos y bitácora de IA.
- Guion de sustentación.
- Lista de comprobación para la entrega.

La carpeta `reports/` está reservada para evidencias y reportes reales de auditoría. No deben presentarse resultados de Lighthouse, WAVE o axe que no hayan sido ejecutados y documentados.

## 13. Transparencia sobre inteligencia artificial

Se utilizó inteligencia artificial como herramienta de apoyo durante el desarrollo, revisión y generación de recursos visuales.

El equipo debe revisar, comprender y adaptar el código, registrar los prompts y las modificaciones relevantes, y completar la bitácora correspondiente en `docs/05-creditos-y-bitacora-ia.md`.

El historial de Git debe reflejar el trabajo efectivamente realizado. No deben inventarse commits, ramas ni solicitudes de integración.

---

**Alpaka Wasi — Proyecto Final de Desarrollo Web I**

Puno, Perú.
