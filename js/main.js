(() => {
  'use strict';

  const WHATSAPP = '573011273406';
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  // Cada idioma tiene su propia página: index.html y en/index.html.
  const lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  const root = lang === 'en' ? '../' : '';
  let filter = 'todos';
  const t = (key) => TRANSLATIONS[lang][key] ?? key;
  const whatsappUrl = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

  /* Menú */
  const menu = $('#menu');
  const menuButton = $('.menu-button');
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open'));
  }
  // version-2.html no tiene menú.
  if (menu) {
    menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
    menu.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        menuButton.focus();
      }
    });
    setMenu(false);
  }

  /* Desplazamiento suave: la duración crece con la distancia, entre 0,8 y 1,8 s. */
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let scrollId = 0;
  function scrollToSection(section) {
    const id = ++scrollId;
    const start = scrollY;
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    // Se recalcula en cada cuadro por si una imagen cambia el alto de la página.
    const target = () => Math.max(0, Math.min(
      section.getBoundingClientRect().top + scrollY - offset,
      document.documentElement.scrollHeight - innerHeight
    ));
    const duration = Math.min(1800, 800 + Math.abs(target() - start) * 0.25);
    const ease = (x) => (1 - Math.cos(Math.PI * x)) / 2;
    let begin = null;
    function step(now) {
      if (id !== scrollId) return;
      begin ??= now;
      const progress = Math.min(1, (now - begin) / duration);
      scrollTo({ top: start + (target() - start) * ease(progress), behavior: 'instant' });
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  // Si la persona toca o mueve la página, la animación se detiene.
  ['wheel', 'touchstart', 'keydown'].forEach((type) => addEventListener(type, () => { scrollId += 1; }, { passive: true }));
  $$('a[href^="#"]:not(.skip-link)').forEach((link) => link.addEventListener('click', (event) => {
    const section = $(link.getAttribute('href'));
    if (!section || reducedMotion.matches || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    history.pushState(null, '', link.getAttribute('href'));
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    scrollToSection(section);
  }));

  /* Galería */
  const gallery = $('#galeria');
  const failed = new Set();
  const hasPhoto = (work) => Boolean(work.foto) && !failed.has(work);
  const visibleWorks = () => WORKS.filter((work) => filter === 'todos' || work.categoria === filter);
  const hasComparison = (work) => Boolean(work.antes && work.despues) && !failed.has(work);
  const filePath = (name) => `${root}trabajos/${encodeURIComponent(name)}`;
  const photoPath = (work) => filePath(work.foto);
  const titleOf = (work) => work[lang] || work.es || '';

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function placeholder() {
    const box = element('div', 'work__photo work__photo--empty');
    box.innerHTML = '<svg aria-hidden="true"><use href="#icon-rhombus"></use></svg>';
    box.append(element('span', '', t('work.soon')));
    return box;
  }

  // Comparador: la foto "antes" se recorta según la posición del control.
  function comparison(work, name) {
    const box = element('div', 'work__photo compare');
    const picture = (file, className) => {
      const image = element('img', className);
      image.alt = '';
      image.loading = 'lazy';
      image.draggable = false;
      image.addEventListener('error', () => {
        failed.add(work);
        box.replaceWith(placeholder());
      });
      image.src = filePath(file);
      return image;
    };
    const range = element('input', 'compare__range');
    range.type = 'range';
    range.min = '0';
    range.max = '100';
    range.value = '50';
    range.setAttribute('aria-label', `${t('work.compare')}: ${name}`);
    range.addEventListener('input', () => box.style.setProperty('--position', `${range.value}%`));
    box.append(
      picture(work.despues, ''),
      picture(work.antes, 'compare__before'),
      element('span', 'compare__label', t('work.before')),
      element('span', 'compare__label compare__label--after', t('work.after')),
      element('span', 'compare__handle'),
      range
    );
    return box;
  }

  function renderWork(work) {
    const item = element('li');
    const category = t(`service.${work.categoria}`);
    const title = titleOf(work);

    if (hasComparison(work)) {
      item.append(comparison(work, title || category));
    } else if (hasPhoto(work)) {
      const button = element('button', 'work__photo');
      const image = element('img');
      button.type = 'button';
      button.setAttribute('aria-label', `${t('work.enlarge')}: ${title || category}`);
      image.alt = '';
      image.loading = 'lazy';
      image.addEventListener('error', () => {
        failed.add(work);
        button.replaceWith(placeholder());
      });
      image.src = photoPath(work);
      button.append(image);
      button.addEventListener('click', () => openViewer(work));
      item.append(button);
    } else {
      item.append(placeholder());
    }

    if (title) item.append(element('p', 'work__title', title), element('p', 'work__category', category));
    else item.append(element('p', 'work__title', category));
    return item;
  }

  function renderGallery() {
    const works = visibleWorks();
    gallery.replaceChildren(...works.map(renderWork));
    $('#galeria-vacia').hidden = works.length > 0;
  }

  $$('[data-filter]').forEach((button) => button.addEventListener('click', () => {
    filter = button.dataset.filter;
    $$('[data-filter]').forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    renderGallery();
  }));

  /* Visor */
  const viewer = $('#visor');
  let current = null;
  let touchX = null;

  function showInViewer(work) {
    current = work;
    const caption = titleOf(work) || t(`service.${work.categoria}`);
    $('#visor-foto').src = photoPath(work);
    $('#visor-foto').alt = caption;
    $('#visor-titulo').textContent = caption;
    const single = visibleWorks().filter(hasPhoto).length < 2;
    $('.viewer__prev').hidden = single;
    $('.viewer__next').hidden = single;
  }
  function openViewer(work) {
    showInViewer(work);
    viewer.showModal();
  }
  function move(step) {
    const works = visibleWorks().filter(hasPhoto);
    if (works.length < 2) return;
    showInViewer(works[(works.indexOf(current) + step + works.length) % works.length]);
  }
  $('.viewer__close').addEventListener('click', () => viewer.close());
  $('.viewer__prev').addEventListener('click', () => move(-1));
  $('.viewer__next').addEventListener('click', () => move(1));
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  });
  viewer.addEventListener('touchstart', (event) => {
    touchX = event.touches.length === 1 ? event.touches[0].clientX : null;
  }, { passive: true });
  viewer.addEventListener('touchend', (event) => {
    if (touchX === null) return;
    const distance = event.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1);
  });

  /* Aviso de privacidad */
  const privacy = $('#privacidad');
  $$('[data-privacy]').forEach((button) => button.addEventListener('click', () => privacy.showModal()));
  $('[data-privacy-close]').addEventListener('click', () => privacy.close());
  privacy.addEventListener('click', (event) => {
    // Un clic en el fondo oscuro llega con el propio dialog como destino.
    const box = privacy.getBoundingClientRect();
    const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    if (event.target === privacy && !inside) privacy.close();
  });

  /* Formulario */
  const form = $('#formulario');
  const required = [
    { input: $('#nombre'), error: $('#nombre-error'), key: 'form.nameError' },
    { input: $('#servicio'), error: $('#servicio-error'), key: 'form.serviceError' }
  ];
  form.noValidate = true;

  function validate({ input, error, key }) {
    const valid = input.value.trim() !== '';
    input.setAttribute('aria-invalid', String(!valid));
    error.textContent = valid ? '' : t(key);
    return valid;
  }
  required.forEach((field) => field.input.addEventListener('input', () => {
    if (field.input.getAttribute('aria-invalid') === 'true') validate(field);
  }));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = required.filter((field) => !validate(field));
    if (invalid.length) {
      invalid[0].input.focus();
      return;
    }
    const values = {
      name: $('#nombre').value.trim(),
      service: t(`service.${$('#servicio').value}`).toLowerCase()
    };
    const intro = t('whatsapp.form').replace(/\{(\w+)\}/g, (_, key) => values[key]);
    const message = $('#mensaje').value.trim();
    window.open(whatsappUrl(message ? `${intro}\n\n${message}` : intro), '_blank', 'noopener');
  });

  /* Textos según el idioma de la página */
  $$('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  $$('[data-i18n-attr]').forEach((node) => {
    const [attribute, key] = node.dataset.i18nAttr.split(':');
    node.setAttribute(attribute, t(key));
  });
  $$('[data-whatsapp]').forEach((link) => { link.href = whatsappUrl(t('whatsapp.greeting')); });
  renderGallery();
})();
