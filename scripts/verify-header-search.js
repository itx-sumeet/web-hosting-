const assert = require('node:assert/strict');
const {findSearchSuggestions} = require('../public/premium');

module.exports = pages => {
  const readIndex = html => JSON.parse(html.match(/id="site-search-index">([\s\S]*?)<\/script>/)[1]);
  const index = readIndex(pages.get('/'));
  assert.deepEqual(index.map(entry => entry.path).sort(), [...pages.keys()].sort(), 'Search must include every public page exactly once');
  for (const [route, html] of pages) {
    assert.deepEqual(readIndex(html), index, route+' needs the complete site search');
    assert.ok(html.includes('role="combobox"') && html.includes('aria-controls="site-search-results"'), route+' needs an accessible search input');
  }
  for (const entry of index) {
    assert.ok(entry.title && entry.type && entry.keywords, entry.path+' needs a useful search label and keywords');
    assert.equal(findSearchSuggestions(index, entry.title)[0].path, entry.path, entry.title+' must rank first for its exact name');
  }
  for (const [query, path] of [['  HOSTINGER  ','/hostinger'], ['VPS','/hosting/vps'], ['cPanel','/hosting/cpanel'], ['Hosting.COM','/hosting'], ['compare','/compare'], ['Brotli','/compression']]) {
    assert.equal(findSearchSuggestions(index, query)[0].path, path, query+' must find the relevant page');
  }
  assert.deepEqual(findSearchSuggestions(index, 'zzzz-no-such-page'), [], 'Unmatched queries must not return unrelated pages');
  assert.deepEqual(findSearchSuggestions(index, '<script>alert(1)</script>'), [], 'Markup must be handled as plain search text');
  assert.equal(findSearchSuggestions(index, 'hosting', 3).length, 3, 'Suggestions must respect the display limit');
  assert.equal(findSearchSuggestions(index, 'host')[0].type, 'Company review', 'Company names should lead broad name-prefix searches');
  for(const p of require('../data/additional-providers'))assert.equal(index.find(entry=>entry.path==='/'+p.id).type,'Company review',p.name+' must share the company-review search category');
  const popular = findSearchSuggestions(index, '');
  assert.equal(new Set(popular.map(entry => entry.path)).size, popular.length, 'Popular suggestions must not repeat destinations');
  assert.ok(popular.every(entry => pages.has(entry.path)), 'Popular suggestions must point to existing pages');
  console.log(`Header search checks passed: all ${pages.size} pages indexed, exact-name ranking, company/service queries, empty and unmatched searches.`);
};
