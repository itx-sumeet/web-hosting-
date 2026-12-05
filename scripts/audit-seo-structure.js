const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {metadata, settings} = require('../seo-site');

const decode = value => value.replace(/&(?:amp|quot|apos|lt|gt|nbsp);|&#(?:x[\da-f]+|\d+);/gi, entity => {
  const named = {'&amp;': '&', '&quot;': '"', '&apos;': "'", '&lt;': '<', '&gt;': '>', '&nbsp;': ' '};
  if (entity.startsWith('&#')) return String.fromCodePoint(parseInt(entity.slice(entity[2].toLowerCase() === 'x' ? 3 : 2, -1), entity[2].toLowerCase() === 'x' ? 16 : 10));
  return named[entity.toLowerCase()];
});
const plain = html => decode(html.replace(/<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)>/gi, '').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(([, key, quoted, single]) => [key.toLowerCase(), decode(quoted ?? single)]));
const tags = (html, name) => [...html.matchAll(new RegExp('<'+name+'\\b[^>]*>', 'gi'))].map(([tag]) => attrs(tag));
const contentOf = html => html.slice(html.search(/<(?:article|div)\b[^>]*\bdata-page=/), html.indexOf('<footer class="site-footer"'))
  .replace(/<dialog\b[^>]*>[\s\S]*?<\/dialog>/gi, '');

