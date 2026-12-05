const assert = require('node:assert/strict');
const data = require('../data/bigcloudy-specialist-products.json');
const audit = require('../research/bigcloudy-specialist-research-2026-11-21.json');
const {categories,providersFor} = require('../data/hosting-categories');
const catalogue = require('../data/provider-catalogue');
const encode = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;');

module.exports = pages => {
  const expected = ['forex-vps-hosting','seo-vps-hosting','offshore-vps-hosting','n8n-vps-hosting','dmca-ignored-vps-hosting','magento-hosting'];
  assert.deepEqual(data.products.map(p=>p.key),expected,'Keep all six owner-requested products');
  assert.equal(data.products.reduce((n,p)=>n+p.plans.length,0),23,'Preserve the researched named specialist tiers');
  assert.equal(data.products.filter(p=>p.guide).length,5,'Create the five requested dedicated guides');
  assert.deepEqual(audit.sourceUrls,data.products.map(p=>p.url),'Every requested product needs a source record');
  const review = pages.get('/bigcloudy');
  assert.equal((review.match(/data-specialist-product="/g)||[]).length,6,'BigCloudy must keep all six products available in its specialist section');
  for(const product of data.products){
    assert.ok(review.includes('href="'+product.url+'"'),product.key+' needs its official product link');
    assert.ok(review.includes(encode(product.plans[0].advertised)),product.key+' needs its own scoped rate');
    assert.equal(product.checked,data.checked);
    assert.equal(new Set(product.plans.map(p=>p.name)).size,product.plans.length,'Do not duplicate specialist tiers');
    for(const plan of product.plans){
      assert.ok(/^US\$\d/.test(plan.advertised),'Use observed dollar amounts, not converted regional quotes');
      assert.equal(plan.billingMonths,product.key==='magento-hosting'?36:12,'Keep the observed payment commitment');
      assert.ok(plan.storage);
    }
    if(!product.guide)continue;
    const page = pages.get(product.guide), category = categories[product.guide.split('/').at(-1)];
    assert.ok(page,product.key+' is missing its guide');
    assert.equal(category.specialistKey,product.key);
    assert.deepEqual(providersFor(category,catalogue).map(p=>p.id),['bigcloudy'],'Only add directly researched provider matches');
    assert.ok(review.includes('href="'+product.guide+'"'),'Highlight cards must link to their dedicated guide');
    for(const plan of product.plans){assert.ok(page.includes(encode(plan.name))&&page.includes(encode(plan.advertised)),'The guide must use its own sourced plans');}
    assert.ok(page.includes('Crossed-out comparison amounts are not verified renewal rates.'));
    assert.ok(page.includes('href="'+product.url+'"'));
  }
  assert.ok(pages.get('/hosting/dmca-ignored-vps').includes('https://www.bigcloudy.com/policy-aup'),'Explain the actual copyright-policy conflict');
  assert.ok(pages.get('/hosting/seo-vps').includes('https://developers.google.com/search/docs/essentials/spam-policies'),'Keep ranking claims separate from server features');
  assert.ok(pages.get('/hosting/n8n-vps').includes('self managed'),'Keep the n8n support scope visible');
  assert.ok(pages.get('/hosting/magento').includes('CPU or RAM allowances'),'Do not invent missing Magento resources');
  assert.deepEqual(catalogue.bigcloudy.plans.map(p=>p.intro),['US$1.79/mo','US$2.19/mo','US$2.49/mo','US$3.29/mo'],'Keep specialist offers separate from the existing shared comparison');
  console.log('Specialist product checks passed: 6 highlighted products, 23 researched tiers, 5 sourced guides and preserved shared-plan prices.');
};
