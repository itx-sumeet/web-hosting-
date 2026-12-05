const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {brotliDecompressSync, gunzipSync} = require('node:zlib');
const {metadata, settings} = require('../seo-site');
const {aiAgents,publicIndexing} = require('../crawler-policy');
const {securityHeaders,hsts} = require('../response-headers');
const publicEmailMarkup = require('../public-email-markup');
const decode = text => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"');

function verifyPages(pages) {
  const emailFixture='<html><head><title>help@example.test</title></head><body><script>const email="help@example.test";</script><p>Try hello@example.test.</p><a href="mailto:help@example.test">Email the publisher</a><a href="/reviews">Reviews</a><span data-email="help@example.test">Contact</span></body></html>';
  const protectedEmail=publicEmailMarkup(emailFixture);
  assert.ok(protectedEmail.includes('<p><!--email_off-->Try hello@example.test.<!--/email_off--></p>'),'Example addresses must not become broken Cloudflare links');
  assert.ok(protectedEmail.includes('<!--email_off--><a href="mailto:help@example.test">Email the publisher</a><!--/email_off-->'),'Keep the contact mailto link intact');
  assert.ok(protectedEmail.includes('<script>const email="help@example.test";</script>'),'Do not change script contents');
  assert.ok(protectedEmail.includes('<title>help@example.test</title>'),'Do not change head contents');
  assert.ok(protectedEmail.includes('data-email="help@example.test"'),'Do not change other attributes');
  assert.ok(protectedEmail.includes('<a href="/reviews">Reviews</a>'),'Do not change ordinary navigation links');
  assert.equal(publicEmailMarkup(protectedEmail),protectedEmail,'Email protection exceptions must be idempotent');
  for(const route of ['/namecheap','/about','/hosting/email'])assert.ok(pages.get(route).includes('<!--email_off-->'),route+' needs the Cloudflare email exception');
  assert.deepEqual([...pages.keys()].sort(), Object.keys(metadata).sort(), 'Every public page needs an SEO entry');
  const structure = require('./audit-seo-structure').auditPages(pages);
  assert.equal(structure.errors, 0, JSON.stringify(structure.pages.filter(page => page.errors.length).map(({route, errors}) => ({route, errors}))));
  for(const [file,size]of [[settings.favicon,192],[settings.touchIcon,180]]){
    const image=fs.readFileSync(path.join(__dirname,'../public',file));
    assert.equal(image.subarray(0,8).toString('hex'),'89504e470d0a1a0a',file+' must be a PNG');
    assert.equal(image.readUInt32BE(16),size,file+' needs its declared width');
    assert.equal(image.readUInt32BE(20),size,file+' needs a square aspect ratio');
  }
  const ico=fs.readFileSync(path.join(__dirname,'../public/favicon.ico'));
  assert.equal(ico.readUInt16LE(0),0);
  assert.equal(ico.readUInt16LE(2),1,'The browser fallback must be an ICO image');
  assert.equal(ico.readUInt16LE(4),3);
  for(const [index,size]of [16,32,48].entries()){
    const entry=6+16*index,bytes=ico.readUInt32LE(entry+8),offset=ico.readUInt32LE(entry+12);
    assert.equal(ico[entry],size);assert.equal(ico[entry+1],size);
    assert.ok(offset+bytes<=ico.length,'ICO frame must exist in the file');
    assert.equal(ico.subarray(offset,offset+8).toString('hex'),'89504e470d0a1a0a');
    assert.equal(ico.readUInt32BE(offset+16),size);assert.equal(ico.readUInt32BE(offset+20),size);
  }
  const titles = new Set();
  const descriptions = new Set();
  for (const [route, html] of pages) {
    const head = html.match(/<head>[\s\S]*?<\/head>/)[0];
    const title = decode(head.match(/<title>([^<]+)<\/title>/)[1]);
    const description = decode(head.match(/<meta name="description" content="([^"]+)"/)[1]);
    assert.ok(!titles.has(title), route + ' has a duplicate title'); titles.add(title);
    assert.ok(!descriptions.has(description), route + ' has a duplicate description'); descriptions.add(description);
    const canonicals = [...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
    assert.equal(canonicals.length, 1, route + ' needs one canonical in the head');
    assert.equal(canonicals[0][1], new URL(route, settings.origin).href);
    assert.ok(head.includes('<meta property="og:url" content="' + canonicals[0][1] + '"'));
    assert.ok(head.includes('name="twitter:description"'));
    assert.ok(head.includes('type="image/png" sizes="192x192" href="'+settings.favicon+'"'),route+' needs a stable raster search favicon');
    assert.ok(head.includes('type="image/x-icon" sizes="16x16 32x32 48x48" href="/favicon.ico"'),route+' needs the conventional browser fallback');
    assert.ok(head.includes('rel="apple-touch-icon" sizes="180x180" href="'+settings.touchIcon+'"'));
    const graph = JSON.parse(head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    const page = graph.find(node => ['WebPage', 'CollectionPage'].includes(node['@type']));
    assert.equal(page.url, canonicals[0][1]);
    assert.equal(page.name, title);
    assert.equal(page.description, description);
    assert.ok(graph.some(node => node['@type'] === 'Organization' && node.name === settings.author.name));
    assert.ok(graph.some(node => node['@type'] === 'Organization' && node.logo?.url === new URL(settings.favicon,settings.origin).href && node.logo.width===192 && node.logo.height===192),route+' publisher logo must identify the actual brand asset');
    assert.ok(!/>\s*Sumeet\s*<|By Sumeet|Research by Sumeet|Written by Sumeet|About Sumeet|Contact Sumeet|Meet Sumeet|I’m Sumeet/i.test(html), route + ' must not contain the previous personal author name');
    assert.ok(!graph.some(node => ['AggregateRating', 'Review', 'FAQPage', 'Product'].includes(node['@type'])), 'Do not turn sourced third-party ratings into native review stars');
    if (route.startsWith('/hosting/')) {
      const visibleProviders = [...html.matchAll(/data-category-provider="([^"]+)"/g)].map(([,id]) => id).sort();
      const list = graph.find(node => node['@type'] === 'ItemList');
      assert.equal(list.numberOfItems, visibleProviders.length, route + ' schema must describe the visible category matches');
      assert.deepEqual(list.itemListElement.map(item => new URL(item.url).pathname.slice(1)).sort(), visibleProviders);
      assert.ok(html.includes('id="category-'+route.split('/').at(-1)+'-sources"'),'A guide must keep its source section');
      for (const url of metadata[route].citations) assert.ok(html.includes('href="'+url.replaceAll('&','&amp;')+'"'),route+' must link to each cited source');
      assert.ok(!/<table\b[^>]*class="[^"]*pg-tier-table/.test(html), route + ' must not reuse shared-plan prices as category quotes');
      assert.ok(graph.find(node => node['@type'] === 'BreadcrumbList').itemListElement.length === 3);
    }
    if (route !== '/') {
      const breadcrumbs = graph.find(node => node['@type'] === 'BreadcrumbList');
      assert.equal(breadcrumbs.itemListElement.at(-1).item, canonicals[0][1]);
      assert.ok(html.includes('aria-label="Breadcrumb"'));
    }
    // India now has explicitly requested regional offers. Preserve the previous
    // presentation on retained global pages; shared search/model JSON is data.
    const regionalRoutes=['/','/reviews','/compare','/milesweb','/namehero','/top-10-hosting','/top-10-web-hosting-providers-in-india'];
    if(!regionalRoutes.includes(route))assert.ok(!/\bUSD\b|₹|\bINR\b/.test(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'')), route + ' must preserve its global currency presentation');
    assert.ok(!html.includes('src="data:image'), route + ' must use cacheable image files');
    for (const [tag, src] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/g)) {
      assert.ok(/\balt="[^"]*"/.test(tag), route + ' image needs alternative text or an explicit decorative alt');
      assert.ok(/\bwidth="\d+"/.test(tag) && /\bheight="\d+"/.test(tag), route + ' image needs reserved dimensions');
      assert.ok(src.startsWith('/') && fs.existsSync(path.join(__dirname, '..', 'public', src.slice(1))), route + ' image file is missing');
    }
    for (const [, table] of html.matchAll(/<table class="pg-table pg-tier-table"[^>]*>([\s\S]*?)<\/table>/g)) {
      assert.ok(!/Advertised renewal rate|Standard annual price/.test(table), 'The removed plan-table row must stay removed');
    }
  }
  console.log(`SEO checks passed: ${pages.size} unique titles/descriptions, canonicals, social tags, structured data, breadcrumbs and image files.`);
}

