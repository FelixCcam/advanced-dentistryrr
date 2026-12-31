/*
  Prepara la página para buscadores.
    node herramientas/seo.cjs
  Actualiza index.html y genera en/index.html, las páginas de servicios, 404.html, sitemap.xml y robots.txt.
  Ejecutar de nuevo tras cambiar index.html, css, js o herramientas/servicios.cjs.
  Para usar otro dominio: node herramientas/seo.cjs https://otrodominio.com
*/
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const root = path.join(__dirname, '..');
const file = (name) => path.join(root, name);
const TRANSLATIONS = new Function(`${fs.readFileSync(file('js/translations.js'), 'utf8')}; return TRANSLATIONS;`)();

const SERVICES = require('./servicios.cjs');

const url = new URL(process.argv[2] || 'https://advanceddentistryrr.com');
if (url.protocol !== 'https:') throw new Error('El dominio debe empezar por https://');
const site = `${url.origin}/`;
const BRAND = 'RodrigoRodelo-imagenes/guia-de-marca/copia-de-guia-de-marca-rodrigo-rodelo_';
const cover = `${site}${BRAND}portada-redes.png`;
const ADDRESS = { '@type': 'PostalAddress', streetAddress: 'Calle 35 # 8B-05, Edificio City Bank, piso 4, consultorio 4A', addressLocality: 'Cartagena', addressRegion: 'Bolívar', addressCountry: 'CO' };
const homeUrl = (lang) => (lang === 'en' ? `${site}en/` : site);
const serviceUrl = (service, lang) => `${homeUrl(lang)}${service[lang].slug}/`;

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function replaceOnce(html, from, to) {
  if (html.split(from).length !== 2) throw new Error(`Se esperaba una sola vez: ${from}`);
  return html.replace(from, () => to);
}

const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
const linkTags = (page, spanishUrl, englishUrl) => [
  `<link rel="canonical" href="${page}">`,
  `<link rel="alternate" hreflang="es" href="${spanishUrl}">`,
  `<link rel="alternate" hreflang="en" href="${englishUrl}">`,
  `<link rel="alternate" hreflang="x-default" href="${spanishUrl}">`,
  `<meta property="og:url" content="${page}">`,
  `<meta property="og:image" content="${cover}">`
];

