const assert = require('node:assert/strict');
const {companies,labels} = require('../data/directory-products');
const details = require('../data/provider-details.json');
const extraProviders = require('../data/additional-providers');
const encode = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

module.exports = pages => {
  assert.deepEqual(Object.keys(labels),['all','wordpress','vps','woocommerce']);
  assert.deepEqual(Object.keys(companies).sort(),[...Object.keys(details.providers),...extraProviders.map(p=>p.id)].sort());
  for(const id of Object.keys(details.providers)){
    const company=companies[id];
    for(const type of ['wordpress','vps']){
      const entry=company.products[type];
      assert.ok(entry,id+' needs a '+type+' offer or an explicit verification gap');
      const source=details.providers[id].products.find(p=>p.source===entry.source && p.category===type);
      if(source){
        assert.equal(entry.price,source.price,id+' must use its '+type+' product price');
        assert.equal(entry.term,source.term,id+' must preserve the matching payment period');
        assert.equal(entry.features.join('; '),source.features.join('; '),id+' must show the matching product features');
      }else assert.equal(entry.status,'global-unconfirmed');
    }
  }
  for(const provider of extraProviders){
    const company=companies[provider.id],offer=company.products.all;
    for(const key of ['price','term','features','checked','source'])assert.deepEqual(offer[key],provider[key],provider.name+' must keep its sourced '+key);
    assert.equal(offer.plan,provider.plan);
    assert.equal(!!company.products.wordpress,['managed-wordpress','wordpress'].includes(provider.category));
    assert.equal(!!company.products.vps,provider.category==='vps');
    assert.ok(!company.products.woocommerce,'Do not invent a WooCommerce offer');
  }
  assert.equal(companies.hostinger.products.vps.price,'US$6.49/mo');
  assert.equal(companies.bigcloudy.products.vps.price,'US$5.99/mo');
  assert.equal(companies.bluehost.products.wordpress.price,'US$3.99/mo');
  assert.equal(companies.bluehost.products.woocommerce.price,'US$14.99/mo');
  assert.equal(companies.hosting.products.woocommerce.price,'US$4.49/mo','Use the browser-verified WooCommerce offer');
  assert.equal(companies.hosting.products.wordpress.price,'US$4.49/mo');
  assert.equal(companies.hosting.products.vps.price,'US$3.49/mo');
  for(const id of ['hostinger','hosting','ultahost']){
    const source=details.providers[id].products.find(p=>/WooCommerce/i.test(p.name));
    assert.deepEqual(companies[id].products.woocommerce.features,source.features.flatMap(f=>f.split('; ')),id+' WooCommerce features must come from its company offer');
    for(const key of ['price','term','checked','status','source'])assert.equal(companies[id].products.woocommerce[key],source[key],id+' WooCommerce '+key+' must not drift from its company page');
  }
  assert.ok(!companies.godaddy.products.woocommerce,'An online-store builder is not WooCommerce hosting');
  assert.ok(!companies.namecheap.products.woocommerce,'Do not infer a checked WooCommerce offer from generic WordPress support');
  assert.equal(Object.values(companies).filter(c=>c.products.woocommerce).length,6);
  for(const route of ['/','/reviews']){
    const html=pages.get(route);
    const ids=[...html.matchAll(/<article class="provider-card"[^>]*data-provider-id="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(ids.length,Object.keys(companies).length,route+' needs all companies in the same grid');
    assert.equal(new Set(ids).size,Object.keys(companies).length,route+' must not repeat company cards');
    assert.ok(!html.includes('id="us-more-reviews-title"'),route+' must not keep a separate extra-company section');
    assert.ok(html.includes('data-filter="woocommerce"')&&!html.includes('>Online stores</button>'));
    for(const [id,company] of Object.entries(companies)){
      const card=html.match(new RegExp('<article class="provider-card"[^>]*data-provider-id="'+id+'"[\\s\\S]*?</article>'))?.[0];
      assert.ok(card,route+' missing '+id);
      const panels=[...card.matchAll(/<div class="provider-product-panel[^"]*" data-product-view="([^"]+)"([^>]*)>([\s\S]*?)(?=<div class="provider-product-panel|<div class="card-footer)/g)];
      assert.deepEqual(panels.map(p=>p[1]),Object.keys(company.products));
      for(const [,type,attributes,panel] of panels){
        const product=company.products[type];
        assert.equal(attributes.includes('hidden'),type!=='all');
        for(const text of [product.label,...(product.plan?[product.plan]:[]),product.price||'Quote required',product.term])assert.ok(panel.includes(encode(text)),id+' '+type+' is missing scoped content: '+text);
        assert.ok(panel.includes('href="'+encode(product.source)+'"'));
      }
    }
  }
  const comparison=pages.get('/compare');
  const index=JSON.parse(comparison.match(/id="directory-product-index">([\s\S]*?)<\/script>/)[1]);
  assert.deepEqual(index,{companies,labels},'Directory and filtered comparisons must use the same product records');
  console.log(`Directory product checks passed: ${Object.values(companies).filter(c=>c.products.wordpress).length} WordPress, ${Object.values(companies).filter(c=>c.products.vps).length} VPS and ${Object.values(companies).filter(c=>c.products.woocommerce).length} WooCommerce offers, correct prices/terms and shared comparison data.`);
};