function request(base, route, headers = {}) {
  return new Promise((resolve, reject) => {
    http.get(base + route, {headers}, response => {
      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('end', () => resolve({status: response.statusCode, headers: response.headers, body: Buffer.concat(chunks)}));
      response.on('error', reject);
    }).on('error', reject);
  });
}

async function verifyRoutes(base, pages) {
  for(const [route,type]of [[settings.favicon,/image\/png/],[settings.touchIcon,/image\/png/],['/favicon.ico',/image\/(?:x-icon|vnd\.microsoft\.icon)/]]){
    const response=await request(base,route,{Host:new URL(settings.origin).hostname,'User-Agent':'Googlebot-Image/1.0'});
    assert.equal(response.status,200,route+' must be crawlable');
    assert.match(response.headers['content-type'],type,route+' must have an image MIME type');
    assert.deepEqual(response.body,fs.readFileSync(path.join(__dirname,'../public',route)),route+' must serve the image rather than an HTML fallback');
    if(!settings.preview)assert.ok(!/noindex/.test(response.headers['x-robots-tag']||''),route+' must not block public image indexing');
  }
  const edge = JSON.parse(fs.readFileSync(path.join(__dirname,'../vercel.json'),'utf8')).routes[0];
  assert.equal(edge.src,'/(.*)');
  assert.equal(edge.continue,true,'Security headers must continue to static files and application routes');
  assert.deepEqual(edge.headers,{...securityHeaders,'Strict-Transport-Security':hsts},'CDN and Express security policies must match');
  for(const route of ['/','/hostinger','/premium-content.css','/premium.js','/brand-mark-premium.svg','/robots.txt','/missing-security-page','/HOSTINGER/']){
    const response = await request(base,route);
    for(const [name,value]of Object.entries(securityHeaders))assert.equal(response.headers[name.toLowerCase()],value,route+' must include '+name);
  }
  const secure = await request(base,'/',{'X-Forwarded-Proto':'https'});
  assert.equal(secure.headers['strict-transport-security'],hsts,'HTTPS responses need the existing HSTS duration');
  const plainHttp = await request(base,'/');
  assert.equal(plainHttp.headers['strict-transport-security'],undefined,'Do not publish an HTTPS-only policy on local plain HTTP');
  const map = await request(base, '/sitemap.xml');
  assert.equal(map.status, 200);
  assert.match(map.headers['content-type'], /application\/xml/);
  const locations = [...map.body.toString().matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => decode(url));
  assert.deepEqual(locations.sort(), [...pages.keys()].map(route => new URL(route, settings.origin).href).sort());
  const previewRobots = await request(base, '/robots.txt');
  assert.ok(previewRobots.body.includes('Disallow: /'));
  const publicRobots = await request(base, '/robots.txt', {Host: new URL(settings.origin).hostname});
  assert.equal(publicRobots.status,200);
  assert.ok(publicRobots.body.includes(settings.preview ? 'Disallow: /' : 'Allow: /'));
  assert.ok(publicRobots.body.includes(settings.origin + '/sitemap.xml'));
  if(!settings.preview){
    const policy=publicRobots.body.toString();
    assert.match(policy,/User-agent: \*\nAllow: \/\n/);
    assert.ok(!/^Disallow:\s*\S/m.test(policy),'Public search and AI crawlers must not be blocked');
    for(const agent of aiAgents){
      assert.ok(policy.includes('User-agent: '+agent+'\n'),agent+' needs explicit permission');
      const response=await request(base,'/reviews',{Host:new URL(settings.origin).hostname,'User-Agent':agent});
      assert.equal(response.status,200,agent+' must receive the public page');
      assert.equal(response.headers['x-robots-tag'],publicIndexing);
    }
  }
  const llms=await request(base,'/llms.txt',{Host:new URL(settings.origin).hostname});
  assert.equal(llms.status,200);
  assert.match(llms.headers['content-type'],/text\/plain/);
  assert.equal(llms.headers['cache-control'],'no-cache');
  for(const route of pages.keys())assert.ok(llms.body.includes(']('+new URL(route,settings.origin).href+')'),route+' must be discoverable in the LLM index');
  for (const encoding of ['br', 'gzip', 'identity']) {
    const response = await request(base, '/', {'Accept-Encoding': encoding});
    assert.equal(response.status, 200);
    assert.match(response.headers.vary, /Accept-Encoding/);
    const decoded = encoding === 'br' ? brotliDecompressSync(response.body) : encoding === 'gzip' ? gunzipSync(response.body) : response.body;
    assert.equal(decoded.toString(), pages.get('/'));
    if (encoding !== 'identity') assert.equal(response.headers['content-encoding'], encoding);
    assert.equal(response.headers['x-robots-tag'], 'noindex, nofollow');
  }
  const redirect = await request(base, '/HOSTINGER/?ref=example');
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.location, '/hostinger?ref=example');
  const variant = await request(base, '/compare?first=hostinger');
  assert.ok(variant.body.includes('href="' + settings.origin + '/compare"'));
  for (const [legacy, current] of [['/review-hostinger', '/hostinger'], ['/category-cpanel', '/hosting/cpanel'], ['/hosting-demo.html', '/'], ['/index.html', '/']]) {
    const response = await request(base, legacy);
    assert.equal(response.status, 308, legacy + ' must redirect permanently');
    assert.equal(response.headers.location, current);
  }
  for (const route of ['/reviews', '/hosting-types']) {
    assert.ok(pages.has(route), route + ' needs a standalone page');
    assert.ok(!route.includes('#'));
  }
  const missing = await request(base, '/missing-seo-page', {Host: new URL(settings.origin).hostname});
  assert.equal(missing.status, 404);
  assert.equal(missing.headers.location, undefined);
  assert.equal(missing.headers['x-robots-tag'], 'noindex, nofollow');
  assert.equal(missing.headers['cache-control'], 'no-store');
  assert.ok(missing.body.includes('Go to home page'));
  for (const route of ['/premium-preview/', '/premium-preview/company.html?provider=hostinger']) {
    const preview = await request(base, route, {Host: new URL(settings.origin).hostname});
    assert.equal(preview.status, 200);
    assert.equal(preview.headers['x-robots-tag'], 'noindex, nofollow');
  }
  const image = pages.get('/').match(/src="(\/images\/[^"\s]+)"/)[1];
  const asset = await request(base, image);
  assert.equal(asset.status, 200);
  assert.match(asset.headers['cache-control'], /immutable/);
  console.log('SEO HTTP checks passed: sitemap, robots policies, canonical query variants, permanent redirects, Brotli/Gzip, image caching, prototype noindex and useful 404 pages.');
}

module.exports = {verifyPages, verifyRoutes};
