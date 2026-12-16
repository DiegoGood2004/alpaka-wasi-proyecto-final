# Alpaka Wasi · Proyecto Final de Desarrollo Web I

Tienda web académica ficticia de prendas de alpaca, ambientada en Puno, Perú.

## Tecnologías
- HTML5 semántico.
- CSS3 con Flexbox, Grid, variables y media queries.
- Tailwind CSS 3.4.17 compilado localmente mediante CLI.
- JavaScript para DOM, validaciones, componentes y almacenamiento local.
- JSON leído con `fetch()` para el catálogo.

## Requisitos
- Node.js 18 o superior (solo para ejecutar las pruebas unitarias incluidas).
- Visual Studio Code y Live Server (recomendado para servir los archivos).
- Conexión a Internet para cargar Google Fonts.

## Ejecutar el sitio
1. Descomprimir la carpeta `alpaka-wasi`.
2. Abrir esa carpeta en Visual Studio Code.
3. Iniciar `index.html` con Live Server.
4. Navegar por las siete páginas desde el menú.

No abrir el catálogo directamente como `file://`: el navegador puede bloquear `fetch('data/productos.json')`. Utilizar un servidor local.

## Páginas
1. `index.html` — Inicio.
2. `nosotros.html` — Empresa y proceso.
3. `catalogo.html` — Catálogo dinámico, filtros, ordenamiento, favoritos y guía de tallas.
4. `galeria.html` — Ocho imágenes y lightbox.
5. `testimonios.html` — Carrusel de testimonios ficticios.
6. `faq.html` — Acordeón con seis preguntas.
7. `contacto.html` — Formulario de demostración.

## Funcionalidades principales
- Catálogo de 12 productos desde `data/productos.json` usando `fetch()`.
- Filtros por categoría y color, búsqueda y ordenamiento.
- Favoritos persistentes mediante `localStorage`, con eliminación individual y vaciado total.
- Guía de tallas implementada en `assets/js/tallas.js`, con lógica pura separada del DOM.
- Menú adaptable, acordeón, carrusel manual, lightbox y formulario validado.

## Ejecutar pruebas unitarias
Desde la carpeta del proyecto:

```bash
npm test
npm run check
```

Las pruebas unitarias verifican los rangos de la función pura de tallas. No sustituyen las pruebas de navegador indicadas en `docs/03-pruebas-funcionales.md`.

## Estructura
```text
alpaka-wasi/
├── assets/css/        # Estilos propios
├── assets/js/         # Scripts compartidos, catálogo y tallas
├── assets/img/        # SVG de origen y WebP responsivos
├── data/              # productos.json
├── docs/              # Planificación, wireframes y evidencias
├── tests/             # Pruebas unitarias de tallas
├── reports/           # Reservado para reportes reales
├── index.html ...     # Siete páginas
├── sitemap.xml
├── robots.txt
├── package.json
└── README.md
```

## Datos y límites
La empresa, precios, productos, perfiles y testimonios son ficticios y de uso académico. Los rangos de tallas son una tabla didáctica de muestra y no deben presentarse como recomendación comercial validada. El formulario no envía ni almacena información. El botón de WhatsApp queda pendiente de un número autorizado; no se inventó uno.

## Antes de publicar
- Verificar que sitemap.xml y robots.txt apunten a la URL pública de GitHub Pages:
  https://diegogood2004.github.io/alpaka-wasi-proyecto-final/
- Revisar licencias y completar `docs/05-creditos-y-bitacora-ia.md`.
- Ejecutar y registrar la matriz de pruebas.
- Generar reportes reales de Lighthouse antes y después.
- Ejecutar WAVE o axe y documentar las correcciones.
- Comprobar dos navegadores y tres resoluciones.
- Crear el historial Git real (15 o más commits, dos ramas y dos pull requests).

## Transparencia sobre IA
Se utilizó IA como apoyo para estructura, revisión y documentación. El equipo debe verificar, comprender y adaptar el código, registrar los prompts, correcciones y fuentes, y declarar su uso en el informe y README.

## SEO
- Las siete páginas incluyen títulos y metadescripciones.
- `sitemap.xml` contiene las URL públicas de las siete páginas.
- `robots.txt` permite el rastreo e identifica la ubicación del sitemap.
- Sitio publicado mediante GitHub Pages:
  https://diegogood2004.github.io/alpaka-wasi-proyecto-final/
## Instalación y ejecución

### Requisitos
- Node.js
- Visual Studio Code
- Extensión Live Server (recomendada)

### Preparar el proyecto

Instalar las dependencias:

```bash
npm install
npm run build:css