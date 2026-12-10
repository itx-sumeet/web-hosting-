const assert = require('node:assert/strict');
const data = require('../data/uae-hosting');
const directory = require('../data/directory-products');
const context = require('../data/dubai-provider-context');
const {metadata} = require('../seo-site');
const sources = require('../research/uae-hosting-sources-2026-12-10.json');
const encode = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

module.exports = pages => {
  const expected = ['aeserver','bigcloudy','buzinessware','tasjeel','bigbang-its','gcc-web-hosting','aspgulf','ehdf'];
  assert.deepEqual(data.providers.map(p=>p.id),expected);
  assert.equal(data.business.length,6);
  assert.equal(data.enterprise.length,2);
  const collection = pages.get(data.comparisonPath);
  assert.ok(collection,'The UAE collection must have its own canonical page');
  assert.deepEqual([...collection.matchAll(/data-uae-provider="([^"]+)"/g)].map(m=>m[1]),expected);
  assert.deepEqual(metadata[data.comparisonPath].itemLinks.map(item=>item.path),expected.map(id=>'/'+id));
  for (const route of ['/','/reviews','/top-10-hosting']) assert.ok(pages.get(route).includes('href="'+data.comparisonPath+'"'),route+' must expose the UAE collection');
  const comparison = JSON.parse(pages.get('/compare').match(/const plans = ([\s\S]*?);\s*const picker =/)[1]);
  for (const p of data.providers) {
    const review = pages.get('/'+p.id);
    assert.ok(review,p.id+' must have a separate review');
    for (const route of ['/','/reviews']) assert.ok(pages.get(route).includes('data-provider-id="'+p.id+'"'),p.id+' must appear in the shared directory');
    assert.ok(directory.order.includes(p.id));
    const record = sources.providers.find(item=>item.id===p.id);
    for (const key of ['price','term','firstPayment','renewal','location']) assert.equal(record[key],p[key],p.id+' published '+key+' must match its dated source record');
    if (p.regionalOffer) {
      const row = collection.match(new RegExp('<article class="uae-provider" data-uae-provider="'+p.id+'"[\\s\\S]*?</article>'))[0];
      for (const value of [p.base,p.plan,p.term,p.location,p.reviewScopeNote,p.tradeoff]) assert.ok(row.includes(encode(value)),p.id+' must explain its regional offer');
      assert.ok(row.includes('href="'+p.source+'"')&&row.includes('View UAE plans'));
      assert.ok(row.includes('Read global review'));
      assert.ok(!row.includes('/compare?first='+p.id),'A regional offer must not silently open the global comparison');
      assert.notEqual(comparison[p.id].source,p.source);
      assert.notEqual(directory.companies[p.id].products.all.price,p.price);
      assert.equal(context[p.id].aedBilling.status,'unverified','UAE-storefront pricing must not qualify the global product');
      assert.ok(!data.newProviders.some(provider=>provider.id===p.id));
      continue;
    }
    for (const value of [p.base,p.plan,p.term,p.renewal,p.location]) assert.ok(review.includes(encode(value)),p.id+' must retain its sourced offer and location scope');
    assert.ok(review.includes('No independent speed, uptime or support-response test was performed'));
    assert.ok(review.includes('no customer-review score is assigned'));
    assert.ok(!review.includes('Serving a U.S. audience')&&!review.includes('Buying hosting from India'));
    assert.equal(comparison[p.id].source,p.source);
    assert.equal(directory.companies[p.id].products.all.price,p.price);
    assert.equal(context[p.id].companyBase,p.base);
    for (const source of p.sources) assert.ok(review.includes(encode(source.url)));
  }
  assert.equal(data.byId.aeserver.price,'AED 18.75/mo');
  assert.equal(data.byId.tasjeel.firstPayment,'AED 460 for one year, excluding VAT (published annual amount)');
  assert.equal(data.byId['gcc-web-hosting'].currency,'USD');
  assert.equal(context['gcc-web-hosting'].productLocation.status,'unverified');
  assert.equal(context.tasjeel.productLocation.status,'confirmed');
  assert.equal(data.byId.aspgulf.price,null);
  assert.equal(data.byId.ehdf.price,null);
  assert.equal(data.newProviders.length,7,'BigCloudy must reuse its existing review');
  assert.equal(directory.order.filter(id=>id==='bigcloudy').length,1,'Keep one BigCloudy company in the shared directory');
  assert.equal(data.byId.bigcloudy.price,'AED 6.57/mo');
  assert.equal(data.byId.bigcloudy.firstPayment,'AED 236.52 for 36 months (calculated, before taxes and extras)');
  console.log('UAE checks passed: eight listed providers, six business hosts, two enterprise providers, seven new profiles and a separately scoped BigCloudy UAE offer.');
};
