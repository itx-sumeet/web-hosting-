// Read-only inspection. This does not publish content or submit URLs to a search engine.
const fs = require('node:fs');
const path = require('node:path');
const {settings, metadata} = require('../seo-site');
const routes = [...Object.keys(metadata), '/robots.txt', '/sitemap.xml'];
const plain = html => html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
async function inspect(route) {
  try {
    const response = await fetch(settings.origin + route, {signal: AbortSignal.timeout(15000)});
    const html = await response.text();
    const pageStart = html.search(/<(?:article|div)\b[^>]*\bdata-page=/);
    const footerStart = html.indexOf('<footer class="site-footer"');
    const content = (pageStart >= 0 ? html.slice(pageStart, footerStart >= 0 ? footerStart : undefined) : html)
      .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
    const headings = [...content.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)]
      .map(([,level,text]) => ({level:Number(level),text:plain(text)}));
    const headingIssues = [];
    let previousLevel = 0;
    for (const heading of headings) {
      if (heading.level > previousLevel+1) headingIssues.push('Skipped level before '+heading.text);
      if (!heading.text) headingIssues.push('Empty H'+heading.level);
      previousLevel = heading.level;
    }
    return {
      route, status: response.status, url: response.url,
      title: html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || null,
      description: html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)/i)?.[1] || null,
      canonical: html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)/i)?.[1] || null,
      h1: [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(match => plain(match[1])),
      structuredData: /application\/ld\+json/i.test(html),
      headings, headingIssues,
      mainLandmarks: (html.match(/<main\b/g) || []).length,
      robots: html.match(/<meta[^>]*name="robots"[^>]*content="([^"]*)/i)?.[1] || null,
      indexingHeader: response.headers.get('x-robots-tag'),
      words: plain(html).split(/\s+/).length, htmlBytes: Buffer.byteLength(html)
    };
  } catch (error) {
    return {route, error: error.message, code: error.cause?.code};
  }
}
(async () => {
  const inspected = [];
  for (let i = 0; i < routes.length; i += 4) {
    const batch = await Promise.allSettled(routes.slice(i, i + 4).map(inspect));
    for (const result of batch) {
      if (result.status === 'rejected') throw result.reason;
      inspected.push(result.value);
    }
  }
  const report = {origin: settings.origin, capturedAt: new Date().toISOString(),
    endpoints: inspected.filter(page => page.route.endsWith('.txt') || page.route.endsWith('.xml')),
    pages: inspected.filter(page => !page.route.endsWith('.txt') && !page.route.endsWith('.xml'))};
  fs.writeFileSync(path.join(__dirname, '..', 'data', 'seo-live-audit.json'), JSON.stringify(report, null, 2) + '\n');
  for (const page of inspected) console.log(page.route + ': ' + (page.status || page.error));
})().catch(error => {console.error(error); process.exitCode = 1;});
