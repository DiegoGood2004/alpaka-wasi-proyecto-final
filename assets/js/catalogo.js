/* Alpaka Wasi · catálogo dinámico, filtros, ordenamiento y favoritos */
(() => {
  'use strict';
  const grid = document.querySelector('#product-grid');
  if (!grid) return;

  const categoryFilter = document.querySelector('#filter-category');
  const colorFilter = document.querySelector('#filter-color');
  const searchInput = document.querySelector('#search-products');
  const sortSelect = document.querySelector('#sort-products');
  const countLabel = document.querySelector('#product-count');
  const message = document.querySelector('#catalog-message');
  const favoriteCount = document.querySelector('#favorite-count');
  const favoritesToggle = document.querySelector('#toggle-favorites');
  const clearFiltersButton = document.querySelector('#clear-filters');
  const clearFavoritesButton = document.querySelector('#clear-favorites');
  const STORAGE_KEY = 'alpakaWasi.favorites.v1';
  let products = [];
  let favorites = readFavorites();
  let onlyFavorites = false;

  const requestedCategory = new URLSearchParams(window.location.search).get('categoria');
  if (requestedCategory && [...categoryFilter.options].some((option) => option.value === requestedCategory || option.textContent === requestedCategory)) {
    categoryFilter.value = requestedCategory;
  }

  function readFavorites() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (!Array.isArray(parsed)) return [];
      return [...new Set(parsed.filter((id) => typeof id === 'string' && /^[a-z0-9-]{3,50}$/.test(id)))];
    } catch (error) {
      console.warn('No se pudo leer la lista de favoritos; se inicia una lista vacía.', error);
      return [];
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      message.textContent = 'No se pudo guardar en este navegador. Revisa su configuración de almacenamiento.';
    }
    updateFavoriteCount();
  }

  function updateFavoriteCount() {
    favoriteCount.textContent = String(favorites.length);
    favoritesToggle.setAttribute('aria-pressed', String(onlyFavorites));
    favoritesToggle.classList.toggle('is-selected', onlyFavorites);
    clearFavoritesButton.disabled = favorites.length === 0;
  }

  function create(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function productCard(product) {
    const article = create('article', 'product-card');
    const imageWrap = create('div', 'product-image-wrap');
    const img = document.createElement('img');
    img.src = `assets/img/${product.image}-480.webp`;
    img.srcset = `assets/img/${product.image}-480.webp 480w, assets/img/${product.image}-960.webp 960w`;
    img.sizes = '(max-width: 370px) 88vw, (max-width: 600px) 42vw, (max-width: 850px) 44vw, (max-width: 1100px) 30vw, 28vw';
    img.alt = `Ilustración de ${product.name.toLowerCase()}`;
    img.loading = 'lazy';
    img.width = 480;
    img.height = 600;
    imageWrap.append(img);

    const favoriteButton = create('button', 'favorite-button');
    const isFavorite = favorites.includes(product.id);
    favoriteButton.type = 'button';
    favoriteButton.textContent = isFavorite ? '♥' : '♡';
    favoriteButton.setAttribute('aria-pressed', String(isFavorite));
    favoriteButton.setAttribute('aria-label', `${isFavorite ? 'Quitar de' : 'Agregar a'} favoritos: ${product.name}`);
    favoriteButton.addEventListener('click', () => {
      favorites = favorites.includes(product.id)
        ? favorites.filter((id) => id !== product.id)
        : [...favorites, product.id];
      saveFavorites();
      renderProducts();
    });
    imageWrap.append(favoriteButton);
    if (product.featured) imageWrap.append(create('span', 'product-badge', 'Selección'));

    const details = create('div', 'product-card-details');
    const category = create('span', 'product-category', product.category.toUpperCase());
    const title = create('h3', '', product.name);
    const description = create('p', 'product-description', product.description);
    const bottom = create('div', 'product-card-bottom');
    const color = create('span', 'product-color');
    const swatch = create('i');
    swatch.style.backgroundColor = product.colorHex;
    swatch.setAttribute('aria-hidden', 'true');
    color.append(swatch, document.createTextNode(product.color));
    const price = create('strong', 'product-price', `S/ ${Number(product.price).toFixed(2)}`);
    bottom.append(color, price);
    details.append(category, title, description, bottom);
    article.append(imageWrap, details);
    return article;
  }

  function renderProducts() {
    const category = categoryFilter.value;
    const color = colorFilter.value;
    const term = searchInput.value.trim().toLocaleLowerCase('es');
    const filtered = products.filter((product) => {
      const matchesCategory = !category || product.category === category;
      const matchesColor = !color || product.color === color;
      const matchesTerm = !term || `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase('es').includes(term);
      const matchesFavorite = !onlyFavorites || favorites.includes(product.id);
      return matchesCategory && matchesColor && matchesTerm && matchesFavorite;
    });

    const sortMode = sortSelect.value;
    if (sortMode === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    if (sortMode === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    if (sortMode === 'name-asc') filtered.sort((a, b) => a.name.localeCompare(b.name, 'es'));
    if (sortMode === 'featured') filtered.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

    grid.replaceChildren(...filtered.map(productCard));
    countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? 'prenda encontrada' : 'prendas encontradas'}`;
    message.textContent = filtered.length
      ? ''
      : (onlyFavorites
        ? 'No hay prendas favoritas que coincidan. Marca el corazón de una prenda para guardarla o limpia los filtros.'
        : 'No encontramos prendas con esos filtros. Prueba otra combinación.');
    updateFavoriteCount();
  }

  categoryFilter.addEventListener('change', renderProducts);
  colorFilter.addEventListener('change', renderProducts);
  searchInput.addEventListener('input', renderProducts);
  sortSelect.addEventListener('change', renderProducts);

  clearFiltersButton.addEventListener('click', () => {
    categoryFilter.value = '';
    colorFilter.value = '';
    searchInput.value = '';
    sortSelect.value = 'featured';
    onlyFavorites = false;
    renderProducts();
  });

  favoritesToggle.addEventListener('click', () => {
    onlyFavorites = !onlyFavorites;
    renderProducts();
  });

  clearFavoritesButton.addEventListener('click', () => {
    if (!favorites.length) return;
    favorites = [];
    saveFavorites();
    renderProducts();
    message.textContent = 'La lista de favoritos se ha vaciado.';
  });

  // Presentación de la recomendación separada de la lógica de cálculo.
  const sizeForm = document.querySelector('#size-form');
  const sizeOutput = document.querySelector('#size-result');
  sizeForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const chestInput = document.querySelector('#chest-measure');
    const result = window.AlpakaWasiTallas.recommendSize(chestInput.value);
    sizeOutput.replaceChildren();
    if (!result.ok) {
      sizeOutput.append(create('span', 'result-icon', '!'), create('p', '', result.message));
      return;
    }
    sizeOutput.append(
      create('span', 'result-icon', '✳'),
      create('p', '', `Tu talla sugerida es ${result.size}.`),
      create('small', '', `Rango de referencia: ${result.min}–${result.max} cm. Confirma las medidas con la ficha de cada prenda.`)
    );
  });

  fetch('data/productos.json')
    .then((response) => {
      if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => {
      if (!Array.isArray(data)) throw new TypeError('El catálogo no tiene el formato esperado.');
      products = data.filter((item) => item
        && typeof item.id === 'string'
        && /^[a-z0-9-]{3,50}$/.test(item.id)
        && typeof item.name === 'string'
        && typeof item.category === 'string'
        && typeof item.color === 'string'
        && Number.isFinite(Number(item.price))
        && Number(item.price) >= 0
        && typeof item.image === 'string'
        && /^[a-z0-9-]+$/.test(item.image)
        && typeof item.description === 'string');
      const validIds = new Set(products.map((item) => item.id));
      favorites = favorites.filter((id) => validIds.has(id));
      saveFavorites();
      renderProducts();
    })
    .catch((error) => {
      console.error('No se pudo cargar productos.json:', error);
      countLabel.textContent = 'Catálogo no disponible';
      message.textContent = 'No fue posible cargar los productos. Abre el proyecto mediante Live Server o un servidor local para permitir fetch().';
    });
})();
