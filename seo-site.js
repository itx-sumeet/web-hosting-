const settings = require('./data/site-settings');
const metadata = require('./data/seo-pages');
const research = require('./data/provider-research');
const additionalProviders = require('./data/additional-providers');
const {publicIndexing} = require('./crawler-policy');
const publicEmailMarkup = require('./public-email-markup');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const absolute = route => new URL(route, settings.origin).href;
const json = value => JSON.stringify(value).replaceAll('<', '\\u003c').replaceAll('>', '\\u003e').replaceAll('&', '\\u0026');
const legacyRoutes = {
  ...Object.fromEntries(Object.keys(metadata).map(route => [route === '/' ? 'home' : route.startsWith('/hosting/') ? 'category-' + route.slice('/hosting/'.length) : route.slice(1), route])),
  ...Object.fromEntries(research.providers.map(p => ['review-' + p.id, '/' + p.id])),
  editorial: '/about'
};

function enhancePage(html, route) {
  const page = metadata[route];
  if (!page) return html;
  const canonical = absolute(route);
  const siteId = absolute('/#website');
  const node = {
    '@type': page.type || 'WebPage', '@id': canonical + '#webpage',
    url: canonical, name: page.title, description: page.description,
    inLanguage: settings.language, isPartOf: {'@id': siteId},
    author: {'@id': absolute(settings.author.path)},
    publisher: {'@id': absolute(settings.author.path)}
  };
  const graph = [
    {'@type': 'WebSite', '@id': siteId, url: absolute('/'), name: settings.name, inLanguage: settings.language, publisher: {'@id': absolute(settings.author.path)}},
    {'@type': 'Organization', '@id': absolute(settings.author.path), name: settings.author.name, url: absolute(settings.author.path), description: 'Research-based hosting comparisons with dated published sources.', logo: {'@type':'ImageObject',url:absolute(settings.favicon),contentUrl:absolute(settings.favicon),width:192,height:192}, publishingPrinciples: absolute('/how-we-review'), correctionsPolicy: absolute('/how-we-review#corrections')}, node
  ];
  const provider = research.providers.find(p => route === '/' + p.id) || additionalProviders.find(p => route === '/' + p.id);
  if (provider) {
    node.about = {'@type': 'Organization', name: provider.name, url: provider.official};
    node.citation = [provider.official, ...['trustpilot', 'hostadvice', 'hostingseekers'].filter(key => provider[key]).map(key => provider[key].url)];
  }
  if (route === '/about') node.mainEntity = {'@id': absolute(settings.author.path)};
  if (page.citations) node.citation = page.citations;
  if (page.type === 'CollectionPage') {
    const listedProviders = page.providerIds ? research.providers.filter(p => page.providerIds.includes(p.id)) : research.providers;
    const items = page.itemLinks || listedProviders.map(p => ({name: p.name + ' hosting review', path: '/' + p.id}));
    const listId = canonical + '#items';
    node.mainEntity = {'@id': listId};
    graph.push({'@type': 'ItemList', '@id': listId, name: page.itemListName || (page.itemLinks ? 'Web hosting guides' : 'Hosting provider reviews'),
      itemListOrder: 'https://schema.org/ItemListUnordered', numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({'@type': 'ListItem', position: index + 1, name: item.name, url: absolute(item.path)}))});
  }
  if (route !== '/') {
    const breadcrumbId = canonical + '#breadcrumb';
    node.breadcrumb = {'@id': breadcrumbId};
    const trail = [{name: 'Home', item: absolute('/')}];
    if (page.parent) trail.push({name: page.parent.label, item: absolute(page.parent.path)});
    trail.push({name: page.label, item: canonical});
    graph.push({'@type': 'BreadcrumbList', '@id': breadcrumbId, itemListElement: trail.map((item,index) => ({'@type':'ListItem', position:index+1, ...item}))});
  }
  const robotPolicy = settings.preview ? 'noindex, nofollow' : publicIndexing;
  const revision = name => createHash('sha256').update(fs.readFileSync(path.join(__dirname, 'public', name))).digest('hex').slice(0, 12);
  const head = `
  <script type="application/json" id="pg-page-routes">${json(legacyRoutes)}</script>
  <meta name="color-scheme" content="dark light">
  <link rel="stylesheet" href="/authority.css?v=${revision('authority.css')}">
  <link rel="stylesheet" href="/professional.css?v=${revision('professional.css')}">
  <link rel="stylesheet" href="/hero-design.css?v=${revision('hero-design.css')}">
  <link rel="stylesheet" href="/premium-fonts.css?v=${revision('premium-fonts.css')}">
  <link rel="stylesheet" href="/premium.css?v=${revision('premium.css')}">
  <link rel="stylesheet" href="/premium-content.css?v=${revision('premium-content.css')}">
  ${route==='/top-10-hosting'?`<link rel="stylesheet" href="/top-ten-hosting.css?v=${revision('top-ten-hosting.css')}">`:''}
  ${['/top-10-web-hosting-providers-in-usa','/top-10-web-hosting-providers-in-india'].includes(route)?`<link rel="stylesheet" href="/usa-hosting.css?v=${revision('usa-hosting.css')}">`:''}
  <link rel="stylesheet" href="/section-layout.css?v=${revision('section-layout.css')}">
  <link rel="stylesheet" href="/uae-hosting.css?v=${revision('uae-hosting.css')}">
  <link rel="stylesheet" href="/apple.css?v=${revision('apple.css')}">
  ${['/top-10-web-hosting-providers-in-usa','/top-10-web-hosting-providers-in-india'].includes(route)?`<script defer src="/usa-hosting.js?v=${revision('usa-hosting.js')}"></script>`:''}
  <script defer src="/authority.js?v=${revision('authority.js')}"></script>
  <script defer src="/price-format.js?v=${revision('price-format.js')}"></script>
  <script defer src="/premium.js?v=${revision('premium.js')}"></script>
  <script defer src="/dubai.js?v=${revision('dubai.js')}"></script>
  <link rel="canonical" href="${escape(canonical)}">
  <link rel="icon" type="image/x-icon" sizes="16x16 32x32 48x48" href="/favicon.ico">
  <link rel="icon" type="image/png" sizes="192x192" href="${escape(settings.favicon)}">
  <link rel="apple-touch-icon" sizes="180x180" href="${escape(settings.touchIcon)}">
  <meta name="robots" content="${robotPolicy}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escape(settings.name)}">
  <meta property="og:title" content="${escape(page.title)}">
  <meta property="og:description" content="${escape(page.description)}">
  <meta property="og:url" content="${escape(canonical)}">
  <meta property="og:locale" content="en_US">
  <meta property="og:image" content="${escape(absolute(settings.socialImage))}">
  <meta property="og:image:alt" content="Servers and cloud hosting illustration">
  <meta property="og:image:width" content="750">
  <meta property="og:image:height" content="500">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${escape(absolute(settings.socialImage))}">
  <meta name="twitter:image:alt" content="Servers and cloud hosting illustration">
  <meta name="twitter:title" content="${escape(page.title)}">
  <meta name="twitter:description" content="${escape(page.description)}">
  <script type="application/ld+json">${json({'@context': 'https://schema.org', '@graph': graph})}</script>
`;
  html = html.replace(/<title>[^<]*<\/title>/, '<title>' + escape(page.title) + '</title>')
    .replace(/(<meta name="description" content=")[^"]*(")/, (_match, start, end) => start + escape(page.description) + end)
    .replace('</head>', head + '</head>');
  if (route !== '/') {
    const breadcrumb = `<nav class="pg-breadcrumbs pg-meta" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${page.parent ? `<li><a href="${escape(page.parent.path)}">${escape(page.parent.label)}</a></li>` : ''}<li aria-current="page">${escape(page.label)}</li></ol></nav>`;
    html = html.replace(/<div class="pg-shell pg-inner-header(?: [^"]*)?">/, tag => tag + breadcrumb);
  }
  return publicEmailMarkup(html);
}

function sitemap(routes) {
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...routes].map(route => '  <url><loc>' + escape(absolute(route)) + '</loc></url>').join('\n') + '\n</urlset>\n';
}

module.exports = {enhancePage, sitemap, settings, metadata};