function seoBlock(lang) {
  const business = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${site}#consultorio`,
    url: site,
    logo: `${site}${BRAND}icono.png`,
    image: cover,
    name: 'Advanced Dentistry Rodrigo Rodelo',
    description: TRANSLATIONS[lang]['meta.description'],
    telephone: '+573011273406',
    address: ADDRESS,
    geo: { '@type': 'GeoCoordinates', latitude: 10.4246241, longitude: -75.5473435 },
    hasMap: 'https://www.google.com/maps?cid=6374489643559873780',
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '12:00' }
    ],
    knowsLanguage: ['es', 'en'],
    sameAs: ['https://www.instagram.com/advanced_dentistryrr/'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${TRANSLATIONS[lang]['services.a']} ${TRANSLATIONS[lang]['services.b']}`,
      itemListElement: SERVICES.map((service) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: service[lang].nombre, url: serviceUrl(service, lang) } }))
    }
  };
  const tags = [...linkTags(homeUrl(lang), homeUrl('es'), homeUrl('en')), jsonLd(business)];
  return `<!-- SEO:inicio (lo escribe herramientas/seo.cjs) -->\n  ${tags.join('\n  ')}\n  <!-- SEO:fin -->`;
}
function withSeo(html, lang) {
  const pattern = /<!-- SEO:inicio[\s\S]*?<!-- SEO:fin -->/;
  if (!pattern.test(html)) throw new Error('Falta el bloque SEO en index.html');
  return html.replace(pattern, () => seoBlock(lang));
}

function toEnglish(html) {
  const t = (key) => {
    if (!(key in TRANSLATIONS.en)) throw new Error(`Falta la traducción: ${key}`);
    return escape(TRANSLATIONS.en[key]);
  };
  html = html.replace(/(<[^>]*\sdata-i18n="([^"]+)"[^>]*>)[^<]*/g, (_, tag, key) => tag + t(key));
  html = html.replace(/<[^>]*\sdata-i18n-attr="([\w-]+):([^"]+)"[^>]*>/g, (tag, attribute, key) =>
    tag.replace(new RegExp(`(\\s${attribute}=")[^"]*`), (_, start) => start + t(key)));
  html = html.replace(/(src|href)="(RodrigoRodelo-imagenes|css|js)\//g, '$1="../$2/');
  html = replaceOnce(html, '<html lang="es">', '<html lang="en">');
  html = replaceOnce(html, `href="./" lang="es" hreflang="es" aria-label="Español" aria-current="true"`, `href="../" lang="es" hreflang="es" aria-label="Español"`);
  html = replaceOnce(html, `href="en/" lang="en" hreflang="en" aria-label="English"`, `href="./" lang="en" hreflang="en" aria-label="English" aria-current="true"`);
  html = replaceOnce(html, '&amp;hl=es&amp;', '&amp;hl=en&amp;');
  html = replaceOnce(html, 'og:locale" content="es_CO"', 'og:locale" content="en_US"');
  html = replaceOnce(html, 'og:locale:alternate" content="en_US"', 'og:locale:alternate" content="es_CO"');
  return replaceOnce(html, '<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- Generado por herramientas/seo.cjs. No editar a mano. -->');
}

// Agrega a cada CSS y JS una marca según su contenido (?v=...), para que el navegador no use una copia vieja.
function withVersions(html) {
  return html.replace(/(src|href)="((?:css|js)\/[\w.-]+)(?:\?v=\w+)?"/g, (_, attribute, name) => {
    const text = fs.readFileSync(file(name), 'utf8').replace(/\r\n/g, '\n');
    const version = crypto.createHash('sha256').update(text).digest('hex').slice(0, 8);
    return `${attribute}="${name}?v=${version}"`;
  });
}

// Escribe en cada tarjeta de la portada los enlaces a sus páginas de servicios.
function withServiceLinks(html, lang) {
  let count = 0;
  html = html.replace(/<!-- enlaces:(\w+) -->[\s\S]*?<!-- \/enlaces -->/g, (_, group) => {
    count += 1;
    const links = SERVICES.filter((service) => service.grupo === group)
      .map((service) => `<a href="${service[lang].slug}/">${escape(service[lang].nombre)}</a>`).join('');
    return `<!-- enlaces:${group} --><p class="card__links">${links}</p><!-- /enlaces -->`;
  });
  if (count !== 4) throw new Error('Faltan marcas "enlaces" en las tarjetas de index.html');
  return html;
}

function servicePage(service, lang, styles) {
  const data = service[lang];
  const other = lang === 'en' ? 'es' : 'en';
  const root = lang === 'en' ? '../../' : '../';
  const label = (key) => escape(TRANSLATIONS[lang][key]);
  const page = serviceUrl(service, lang);
  const words = lang === 'en'
    ? { home: 'Home', path: 'Breadcrumb', steps: 'How it works', where: 'Visit us', related: 'Related services', place: 'in Cartagena, Colombia', note: 'This information is general and does not replace an assessment by a dentist. Results vary between patients.', message: `Hello, I saw your website and would like to book an assessment. Service: ${data.nombre}.` }
    : { home: 'Inicio', path: 'Ruta de navegación', steps: 'Cómo es el proceso', where: 'Visítanos', related: 'Servicios relacionados', place: 'en Cartagena', note: 'Esta información es general y no reemplaza la valoración de un odontólogo. Los resultados varían entre pacientes.', message: `Hola, vi la página web y quiero agendar una valoración. Servicio: ${data.nombre}.` };
  const whatsapp = `https://wa.me/573011273406?text=${encodeURIComponent(words.message)}`;
  const toOther = `${root}${other === 'en' ? 'en/' : ''}${service[other].slug}/`;
  const languageLink = (code, name) => `<a href="${code === lang ? './' : toOther}" lang="${code}" hreflang="${code}" aria-label="${name}"${code === lang ? ' aria-current="true"' : ''}>${code.toUpperCase()}</a>`;
  const logo = (tone, theme) => `<img class="${theme}" src="${root}${BRAND}logo-horizontal-${tone}.svg" alt="" width="507" height="156">`;
  const related = service.relacionados.map((id) => {
    const found = SERVICES.find((item) => item.id === id);
    if (!found) throw new Error(`Servicio relacionado desconocido: ${id}`);
    return `<a class="reviews__all" href="../${found[lang].slug}/">${escape(found[lang].nombre)}</a>`;
  });
  const structured = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', '@id': `${page}#servicio`, name: data.nombre, description: data.descripcion, url: page, areaServed: 'Cartagena, Colombia', provider: { '@type': 'Dentist', '@id': `${site}#consultorio`, name: 'Advanced Dentistry Rodrigo Rodelo', url: site, telephone: '+573011273406', image: cover, address: ADDRESS } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: words.home, item: homeUrl(lang) },
        { '@type': 'ListItem', position: 2, name: data.nombre, item: page }
      ] }
    ]
  };
  return `<!DOCTYPE html>
<!-- Generado por herramientas/seo.cjs con los textos de herramientas/servicios.cjs. No editar a mano. -->
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(data.titulo)}</title>
  <meta name="description" content="${escape(data.descripcion)}">
  <meta name="theme-color" content="#0C1A25">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Advanced Dentistry Rodrigo Rodelo">
  <meta property="og:title" content="${escape(data.titulo)}">
  <meta property="og:description" content="${escape(data.descripcion)}">
  <meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'es_CO'}">
  <meta property="og:locale:alternate" content="${lang === 'en' ? 'es_CO' : 'en_US'}">
  ${linkTags(page, serviceUrl(service, 'es'), serviceUrl(service, 'en')).join('\n  ')}
  ${jsonLd(structured)}
  <link rel="icon" type="image/png" href="${root}${BRAND}icono.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bebas+Neue&amp;family=Montserrat:ital,wght@0,400;0,500;0,600;1,300&amp;display=swap">
  <link rel="stylesheet" href="${root}${styles}">
  <script>
    try { if (localStorage.getItem('fondo') === 'claro') document.documentElement.dataset.theme = 'light'; } catch {}
  </script>
</head>
<body>
  <a class="skip-link" href="#contenido">${label('skip')}</a>

  <header class="top">
    <a href="../" aria-label="Advanced Dentistry Rodrigo Rodelo">${logo('claro', 'on-dark')}${logo('oscuro', 'on-light')}</a>
    <div class="lang" role="group" aria-label="${label('lang.label')}">
      ${languageLink('es', 'Español')}
      ${languageLink('en', 'English')}
    </div>
  </header>

  <main id="contenido">
    <div class="service-top">
      <nav class="crumbs" aria-label="${words.path}"><a href="../">${words.home}</a><span aria-hidden="true">/</span><span aria-current="page">${escape(data.nombre)}</span></nav>
      <h1 class="headline">${escape(data.nombre)} <em>${words.place}</em></h1>
      <p>${escape(data.intro)}</p>
    </div>

    <div class="band band--brand">
      <div class="wrap service">
${data.secciones.map(([title, ...paragraphs]) => `        <section>
          <h2>${escape(title)}</h2>
