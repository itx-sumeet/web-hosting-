const assert = require('node:assert/strict');
const {companies,labels} = require('../data/directory-products');
const details = require('../data/provider-details.json');
const encode = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

module.exports = pages => {
  assert.deepEqual(Object.keys(labels),['all','wordpress','vps','woocommerce']);
  assert.deepEqual(Object.keys(companies).sort(),Object.keys(details.providers).sort());
  for(const [id,company] of Object.entries(companies)){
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
  assert.equal(companies.hostinger.products.vps.price,'US$6.49/mo');
  assert.equal(companies.bigcloudy.products.vps.price,'US$5.99/mo');
  assert.equal(companies.bluehost.products.wordpress.price,'US$3.99/mo');
  assert.equal(companies.bluehost.products.woocommerce.price,'US$14.99/mo');
  assert.equal(companies.hosting.products.woocommerce.price,null,'Do not substitute shared prices for an unreadable WooCommerce price');
  assert.ok(!companies.godaddy.products.woocommerce,'An online-store builder is not WooCommerce hosting');
  assert.ok(!companies.namecheap.products.woocommerce,'Do not infer a checked WooCommerce offer from generic WordPress support');
  assert.equal(Object.values(companies).filter(c=>c.products.woocommerce).length,6);
  for(const route of ['/','/reviews']){
    const html=pages.get(route);
    assert.ok(html.includes('data-filter="woocommerce"')&&!html.includes('>Online stores</button>'));
    for(const [id,company] of Object.entries(companies)){
      const card=html.match(new RegExp('<article class="provider-card"[^>]*data-provider-id="'+id+'"[\\s\\S]*?</article>'))?.[0];
      assert.ok(card,route+' missing '+id);
      const panels=[...card.matchAll(/<div class="provider-product-panel[^"]*" data-product-view="([^"]+)"([^>]*)>([\s\S]*?)(?=<div class="provider-product-panel|<div class="card-footer)/g)];
      assert.deepEqual(panels.map(p=>p[1]),Object.keys(company.products));
      for(const [,type,attributes,panel] of panels){
        const product=company.products[type];
        assert.equal(attributes.includes('hidden'),type!=='all');
        for(const text of [product.label,product.price||'Quote required',product.term,...product.features])assert.ok(panel.includes(encode(text)),id+' '+type+' is missing scoped content: '+text);
        assert.ok(panel.includes('href="'+encode(product.source)+'"'));
      }
    }
  }
  const comparison=pages.get('/compare');
  const index=JSON.parse(comparison.match(/id="directory-product-index">([\s\S]*?)<\/script>/)[1]);
  assert.deepEqual(index,{companies,labels},'Directory and filtered comparisons must use the same product records');
  console.log(`Directory product checks passed: ${Object.values(companies).filter(c=>c.products.wordpress).length} WordPress, ${Object.values(companies).filter(c=>c.products.vps).length} VPS and ${Object.values(companies).filter(c=>c.products.woocommerce).length} WooCommerce offers, correct prices/terms and shared comparison data.`);
};
