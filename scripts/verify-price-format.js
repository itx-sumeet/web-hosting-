const assert = require('node:assert/strict');
const pricing = require('../public/price-format');
const sources = [require('../data/provider-catalogue'),require('../data/provider-research'),require('../data/provider-details.json'),require('../data/bigcloudy-specialist-products.json'),require('../data/directory-products'),require('../data/usa-hosting-providers.json'),require('../data/india-hosting-providers.json'),require('../data/uae-hosting').providers];
const decode = value => value.replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
const visibleText = html => decode(html.replace(/<[^>]*>/g,''));

module.exports = pages => {
  const samples = new Set(['US$0/mo','US$1,234.50/year','US$0.39/mailbox/mo','US$1.49/mo per mailbox','US$1.99–US$7.99/month','Quote required','₹69/mo','₹2,484 for 36 months, plus GST','₹1,00,000/year','AED 18.75/mo','AED 460 for one year, excluding VAT (published annual amount)']);
  function collect(value){
    if(typeof value==='string' && /(?:AED\s+|US\$|\$|₹)\d/.test(value))samples.add(value);
    else if(value && typeof value==='object')Object.values(value).forEach(collect);
  }
  sources.forEach(collect);
  for(const value of samples){
    assert.equal(visibleText(pricing.format(value)),value,'Formatting must retain every source amount, decimal, billing unit and qualification');
  }
  assert.ok(pricing.format('US$29.17/mo').includes('class="pg-money-currency">US$</span>'));
  assert.ok(pricing.format('US$29.17/mo').includes('class="pg-money-amount">29.17</span>'));
  assert.ok(pricing.format('US$29.17/mo').includes('class="pg-money-period">/mo</span>'));
  assert.ok(pricing.format('AED 18.75/mo').includes('class="pg-money-currency">AED </span>'));
  assert.ok(pricing.format('AED 18.75/mo').includes('class="pg-money-amount">18.75</span>'));
  assert.ok(pricing.format('US$1.99–US$7.99/month').includes('pg-money-repeat'),'A range must keep its source currency while allowing a compact shared label');
  assert.ok(!pricing.format('<img src=x onerror=alert(1)> US$3.99/mo').includes('<img'),'Price text must never become executable markup');
  assert.equal(pricing.format('Quote required'),'Quote required','Unknown prices must stay unknown');
  for(const[route,html]of pages){
    assert.ok(html.includes('/price-format.js?v='),route+' needs the shared formatter for comparison updates');
    assert.ok(!/<(?:p|dd|strong)[^>]*class="(?:plan-price|pg-product-price)[^"]*"[^>]*>US\$\d/.test(html),route+' must not leave a monetary price unformatted in a price card');
  }
  console.log(`Pricing checks passed: ${samples.size} source strings retain exact amounts, units and terms; all ${pages.size} pages share the price presentation.`);
};
