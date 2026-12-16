/* Alpaka Wasi · funciones compartidas y accesibles */
(() => {
  'use strict';
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
      nav.classList.toggle('nav-open', !isOpen);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
      nav.classList.remove('nav-open');
    }));
  }
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  // Acordeón de preguntas frecuentes: una respuesta abierta a la vez.
  const faqButtons = [...document.querySelectorAll('.faq-question')];
  faqButtons.forEach((button) => button.addEventListener('click', () => {
    const wasOpen = button.getAttribute('aria-expanded') === 'true';
    faqButtons.forEach((item) => {
      item.setAttribute('aria-expanded', 'false');
      const panel = item.closest('.faq-item')?.querySelector('.faq-answer');
      if (panel) panel.hidden = true;
    });
    button.setAttribute('aria-expanded', String(!wasOpen));
    const panel = button.closest('.faq-item')?.querySelector('.faq-answer');
    if (panel) panel.hidden = wasOpen;
  }));

  // Carrusel manual, sin reproducción automática.
  const quoteCards = [...document.querySelectorAll('.quote-card')];
  const dots = [...document.querySelectorAll('[data-quote-index]')];
  let quoteIndex = 0;
  const showQuote = (index) => {
    if (!quoteCards.length) return;
    quoteIndex = (index + quoteCards.length) % quoteCards.length;
    quoteCards.forEach((card, i) => {
      card.hidden = i !== quoteIndex;
      card.setAttribute('aria-hidden', String(i !== quoteIndex));
    });
    dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === quoteIndex)));
  };
  document.querySelector('#quote-prev')?.addEventListener('click', () => showQuote(quoteIndex - 1));
  document.querySelector('#quote-next')?.addEventListener('click', () => showQuote(quoteIndex + 1));
  dots.forEach((dot) => dot.addEventListener('click', () => showQuote(Number(dot.dataset.quoteIndex))));

  // Lightbox nativo: conserva controles de teclado y Escape del elemento dialog.
  const dialog = document.querySelector('#lightbox');
  if (dialog) {
    const image = document.querySelector('#lightbox-image');
    const title = document.querySelector('#lightbox-title');
    const description = document.querySelector('#lightbox-description');
    document.querySelectorAll('[data-lightbox]').forEach((button) => button.addEventListener('click', () => {
      image.src = button.dataset.lightbox;
      image.alt = button.querySelector('img')?.alt || button.dataset.title || 'Imagen de la galería';
      title.textContent = button.dataset.title || '';
      description.textContent = button.dataset.description || '';
      if (typeof dialog.showModal === 'function') dialog.showModal();
    }));
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  // Formulario de contacto: solo valida y simula el envío, no transmite datos.
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    const feedback = document.querySelector('#form-feedback');
    const phonePattern = /^(?:9\d{8}|\+[1-9]\d{7,14})$/;
    const showError = (name, message) => {
      const output = contactForm.querySelector(`[data-error="${name}"]`);
      if (output) output.textContent = message;
    };
    contactForm.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', () => showError(field.name, ''));
      field.addEventListener('change', () => showError(field.name, ''));
    });
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      feedback.textContent = '';
      const data = new FormData(contactForm);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const location = String(data.get('location') || '').trim();
      const requiredFields = ['name','email','phone','location','product','size'];
      requiredFields.forEach((key) => showError(key, ''));
      let valid = true;
      const emailInput = contactForm.elements.namedItem('email');
      if (name.length < 3) { showError('name', 'Escribe al menos 3 caracteres.'); valid = false; }
      if (!emailInput.checkValidity()) { showError('email', 'Ingresa un correo con formato válido.'); valid = false; }
      if (!phonePattern.test(phone)) { showError('phone', 'Usa 9 dígitos que empiecen con 9 o un número internacional con +.'); valid = false; }
      if (location.length < 2) { showError('location', 'Indica país o ciudad.'); valid = false; }
      for (const key of ['product','size']) {
        if (!String(data.get(key) || '').trim()) { showError(key, 'Selecciona una opción.'); valid = false; }
      }
      const consent = contactForm.elements.namedItem('demo-confirm');
      showError('demo-confirm', consent.checked ? '' : 'Confirma que estás usando datos ficticios.');
      if (!consent.checked) valid = false;
      if (!valid) {
        feedback.textContent = 'Revisa los campos indicados antes de continuar.';
        feedback.classList.remove('is-success');
        contactForm.querySelector('.field-error:not(:empty)')?.previousElementSibling?.focus?.();
        return;
      }
      feedback.textContent = '¡Formulario validado! Esta es una demostración: no se enviaron ni guardaron tus datos.';
      feedback.classList.add('is-success');
      contactForm.reset();
    });
  }

  // WhatsApp: el contacto se activa únicamente cuando el equipo añade un número autorizado.
  const whatsappNumber = ''; // Formato internacional sin +. No inventar un número.
  const waLink = document.querySelector('#whatsapp-link');
  const waStatus = document.querySelector('#whatsapp-status');
  if (waLink && whatsappNumber && /^\d{8,15}$/.test(whatsappNumber)) {
    waLink.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola, quisiera información sobre Alpaka Wasi.')}`;
    waLink.hidden = false;
    if (waStatus) waStatus.textContent = 'Canal disponible para consultas.';
  }
})();
