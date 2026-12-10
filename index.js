const express = require('express');
const path = require('path');
const getPages = require('./editorial-site');
const {brotliCompressSync, gzipSync, constants} = require('node:zlib');
const {sitemap, settings, metadata} = require('./seo-site');
const {robotsText, llmsText, publicIndexing} = require('./crawler-policy');
const notFound = require('./not-found');
const {securityHeaders, hsts} = require('./response-headers');
const app = express();
const port = process.env.PORT || 3000;
const encodedPages = new Map();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.disable('x-powered-by');
Object.defineProperty(app.locals, 'sitePages', {enumerable: true, get: getPages});

const isPreview = req => settings.preview || /^(?:localhost|127\.0\.0\.1|\[?::1\]?)$/i.test(req.hostname);
app.use((req, res, next) => {
  res.set(securityHeaders);
  if(req.secure || req.get('X-Forwarded-Proto')?.split(',')[0].trim()==='https')res.set('Strict-Transport-Security',hsts);
  if (isPreview(req)) res.set('X-Robots-Tag', 'noindex, nofollow');
  next();
});
app.use('/premium-preview', (_req, res, next) => {
  res.set('X-Robots-Tag', 'noindex, nofollow');
  next();
});
app.use('/images', express.static(path.join(__dirname, 'public', 'images'), {maxAge: '1y', immutable: true}));
app.use(express.static(path.join(__dirname, 'public'), {maxAge: '7d'}));

// A reviewable design preview stays out of public search/discovery endpoints.
app.get('/dubai-preview/', (_req, res) => {
  res.set({'X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store'}).type('html')
    .send(getPages().get('/').replace(/(<meta name="robots" content=")[^"]*(")/, '$1noindex, nofollow$2'));
});

app.get('/robots.txt', (req, res) => {
  res.set('Cache-Control', 'no-cache').type('text').send(robotsText(settings.origin,isPreview(req)));
});
app.get('/sitemap.xml', (_req, res) => {
  res.set('Cache-Control', 'no-cache').type('application/xml').send(sitemap(getPages().keys()));
});
app.get('/llms.txt', (_req, res) => {
  res.set('Cache-Control', 'no-cache').type('text').send(llmsText(settings.origin,metadata));
});

app.get('*', (req, res, next) => {
  const pages = getPages();
  const legacyPath = req.path.match(/^\/(?:review-([a-z]+)|category-([a-z]+))\/?$/i);
  const legacyTarget = legacyPath ? legacyPath[1] ? '/' + legacyPath[1].toLowerCase() : '/hosting/' + legacyPath[2].toLowerCase() : null;
  if (legacyTarget && pages.has(legacyTarget)) return res.redirect(308, legacyTarget);
  if (['/index.html', '/hosting-demo.html'].includes(req.path)) return res.redirect(308, '/');
  const normalized = req.path.toLowerCase().replace(/\/+$/, '') || '/';
  if (normalized !== req.path && pages.has(normalized)) {
    const query = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
    return res.redirect(308, normalized + query);
  }
  const page = pages.get(req.path);
  if (!page) return next();
  if (!isPreview(req)) res.set('X-Robots-Tag', publicIndexing);
  res.set('Cache-Control', 'no-cache').type('html').vary('Accept-Encoding');
  const encoding = req.acceptsEncodings('br', 'gzip', 'identity');
  if (!encoding) return res.status(406).send('No supported content encoding.');
  if (encoding === 'identity') return res.send(page);
  let cached = encodedPages.get(req.path);
  if (!cached || cached.html !== page) {
    cached = {html: page};
    encodedPages.set(req.path, cached);
  }
  if (!cached[encoding]) cached[encoding] = encoding === 'br'
    ? brotliCompressSync(page, {params: {[constants.BROTLI_PARAM_QUALITY]: 5}})
    : gzipSync(page);
  res.set('Content-Encoding', encoding).send(cached[encoding]);
});

app.use(notFound);

if (require.main === module) {
  app.listen(port, () => console.log(`Server listening on port ${port}`));
}

module.exports = app;
