const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {execFileSync} = require('node:child_process');
const root = path.join(__dirname, '..');
process.chdir(root);
const demoFile = path.join(root, 'hosting-demo.html');
const before = fs.readFileSync(demoFile, 'utf8');
execFileSync(process.execPath, [path.join(__dirname, 'refresh-editorial.js')]);
assert.equal(fs.readFileSync(demoFile, 'utf8'), before, 'Repeat generation must not change content');
const getPages = require('../editorial-site');
const pages = getPages();
const research = require('../data/provider-research');
const catalogue = require('../data/provider-catalogue');
const app = require('../index');
const ejs = require('ejs');
// Exercise updates without touching the content being served in the preview.
const os = require('node:os');
const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'hosting-preview-check-'));
const fixtureDocument = path.join(fixture, 'pages.html');
const fixtureIntegrations = path.join(fixture, 'integrations.html');
try {
  fs.writeFileSync(fixtureDocument, '<html><head><title>Preview</title></head><body><section aria-label="Web Hosting Compressions demo">\n  <!-- Begin editorial pages -->\n  <div data-page="home">Original home</div>\n  <article data-page="review-example" hidden>Original review</article>\n  <!-- End editorial pages -->\n</section></body></html>');
  fs.writeFileSync(fixtureIntegrations, '<meta name="preview-check" content="original">');
  const load = getPages.createPageLoader(fixtureDocument, fixtureIntegrations);
  const original = load();
  assert.equal(load(), original, 'Unchanged files should reuse rendered pages');
  fs.writeFileSync(fixtureDocument, fs.readFileSync(fixtureDocument, 'utf8').replace('Original home', 'Updated homepage copy').replace('Original review', 'Updated company copy'));
  const updated = load();
  assert.notEqual(updated, original);
  assert.ok(updated.get('/').includes('Updated homepage copy'));
  assert.ok(updated.get('/example').includes('Updated company copy'));
  fs.writeFileSync(fixtureIntegrations, '<meta name="preview-check" content="updated">');
  assert.ok(load().get('/example').includes('content="updated"'), 'Integration changes should also invalidate rendered pages');
} finally {
  for (const file of [fixtureDocument, fixtureIntegrations]) if (fs.existsSync(file)) fs.unlinkSync(file);
  fs.rmdirSync(fixture);
}
const generated = fs.readFileSync(demoFile, 'utf8');
assert.equal(research.providers.length, 9, 'The directory must contain the nine retained companies');
assert.equal(pages.size, 63, 'Keep three regional comparisons, 29 company reviews and all retained pages');
assert.ok(pages.get('/top-10-hosting').includes('id="pg-top-ten-title"'), 'Top 10 Hosting needs its own page');
assert.ok(!pages.get('/top-10-hosting').includes('id="provider-grid"'), 'Top 10 Hosting must not reuse the reviews directory');
assert.ok(!pages.get('/top-10-hosting').includes('data-us-provider='), 'The USA selection must not be added to Top 10 Hosting');
assert.ok(!pages.get('/top-10-hosting').includes('id="us-hosting-comparison"'), 'Top 10 Hosting must remain independent of the USA comparison');
for(const [route,html]of pages)assert.match(html,/<a href="\/top-10-hosting" data-nav="top-10-hosting"[^>]*>Top 10 Hosting<\/a>/,route+' needs the dedicated header destination');
assert.ok(pages.has('/milesweb')&&pages.has('/namehero'), 'Both requested India additions must have reviews');
assert.ok(!/href="#(?:review-(?:bigcloudy|bigrock|bluehost|dreamhost|godaddy|hosting|hostinger|namecheap|ultahost)|compare|compression)"/.test(generated), 'Page links must use separate URLs, including in the source');
assert.ok(!generated.includes('view.hidden = view !== page'), 'Navigation must not switch hidden company pages');
const navigationScript = fs.readFileSync(path.join(root, 'public', 'authority.js'), 'utf8');
const legacyRoutes = JSON.parse(pages.get('/').match(/id="pg-page-routes">([\s\S]*?)<\/script>/)[1]);
function legacyDestination(hash, pathname = '/') {
  let destination;
  const location = {hash: '#' + hash, pathname, search: ''};
  vm.runInNewContext(navigationScript, {
    window: {location: {...location, replace: route => {destination = route;}}, history: {replaceState() {}}, addEventListener() {}},
    document: {querySelector: selector => selector === '#pg-page-routes' ? {textContent: JSON.stringify(legacyRoutes)} : null, getElementById: () => null, addEventListener() {}}
  });
  return destination;
}
for (const p of research.providers) {
  for (const suffix of ['', '-prices', '-overview', '-services', '-analysis', '-alternatives']) {
    assert.equal(legacyDestination('review-' + p.id + suffix), '/' + p.id, 'Old company IDs must resolve to a clean page URL');
  }
}
for (const [hash, route] of [['reviews', '/reviews'], ['hosting-types', '/hosting-types'], ['category-cpanel', '/hosting/cpanel'], ['how-we-review', '/how-we-review'], ['about', '/about'], ['compare', '/compare']]) {
  assert.equal(legacyDestination(hash), route);
}
const idsByRoute = new Map([...pages].map(([route, html]) => [route, new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]))]));
let localLinks = 0;
let scripts = 0;
for (const [route, html] of pages) {
  assert.ok(/id="hosting-glass-page"[^>]*data-theme="light"/.test(html), route + ' must use the shared Dubai daylight theme');
  assert.ok(html.includes('<meta name="color-scheme" content="dark light">'), route + ' must retain the shared color-scheme metadata');
  assert.ok(!/data-appearance=|aria-label="Appearance"|bindChoice\('appearance'/.test(html), route + ' must not expose or bind a theme switch');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, route + ' must have one main heading');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, route + ' has duplicate IDs');
  for (const [, href] of html.matchAll(/href="([^"\s]+)"/g)) {
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    assert.ok(!/^\/[^\s]*#/.test(href), route + ' must link to other pages without section IDs: ' + href);
    const [withQuery, anchor] = href.split('#');
    const target = withQuery.split('?')[0];
    const asset = target && path.join(root, 'public', target.slice(1));
    if (asset && fs.existsSync(asset) && fs.statSync(asset).isFile()) {
      continue;
    }
    const other = idsByRoute.get(target || route);
    assert.ok(other, route + ' has invalid local route ' + href);
    if (anchor) assert.ok(other.has(anchor), route + ' has missing anchor ' + href);
    localLinks++;
  }
  for (const [, attributes, script] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/application\/(?:ld\+)?json/.test(attributes)) JSON.parse(script);
    else new vm.Script(script);
    scripts++;
  }
}
for (const p of research.providers) {
  const html = pages.get('/' + p.id);
  assert.ok(pages.get('/').includes(`href="/${p.id}"`), p.name + ' must have a direct homepage link');
  assert.ok(pages.get('/compare').includes(`href="/${p.id}"`), p.name + ' must have a direct comparison link');
  assert.ok(html.includes(`data-site-route="review-${p.id}"`));
  assert.ok(html.includes(`<h1 id="review-title-${p.id}"`));
  for (const key of ['trustpilot', 'hostadvice', 'hostingseekers'].filter(key => p[key])) assert.ok(html.includes(p[key].url), p.name + ' missing ' + key);
  assert.ok(html.includes('2026-11-19'));
  if (p.trustpilot.count) assert.ok(html.includes(p.trustpilot.count + ' reviews'));
  if (!p.trustpilot.score) assert.ok(html.includes(p.trustpilot.status), p.name + ' must disclose missing score');
  assert.ok(html.includes('Plans and pricing'));
  assert.match(html, /<h2\b[^>]*id="review-[^"]+-plan"[^>]*>Features and support<\/h2>/);
  assert.ok(html.includes('Hosting types and other services'));
  const family = catalogue[p.id];
  if (family.pricingStatus === 'pending') {
    assert.equal(family.plans.length, 0, 'Unverified global tiers must not import regional specifications');
    assert.ok(html.includes('Global quote required'));
  } else assert.ok(family.plans.length >= 3, p.name + ' needs multiple verified plan tiers');
  assert.ok(family.features.length >= 6, p.name + ' needs company feature coverage');
  assert.ok(family.services.length >= 4, p.name + ' needs its wider product catalogue');
  for (const tier of family.plans) {
    assert.ok(html.includes(`<th scope="col">${tier.name}</th>`), p.name + ' missing tier ' + tier.name);
    for (const key of ['intro', 'renewal', 'websites', 'storage', 'email', 'backups', 'extra']) assert.ok(tier[key], `${p.name} ${tier.name}: missing ${key}`);
  }
  for (const f of family.features) assert.ok(f.scope && html.includes(f.scope.replaceAll('&', '&amp;')), p.name + ' feature needs a product/tier scope');
  assert.ok(!html.includes('This review focuses on the India Essential'), 'Company page must not be framed around one entry plan');
  assert.ok(html.includes(p.official));
  const rendered = ejs.render(fs.readFileSync(path.join(root, 'views', p.id + '.ejs'), 'utf8'), {sitePages: pages});
  assert.ok(rendered.includes('<h1'));
}
const plain = html => html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<\/?span\b[^>]*>/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
assert.ok(plain(pages.get('/bigcloudy')).includes('20 GB NVMe'));
assert.ok(!plain(pages.get('/bigcloudy')).includes('60 GB allowance'));
assert.ok(plain(pages.get('/hosting')).includes('US$1.49/mo'));
assert.ok(plain(pages.get('/hosting')).includes('US$13.99/mo'));
assert.ok(plain(pages.get('/godaddy')).includes('AutoSSL'));
assert.ok(plain(pages.get('/hostinger')).includes('US$1.99/mo'));
assert.ok(plain(pages.get('/hostinger')).includes('US$2.79/mo'));
assert.ok(!plain(pages.get('/hostinger')).includes('Single'));
assert.ok(!plain(pages.get('/bigrock')).includes('4.7 / 5'));
const ranges = pages.get('/compare').match(/aria-label="Global company hosting ranges"[\s\S]*?<\/table>/)[0];
for (const p of research.providers) {
  assert.ok(ranges.includes(catalogue[p.id].family), p.name + ' comparison range must use the company family');
  assert.ok(ranges.includes(catalogue[p.id].range), p.name + ' comparison range must use the company price range');
}
for (const [route, pageHtml] of pages) {
  if(['/', '/reviews', '/compare', '/milesweb', '/namehero', '/top-10-hosting', '/top-10-web-hosting-providers-in-india'].includes(route))continue;
  const html=pageHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
  assert.ok(!/₹|\bINR\b|India pricing|India ·/.test(html), route + ' must not contain regional pricing');
  for (const [, href] of html.matchAll(/<[^>]*\bhref="(https?:[^"\s]+)"[^>]*>/g)) {
    const url = new URL(href.replaceAll('&amp;', '&'));
    assert.ok(!url.hostname.endsWith('.in') && !url.pathname.startsWith('/in/'), route + ' has a regional source: ' + href);
  }
}
const bigcloudyPage = pages.get('/bigcloudy');
const brandFigures = [...bigcloudyPage.matchAll(/<figure\b[^>]*data-provider-screenshot="(hero|plans|features)"[^>]*>[\s\S]*?<\/figure>/g)];
assert.equal(brandFigures.length, 3, 'BigCloudy keeps images in all three review sections');
const providerImages = require('../data/bigcloudy-images.json');
for (const [figure, section] of brandFigures) {
  assert.ok(!/<(?:a|button|summary)\b|\bonclick\s*=|\btabindex\s*=/.test(figure), section + ' image must stay static without enlargement controls');
  const asset = providerImages[section];
  assert.equal(asset.kind, 'screenshot', section + ' must show a website section screenshot, not product artwork');
  assert.equal(new URL(asset.sourcePage).hostname, 'www.bigcloudy.com', section + ' screenshot must use the global source');
  assert.ok(asset.width >= 1200 && asset.captured && asset.sha256, section + ' screenshot needs its resolution, capture date and provenance');
  assert.ok(figure.includes('src="' + asset.file + '"'), section + ' must render its recorded screenshot');
}
assert.ok(!/bigcloudy\.in|View full size|pg-screenshot-open|(?:hero|plans|features)-2026-12-01\.jpg/.test(bigcloudyPage), 'BigCloudy must not show regional captures or image enlargement links');
require('./verify-provider-screenshots')(pages);
require('./verify-company-logos')(pages);
require('./verify-company-layout')(pages);
assert.ok(![...pages.values()].some(html => /Every provider is tested live/.test(html)));
console.log(`Static checks passed: ${pages.size} pages, ${localLinks} internal links, ${research.providers.length} EJS entry points, ${scripts} inline scripts.`);
console.log('Homepage contains approximately ' + plain(pages.get('/')).split(/\s+/).length + ' words.');
const seoChecks = require('./verify-seo');
require('./verify-faqs')(pages);
require('./verify-services')(pages);
require('./verify-company-details')(pages);
require('./verify-reader-content')(pages);
require('./verify-header-search')(pages);
require('./verify-motion')();
require('./verify-dubai')(pages);
require('./verify-specialist-products')(pages);
require('./verify-directory-products')(pages);
require('./verify-usa-hosting')(pages);
require('./verify-india-hosting')(pages);
require('./verify-uae-hosting')(pages);
require('./verify-price-format')(pages);
seoChecks.verifyPages(pages);
const server = app.listen(0, '127.0.0.1', async () => {
  try {
    const base = 'http://127.0.0.1:' + server.address().port;
    for (const route of pages.keys()) {
      const response = await fetch(base + route);
      assert.equal(response.status, 200, route);
      assert.match(response.headers.get('content-type'), /text\/html/);
      assert.equal(response.headers.get('cache-control'), 'no-cache');
      const html = await response.text();
      assert.ok(html.includes('Top Web Hosting Reviews 101'));
      assert.equal((html.match(/data-page="/g) || []).length, 1, route + ' exposes other pages');
      if (research.providers.some(p => route === '/' + p.id)) {
        const id = route.slice(1);
        assert.match(html, new RegExp('data-page="review-' + id + '"[^>]*>'));
        const tag = html.match(/<article\b[^>]*data-page="[^"]+"[^>]*>/)[0];
        assert.ok(!/\bhidden\b/.test(tag), route + ' must be visible on a direct request');
      }
    }
    const missing = await fetch(base + '/unknown-page', {redirect: 'manual'});
    assert.equal(missing.status, 404);
    assert.equal(missing.headers.get('location'), null);
    assert.ok((await missing.text()).includes('Go to home page'));
    const dubaiPreview = await fetch(base + '/dubai-preview/');
    assert.equal(dubaiPreview.status, 200);
    assert.equal(dubaiPreview.headers.get('x-robots-tag'), 'noindex, nofollow');
    assert.equal(dubaiPreview.headers.get('cache-control'), 'no-store');
    assert.match(await dubaiPreview.text(), /<meta name="robots" content="noindex, nofollow">/);
    assert.ok(!(await (await fetch(base + '/sitemap.xml')).text()).includes('/dubai-preview'));
    for(const variant of ['/milesweb/','/MILESWEB','/review-milesweb']){
      const response=await fetch(base+variant,{redirect:'manual'});
      assert.equal(response.status,308,variant+' must resolve to the restored review');
      assert.equal(response.headers.get('location'),'/milesweb');
    }
    assert.equal((await fetch(base + '/logo/bigcloudy.png')).status, 200);
    await seoChecks.verifyRoutes(base, pages);
    console.log(`HTTP checks passed: all ${pages.size} routes, useful 404 pages and static logo.`);
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});
