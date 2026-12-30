// Comportamiento propio de version-2.html. Se carga después de main.js.
(() => {
  'use strict';

  const $ = (selector) => document.querySelector(selector);
  const texts = TRANSLATIONS[document.documentElement.lang === 'en' ? 'en' : 'es'];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Fondo claro u oscuro: se recuerda para la próxima visita y para el otro idioma. */
  const page = document.documentElement;
  const themeButton = $('.theme');
  function setTheme(light) {
    if (light) page.dataset.theme = 'light';
    else delete page.dataset.theme;
    themeButton.setAttribute('aria-label', texts[light ? 'v2.theme.dark' : 'v2.theme.light']);
    $('meta[name="theme-color"]').content = light ? '#F0F4F7' : '#0C1A25';
  }
  themeButton.addEventListener('click', () => {
    const light = page.dataset.theme !== 'light';
    setTheme(light);
    try { localStorage.setItem('fondo', light ? 'claro' : 'oscuro'); } catch { /* Navegación privada: solo dura esta visita. */ }
  });
  setTheme(page.dataset.theme === 'light');

  /* Formulario en ventana. Sin JavaScript, el botón abre WhatsApp directamente. */
  const booking = $('#agenda');
  $('[data-book]').addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    booking.showModal();
    $('#nombre').focus();
  });
  $('.booking__close').addEventListener('click', () => booking.close());
  // El aviso de privacidad se abre desde el formulario: queda encima y al cerrarlo se vuelve a él.

  /* Carrusel de trabajos */
  const list = $('#galeria');
  const slides = [...list.children];
  const dots = $('.slides__dots');
  let current = 0;
  function show(index) {
    const total = slides.length;
    current = (index + total) % total;
    slides.forEach((slide, i) => {
      let offset = (i - current + total) % total;
      if (offset > total / 2) offset -= total;
      const distance = Math.abs(offset);
      slide.style.setProperty('--offset', offset);
      slide.style.setProperty('--distance', Math.min(distance, 2));
      slide.classList.toggle('is-far', distance > 2);
      slide.classList.toggle('is-current', distance === 0);
      slide.inert = distance !== 0;
    });
    [...dots.children].forEach((dot, i) => {
      if (i === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `${texts['v2.work.go']} ${i + 1}`);
    dot.addEventListener('click', () => show(i));
    dots.append(dot);
  });
  document.querySelectorAll('[data-step]').forEach((button) => button.addEventListener('click', () => show(current + Number(button.dataset.step))));
  if (slides.length) show(0);
  $('.slides__controls').hidden = slides.length < 2;

  // Deslizar con el dedo, salvo sobre el control de antes y después.
  let startX = null;
  list.addEventListener('touchstart', (event) => {
    startX = event.touches.length === 1 && !event.target.closest('.compare') ? event.touches[0].clientX : null;
  }, { passive: true });
  list.addEventListener('touchend', (event) => {
    if (startX === null) return;
    const distance = event.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(distance) > 45) show(current + (distance > 0 ? -1 : 1));
  });

  if (calm) return;

  /* El dibujo de Cartagena avanza con el desplazamiento */
  const city = $('.city');
  let waiting = false;
  function draw() {
    waiting = false;
    const progress = (innerHeight - city.getBoundingClientRect().top) / (innerHeight * 0.85);
    city.style.setProperty('--p', Math.min(1, Math.max(0, progress)).toFixed(3));
  }
  const queue = () => {
    if (!waiting) requestAnimationFrame(draw);
    waiting = true;
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  draw();

  /* Cada sección aparece al llegar a ella */
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-seen');
    observer.unobserve(entry.target);
  }), { rootMargin: '0px 0px -12% 0px' });
  // El mapa queda fuera: un iframe dentro de un bloque animado puede salir en blanco en algunos teléfonos.
  document.querySelectorAll('.band:not(#contacto)').forEach((section) => {
    section.classList.add('will-reveal');
    observer.observe(section);
  });
})();
