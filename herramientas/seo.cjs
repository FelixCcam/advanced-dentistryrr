/*
  Prepara la página para buscadores.
    node herramientas/seo.cjs                        actualiza en/index.html y en/version-2.html
    node herramientas/seo.cjs https://midominio.com  además agrega las etiquetas
                                                     que dependen del dominio
  Ejecutar de nuevo tras cambiar index.html, version-2.html, css, js, js/translations.js o el dominio.
*/
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const root = path.join(__dirname, '..');
const file = (name) => path.join(root, name);
const TRANSLATIONS = new Function(`${fs.readFileSync(file('js/translations.js'), 'utf8')}; return TRANSLATIONS;`)();

let site = '';
if (process.argv[2]) {
  const url = new URL(process.argv[2]);
  if (url.protocol !== 'https:') throw new Error('El dominio debe empezar por https://');
  site = `${url.origin}/`;
}

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function replaceOnce(html, from, to) {
  if (html.split(from).length !== 2) throw new Error(`Se esperaba una sola vez: ${from}`);
  return html.replace(from, () => to);
}

function seoBlock(lang) {
  const business = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    ...(site && { '@id': `${site}#consultorio`, url: site, logo: `${site}RodrigoRodelo-imagenes/guia-de-marca/copia-de-guia-de-marca-rodrigo-rodelo_icono.png`, image: `${site}RodrigoRodelo-imagenes/guia-de-marca/copia-de-guia-de-marca-rodrigo-rodelo_portada-redes.png` }),
    name: 'Advanced Dentistry Rodrigo Rodelo',
    description: TRANSLATIONS[lang]['meta.description'],
    telephone: '+573011273406',
    address: { '@type': 'PostalAddress', streetAddress: 'Calle 35 # 8B-05, Edificio City Bank, piso 4, consultorio 4A', addressLocality: 'Cartagena', addressCountry: 'CO' },
    geo: { '@type': 'GeoCoordinates', latitude: 10.4246241, longitude: -75.5473435 },
    hasMap: 'https://www.google.com/maps?cid=6374489643559873780',
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '12:00' }
    ],
    knowsLanguage: ['es', 'en'],
    sameAs: ['https://www.instagram.com/advanced_dentistryrr/']
  };
  const page = lang === 'en' ? `${site}en/` : site;
  const tags = site ? [
    `<link rel="canonical" href="${page}">`,
    `<link rel="alternate" hreflang="es" href="${site}">`,
    `<link rel="alternate" hreflang="en" href="${site}en/">`,
    `<link rel="alternate" hreflang="x-default" href="${site}">`,
    `<meta property="og:url" content="${page}">`,
    `<meta property="og:image" content="${site}RodrigoRodelo-imagenes/guia-de-marca/copia-de-guia-de-marca-rodrigo-rodelo_portada-redes.png">`
  ] : ['<meta name="robots" content="noindex">']; // Sin dominio es una versión de pruebas: se oculta de Google.
  tags.push(`<script type="application/ld+json">${JSON.stringify(business).replace(/</g, '\\u003c')}</script>`);
  return `<!-- SEO:inicio (lo escribe herramientas/seo.cjs) -->\n  ${tags.join('\n  ')}\n  <!-- SEO:fin -->`;
}
function withSeo(html, lang) {
  const pattern = /<!-- SEO:inicio[\s\S]*?<!-- SEO:fin -->/;
  if (!pattern.test(html)) throw new Error('Falta el bloque SEO en index.html');
  return html.replace(pattern, () => seoBlock(lang));
}

function toEnglish(html, page) {
  const t = (key) => {
    if (!(key in TRANSLATIONS.en)) throw new Error(`Falta la traducción: ${key}`);
    return escape(TRANSLATIONS.en[key]);
  };
  html = html.replace(/(<[^>]*\sdata-i18n="([^"]+)"[^>]*>)[^<]*/g, (_, tag, key) => tag + t(key));
  html = html.replace(/<[^>]*\sdata-i18n-attr="([\w-]+):([^"]+)"[^>]*>/g, (tag, attribute, key) =>
    tag.replace(new RegExp(`(\\s${attribute}=")[^"]*`), (_, start) => start + t(key)));
  html = html.replace(/(src|href)="(RodrigoRodelo-imagenes|css|js)\//g, '$1="../$2/');
  html = replaceOnce(html, '<html lang="es">', '<html lang="en">');
  html = replaceOnce(html, `href="${page}" lang="es" hreflang="es" aria-label="Español" aria-current="true"`, `href="../${page}" lang="es" hreflang="es" aria-label="Español"`);
  html = replaceOnce(html, `href="en/${page}" lang="en" hreflang="en" aria-label="English"`, `href="${page}" lang="en" hreflang="en" aria-label="English" aria-current="true"`);
  html = replaceOnce(html, '&amp;hl=es&amp;', '&amp;hl=en&amp;');
  if (page === 'index.html') {
    html = replaceOnce(html, 'og:locale" content="es_CO"', 'og:locale" content="en_US"');
    html = replaceOnce(html, 'og:locale:alternate" content="en_US"', 'og:locale:alternate" content="es_CO"');
    html = replaceOnce(html, 'aria-label="Abrir menú"', `aria-label="${t('menu.open')}"`);
  }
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

const spanish = withVersions(fs.readFileSync(file('index.html'), 'utf8'));
const alternate = withVersions(fs.readFileSync(file('version-2.html'), 'utf8'));
const english = withSeo(toEnglish(spanish, 'index.html'), 'en');
fs.mkdirSync(file('en'), { recursive: true });
fs.writeFileSync(file('index.html'), withSeo(spanish, 'es'));
fs.writeFileSync(file('en/index.html'), english);
fs.writeFileSync(file('en/version-2.html'), toEnglish(alternate, 'version-2.html'));
fs.writeFileSync(file('version-2.html'), alternate);

if (site) {
  const alternates = `<xhtml:link rel="alternate" hreflang="es" href="${site}"/><xhtml:link rel="alternate" hreflang="en" href="${site}en/"/>`;
  fs.writeFileSync(file('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${site}</loc>${alternates}</url>
  <url><loc>${site}en/</loc>${alternates}</url>
</urlset>
`);
  fs.writeFileSync(file('robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);
}
console.log(site ? `Listo para ${site}` : 'Listo. Falta el dominio para las etiquetas canonical, hreflang, sitemap y robots.');
