const assert = require('node:assert/strict');
const context = require('../data/dubai-provider-context');
const directory = require('../data/directory-products');
const catalogue = require('../data/provider-catalogue');
const {format} = require('../public/price-format');

module.exports = pages => {
  assert.deepEqual(Object.keys(context), directory.order, 'Local context must cover the actual review directory');
  for (const id of directory.order) {
    const entry = context[id];
    assert.equal(entry.offerSource, directory.companies[id].products.all.source, id + ' must link to its own offer');
    for (const key of ['uaeAvailability','productLocation','aedBilling','dubaiPerformance']) {
      const check = entry[key];
      assert.ok(['unverified','not-measured','confirmed','unavailable'].includes(check.status));
      if (['confirmed','unavailable'].includes(check.status)) {
        assert.match(check.checked, /^\d{4}-\d{2}-\d{2}$/);
        assert.ok(new URL(check.source).protocol === 'https:', id + ' local conclusion needs a source');
      } else {
        assert.equal(check.checked, null, id + ' must not imply an unperformed local check');
      }
    }
    const html = pages.get('/' + id);
    assert.equal((html.match(/class="dx-buyer-notes"/g) || []).length, 1, id + ' needs one visible Dubai evidence note');
    assert.ok(html.includes(entry.offerSource.replaceAll('&','&amp;')));
    assert.ok(html.includes('Dubai speed and uptime have not been measured.'));
  }
  const home = pages.get('/');
  assert.match(home, /Web hosting reviews\.<br><span>Made simple\./);
  for (const id of ['dubai-fit','providers','costs','method','guides']) {
    assert.ok(home.includes('href="#' + id + '"'));
    assert.ok(home.includes('id="' + id + '"'));
  }
  const readingOrder = ['dubai-fit','dx-uae-title','providers','costs','guides','method','pg-faq-title']
    .map(id => home.indexOf('id="' + id + '"'));
  assert.ok(readingOrder.every((position, index) => position >= 0 && (!index || position > readingOrder[index - 1])),
    'The homepage must show hosting types, UAE providers, company reviews, costs, guides and review information in order');
  const plan = catalogue.hostinger.plans[0];
  assert.ok(home.includes(format(plan.firstPayment)), 'The cost illustration must retain its recorded total and calculation qualifier');
  assert.ok(home.includes(plan.billing));
  assert.ok(home.includes('datetime="' + plan.priceChecked + '"'));
  for (const [route, html] of pages) {
    assert.equal((html.match(/href="\/apple.css\?v=/g) || []).length, 1, route + ' needs one versioned theme');
    assert.equal((html.match(/src="\/dubai.js\?v=/g) || []).length, 1, route + ' needs one chapter enhancement');
    assert.ok(!/22 Dubai providers|fastest host in Dubai|Dubai-tested/i.test(html), route + ' must not invent local qualification');
  }
  console.log(`Dubai checks passed: ${directory.order.length} scoped buyer notes, honest local evidence, sourced cost example, chapter links and versioned assets on ${pages.size} pages.`);
};