${paragraphs.map((text) => `          <p>${escape(text)}</p>`).join('\n')}
        </section>`).join('\n')}
        <section>
          <h2>${words.steps}</h2>
          <ol>
${data.pasos.map((text) => `            <li>${escape(text)}</li>`).join('\n')}
          </ol>
        </section>
      </div>
    </div>

    <section class="band">
      <div class="wrap faq-narrow faq">
        <h2 class="headline">${label('faq.title')}</h2>
        <div class="faq__list">
${data.preguntas.map(([question, answer]) => `          <details>
            <summary>${escape(question)}</summary>
            <p>${escape(answer)}</p>
          </details>`).join('\n')}
        </div>
        <p class="review__source">${words.note}</p>
      </div>
    </section>

    <section class="band band--brand">
      <div class="wrap service-place">
        <h2 class="headline">${words.where}</h2>
        <dl class="details place__card">
          <div>
            <dt>${label('contact.address')}</dt>
            <dd>
              <address>Calle 35 # 8B-05<br>${label('contact.building')}<br>Cartagena, Colombia</address>
              <a href="https://www.google.com/maps?cid=6374489643559873780" target="_blank" rel="noopener">${label('contact.directions')}</a>
            </dd>
          </div>
          <div>
            <dt>${label('contact.hours')}</dt>
            <dd>${label('contact.weekdays')}<br>${label('contact.saturday')}</dd>
          </div>
          <div>
            <dt>WhatsApp</dt>
            <dd><a href="${whatsapp}" target="_blank" rel="noopener">+57 301 127 3406</a></dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="band">
      <div class="wrap">
        <h2 class="headline">${words.related}</h2>
        <div class="service-links">
          ${related.join('\n          ')}
        </div>
      </div>
    </section>
  </main>

  <footer class="bottom">
    <a class="footer__social" href="https://www.instagram.com/advanced_dentistryrr/" target="_blank" rel="noopener">Instagram: @advanced_dentistryrr</a>
    <p>Advanced Dentistry Rodrigo Rodelo</p>
  </footer>

  <a class="book" href="${whatsapp}" target="_blank" rel="noopener">${label('doctor.book')}</a>
</body>
</html>
`;
}