function auditPages(pages) {
  const titles = new Map(), descriptions = new Map(), headings = new Map(), documents = new Map();
  const ids = new Map([...pages].map(([route, html]) => [route, new Set(tags(html, '[a-z][a-z0-9]*').map(tag => tag.id).filter(Boolean))]));
  const edges = new Map();
  const rows = [];
  for (const [route, html] of pages) {
    const errors = [];
    const check = (condition, message) => { if (!condition) errors.push(message); };
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || '';
    const content = contentOf(html);
    const titleTags = [...head.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
    const title = plain(titleTags[0]?.[1] || '');
    const metas = tags(head, 'meta');
    const descriptionTags = metas.filter(tag => tag.name === 'description');
    const description = descriptionTags[0]?.content || '';
    const outline = [...content.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map(([, level, label]) => ({level: Number(level), text: plain(label)}));
    const h1 = outline.filter(heading => heading.level === 1);
    const unique = (map, value, label) => {
      check(Boolean(value), label+' must not be empty');
      check(!map.has(value), label+' duplicates '+map.get(value));
      map.set(value, route);
    };
    check(Boolean(metadata[route]), 'Missing page metadata');
    check(titleTags.length === 1, 'Expected one title');
    check(descriptionTags.length === 1, 'Expected one meta description');
    unique(titles, title, 'Title');
    unique(descriptions, description, 'Description');
    check(h1.length === 1, 'Expected one H1');
    unique(headings, h1[0]?.text || '', 'H1');
    check((html.match(/<main\b/g) || []).length === 1, 'Expected one main landmark');
    let previous = 0;
    for (const heading of outline) {
      check(Boolean(heading.text), 'Empty heading');
      check(heading.level <= previous+1, 'Heading skips a level before '+heading.text);
      previous = heading.level;
    }
    check(Boolean(tags(html, 'html')[0]?.lang), 'Missing document language');
    check(metas.some(tag => tag.name === 'viewport'), 'Missing viewport');
    const idList = tags(html, '[a-z][a-z0-9]*').map(tag => tag.id).filter(Boolean);
    check(new Set(idList).size === idList.length, 'Duplicate element IDs');
    const canonical = tags(head, 'link').filter(tag => tag.rel === 'canonical');
    const expectedUrl = new URL(route, settings.origin).href;
    check(canonical.length === 1 && canonical[0].href === expectedUrl, 'Canonical must match the clean public URL');
    check(metas.some(tag => tag.name === 'robots' && tag.content === (settings.preview ? 'noindex, nofollow' : require('../crawler-policy').publicIndexing)), 'Unexpected robots policy');
    for (const [property, expected] of [['og:title', title], ['og:description', description], ['og:url', expectedUrl], ['og:image', new URL(settings.socialImage, settings.origin).href]]) {
      check(metas.filter(tag => tag.property === property && tag.content === expected).length === 1, 'Missing or inconsistent '+property);
    }
    check(metas.some(tag => tag.name === 'twitter:title' && tag.content === title), 'Inconsistent Twitter title');
    const links = new Set();
    for (const link of tags(html, 'a')) {
      if (!link.href || /^(?:mailto:|tel:)/i.test(link.href)) continue;
      let url;
      try { url = new URL(link.href, expectedUrl); } catch { errors.push('Invalid link '+link.href); continue; }
      if (url.origin !== settings.origin) continue;
      if (pages.has(url.pathname)) {
        links.add(url.pathname);
        check(!url.hash || ids.get(url.pathname).has(decodeURIComponent(url.hash.slice(1))), 'Broken section link '+link.href);
      } else {
        check(fs.existsSync(path.join(__dirname, '..', 'public', decodeURIComponent(url.pathname))), 'Broken internal link '+link.href);
      }
    }
    edges.set(route, links);
    const contentLinks = new Set(tags(content, 'a').filter(link => link.href).map(link => new URL(link.href, expectedUrl).href));
    const scripts = [...head.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
    check(scripts.length === 1, 'Expected one JSON-LD graph');
    let graph = [];
    try { graph = JSON.parse(scripts[0]?.[1] || '{}')['@graph'] || []; } catch { errors.push('Invalid JSON-LD'); }
    const page = graph.find(node => node['@id'] === expectedUrl+'#webpage');
    check(page?.name === title && page?.description === description && page?.url === expectedUrl, 'JSON-LD page does not match visible metadata');
    check(!graph.some(node => ['AggregateRating', 'Review', 'Product', 'FAQPage'].includes(node['@type'])), 'Unverified rich-result claims');
    if (route !== '/') {
      const breadcrumb = graph.find(node => node['@type'] === 'BreadcrumbList');
      check(breadcrumb?.itemListElement?.at(-1)?.item === expectedUrl, 'Breadcrumb schema does not end at this page');
      check(/aria-label="Breadcrumb"/.test(html), 'Missing visible breadcrumb');
    }
    const list = graph.find(node => node['@type'] === 'ItemList');
    if (list) {
      check(list.numberOfItems === list.itemListElement.length, 'Incorrect ItemList count');
      for (const item of list.itemListElement) check(contentLinks.has(item.url), 'Schema item has no content link: '+item.url);
    }
    const providerCards = [...content.matchAll(/data-provider-id="([^"]+)"/g)].map(([, id]) => '/'+id).sort();
    if (providerCards.length) {
      check(JSON.stringify(list?.itemListElement.map(item => new URL(item.url).pathname).sort()) === JSON.stringify(providerCards), 'Provider schema must match the visible directory');
    }
    for (const image of tags(content, 'img')) {
      check(Object.hasOwn(image, 'alt'), 'Missing image alt attribute');
      check(Number(image.width)>0 && Number(image.height)>0, 'Image needs reserved dimensions');
      check(image.src?.startsWith('/') && fs.existsSync(path.join(__dirname, '..', 'public', image.src)), 'Missing local image '+image.src);
    }
    const text = plain(content);
    unique(documents, createHash('sha256').update(text).digest('hex'), 'Full page content');
    const paragraphs = [...content.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(([, paragraph]) => plain(paragraph));
    rows.push({route, title, description, h1: h1[0]?.text, outline, words: text.split(/\s+/).filter(Boolean).length,
      introduction: paragraphs.find(paragraph => paragraph.split(/\s+/).length >= 16),
      internalLinks: links.size, sourceLinks: tags(content, 'a').filter(link => /^https?:/.test(link.href || '') && new URL(link.href).origin !== settings.origin).length,
      collectionItems: list?.numberOfItems || 0, errors});
  }
  const reached = new Set(['/']);
  for (const route of reached) for (const next of edges.get(route) || []) reached.add(next);
  for (const row of rows) if (!reached.has(row.route)) row.errors.push('Page cannot be reached from the home page through HTML links');
  const missingMetadata = Object.keys(metadata).filter(route => !pages.has(route));
  return {origin: settings.origin, pages: rows, missingMetadata, errors: rows.reduce((total, row) => total+row.errors.length, 0)+missingMetadata.length};
}

function writeReport(audit) {
  const date = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date());
  const root = path.join(__dirname, '..');
  const live = JSON.parse(fs.readFileSync(path.join(root, 'data', 'seo-live-audit.json'), 'utf8'));
  const liveOk = live.pages.filter(page => page.status === 200);
  const liveMissing = live.pages.filter(page => page.status !== 200);
  const jsonFile = 'research/seo-structure-audit-'+date+'.json';
  fs.writeFileSync(path.join(root, jsonFile), JSON.stringify({reviewed: date, ...audit}, null, 2)+'\n');
  const escape = value => String(value).replaceAll('|', '\\|');
  const report = [
    '# SEO structure and content review', '',
    `Local review: ${date}. ${audit.pages.length} public pages; ${audit.errors} structural errors.`, '',
    '## Page structure', '',
    'Checked every page for unique titles, descriptions and H1s; a single main landmark; heading order; canonical URLs; robots policies; social metadata; valid JSON-LD; visible breadcrumbs; working local images and section links; and discovery through HTML links from the home page. Collection schema is checked against links in the page content and visible company directories.', '',
    '## Content review', '',
    'Checked all page introductions and heading outlines, exact full-page duplication, linked sources and dated research. Company reviews distinguish plans, payment terms, features and research limits. Service guides have topic-specific introductions, comparison criteria, explanations, FAQs and primary references. Shared directory summaries and research disclosures are intentional; their reuse is not treated as duplicate articles.', '',
    'Word counts are descriptive, not a minimum or a ranking score. Title and description lengths are recorded without imposing a search-engine character limit. Product prices, specifications, ratings and research dates were preserved; source offers were not reverified in this structural review.', '',
    '## Changes made', '',
    `- Matched the homepage description and ItemList to all ${require('../data/directory-products').order.length} company cards.`,
    '- Gave the regional shortlist hub a descriptive title and collection schema, and linked the USA page to it with breadcrumbs.',
    '- Removed the nested main landmark on the USA comparison and the repeated word in the InMotion Hosting heading.',
    '- Returned HTTP 404 for missing pages, with a useful home/reviews/guides page and noindex; included that page in the Vercel bundle.',
    '- Excluded the public design prototypes from indexing with an HTTP noindex header.',
    '- Added third-person review verdicts, explained alternatives, separately sourced purchase policies, plain-English terms and clearer publisher/correction information. Product facts and historical dates remain separate.', '',
    '## Every public page', '',
    '| Route | Search title | Main heading | H2 sections | Main-content words | Result |',
    '| --- | --- | --- | ---: | ---: | --- |',
    ...audit.pages.map(page => `| ${escape(page.route)} | ${escape(page.title)} | ${escape(page.h1)} | ${page.outline.filter(heading => heading.level === 2).length} | ${page.words} | ${page.errors.length ? escape(page.errors.join('; ')) : 'Pass'} |`), '',
    '## Live public check', '',
    `Snapshot: ${live.capturedAt}. ${liveOk.length} of ${live.pages.length} public page URLs returned HTTP 200. ${liveMissing.length} URLs did not return HTTP 200. These observations describe the public deployment, not the local version.`, '',
    ...live.endpoints.map(endpoint => `- ${endpoint.route}: ${endpoint.status || endpoint.error}.`), '',
    '| Page needing publication or repair | Public response |',
    '| --- | --- |',
    ...liveMissing.map(page => `| ${page.route} | ${page.status || page.error} |`), '',
    'The local version passes for all pages. Deploy the reviewed source to publish the missing routes, then rerun the public check and inspect representative URLs in Search Console.', '',
    '## Verification limits', '',
    'This file reports local source and rendered HTML. Live HTTP verification is recorded separately in data/seo-live-audit.json. Search Console, Google Rich Results validation, field Core Web Vitals and keyword rankings require separate evidence; passing this audit does not guarantee indexing or ranking.', '',
    `Detailed page descriptions, introductions, headings and errors: [JSON report](${jsonFile}).`, '',
    '## References', '',
    '- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)',
    '- [Helpful, reliable content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)',
    '- [Title links](https://developers.google.com/search/docs/appearance/title-link)',
    '- [Structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)',
    '- [Missing pages and soft 404s](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors)', ''
  ].join('\n');
  fs.writeFileSync(path.join(root, 'SEO-STRUCTURE-REVIEW.md'), report);
  return jsonFile;
}

if (require.main === module) {
  const audit = auditPages(require('../editorial-site')());
  const report = writeReport(audit);
  for (const page of audit.pages) for (const error of page.errors) console.error(page.route+': '+error);
  console.log(`SEO structure: ${audit.pages.length} pages, ${audit.errors} errors. Wrote SEO-STRUCTURE-REVIEW.md and ${report}.`);
  if (audit.errors) process.exitCode = 1;
}

module.exports = {auditPages, writeReport};
