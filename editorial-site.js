const fs = require('node:fs');
const path = require('node:path');
const {enhancePage, settings} = require('./seo-site');

function createPageLoader(
  documentPath = path.join(__dirname, 'hosting-demo.html'),
  integrationsPath = path.join(__dirname, 'views', 'site-integrations.html')
) {
  let cachedPages;
  let cachedVersion;

  return function getPages() {
    const assets = ['authority.css', 'professional.css', 'hero-design.css', 'authority.js', 'premium-fonts.css', 'premium.css', 'premium-content.css', 'section-layout.css', 'apple.css', 'price-format.js', 'premium.js', 'dubai.js', 'usa-hosting.css', 'usa-hosting.js', 'top-ten-hosting.css'].map(name => path.join(__dirname, 'public', name)).filter(file => fs.existsSync(file));
    assets.push(path.join(__dirname, 'public', 'uae-hosting.css'));
    const version = [documentPath, integrationsPath, ...assets].map(file => {
      const stat = fs.statSync(file, {bigint: true});
      return `${stat.mtimeNs}:${stat.ctimeNs}:${stat.size}`;
    }).join('|');
    if (cachedPages && version === cachedVersion) return cachedPages;

    const pages = renderPages(
      fs.readFileSync(documentPath, 'utf8'),
      fs.readFileSync(integrationsPath, 'utf8').trim()
    );
    cachedPages = pages;
    cachedVersion = version;
    return pages;
  };
}

function renderPages(document, integrations) {
const beginMarker = '  <!-- Begin editorial pages -->';
const endMarker = '  <!-- End editorial pages -->';
const begin = document.indexOf(beginMarker);
const end = document.indexOf(endMarker);

if (begin < 0 || end < begin) {
  throw new Error('Editorial preview is missing its page boundaries.');
}

const header = document.slice(0, begin);
const body = document.slice(begin + beginMarker.length, end);
const footer = document.slice(end + endMarker.length);
const pageTags = [...body.matchAll(/^ {2}<(?:article|div)\b[^>\n]*\bdata-page="([^"]+)"[^>\n]*>/gm)];
if (!pageTags.some((match) => match[1] === 'home')) {
  throw new Error('Editorial preview is missing its home page.');
}

function routeFor(page) {
  if (page === 'home') return '/';
  if (page.startsWith('category-')) return '/hosting/' + page.slice('category-'.length);
  return '/' + page.replace(/^review-/, '');
}

const links = new Map(pageTags.map(([, page]) => [page, routeFor(page)]));

function renderPage(tag, content) {
  const [, page] = tag;
  const title = tag[0].match(/data-title="([^"]+)"/)?.[1];
  const description = tag[0].match(/data-description="([^"]+)"/)?.[1];
  const selectedNav = page.startsWith('review-') ? 'reviews' : page.startsWith('category-') ? 'hosting-types' : page;

  let top = header
    .replace('</head>', () => '  ' + integrations + '\n</head>')
    .replace(/aria-label="(?:Web Hosting Compressions|Top Web Hosting Reviews 101) demo"/, 'aria-label="' + settings.name + '" data-site-route="' + page + '"')
    .replace(/(data-nav="[a-z0-9-]+") aria-current="page"/, '$1')
    .replace('data-nav="' + selectedNav + '"', 'data-nav="' + selectedNav + '" aria-current="' + (selectedNav === 'reviews' || page.startsWith('category-') ? 'location' : 'page') + '"');
  if (title) top = top.replace(/<title>[^<]*<\/title>/, () => '<title>' + title + ' | ' + settings.name + '</title>');
  if (description) top = top.replace(/(<meta name="description" content=")[^"]*(")/, (_, first, last) => first + description + last);

  const visibleTag = tag[0].replace(/ hidden>$/, '>');
  return enhancePage((top + visibleTag + content.slice(tag[0].length) + footer).replace(
    /href="#([a-z][a-z0-9-]*)"/g,
    (original, target) => links.has(target) ? 'href="' + links.get(target) + '"' : original
  ), routeFor(page));
}

const pages = new Map(pageTags.map((tag, index) => {
  const next = pageTags[index + 1]?.index ?? body.length;
  return [routeFor(tag[1]), renderPage(tag, body.slice(tag.index, next))];
}));

return pages;
}

module.exports = createPageLoader();
module.exports.createPageLoader = createPageLoader;