// Sin este archivo, Cloudflare Pages responde con la portada a cualquier dirección que no exista.
const notFoundPage = (styles) => `<!DOCTYPE html>
<!-- Generado por herramientas/seo.cjs. No editar a mano. -->
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Página no encontrada | Advanced Dentistry Rodrigo Rodelo</title>
  <meta name="robots" content="noindex">
  <link rel="stylesheet" href="/${styles}">
</head>
<body>
  <main class="service-top">
    <h1 class="headline">Página no encontrada</h1>
    <p>La dirección no existe o cambió. <a href="/">Ir al inicio</a></p>
    <p lang="en">This page does not exist or has moved. <a href="/en/">Go to the home page</a></p>
  </main>
</body>
</html>
`;

function write(name, text) {
  fs.mkdirSync(path.dirname(file(name)), { recursive: true });
  fs.writeFileSync(file(name), text);
}

const spanish = withVersions(fs.readFileSync(file('index.html'), 'utf8'));
const styles = spanish.match(/css\/styles\.css\?v=\w+/)[0];
write('index.html', withSeo(withServiceLinks(spanish, 'es'), 'es'));
write('en/index.html', withSeo(withServiceLinks(toEnglish(spanish), 'en'), 'en'));
write('404.html', notFoundPage(styles));

const pairs = [[homeUrl('es'), homeUrl('en')]];
for (const service of SERVICES) {
  write(`${service.es.slug}/index.html`, servicePage(service, 'es', styles));
  write(`en/${service.en.slug}/index.html`, servicePage(service, 'en', styles));
  pairs.push([serviceUrl(service, 'es'), serviceUrl(service, 'en')]);
}

const entries = pairs.flatMap(([es, en]) => [es, en].map((page) =>
  `  <url><loc>${page}</loc><xhtml:link rel="alternate" hreflang="es" href="${es}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${es}"/></url>`));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);
console.log(`Listo para ${site}: ${entries.length} páginas.`);
