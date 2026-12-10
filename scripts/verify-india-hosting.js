const assert=require('node:assert/strict');
const data=require('../data/india-hosting');
const directory=require('../data/directory-products');
const {metadata}=require('../seo-site');
const logo=require('../data/company-logos');
const encode=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;');
module.exports=pages=>{
 const route='/top-10-web-hosting-providers-in-india',html=pages.get(route);
 const expected=['hostinger','bigcloudy','bluehost','milesweb','godaddy','namehero','dreamhost','bigrock','ultahost','hosting'];
 assert.deepEqual(data.providers.map(p=>p.id),expected,'India must follow the requested company order');
 assert.deepEqual([...html.matchAll(/data-india-provider="([^"]+)"/g)].map(m=>m[1]),expected);
 assert.deepEqual(data.newProviders.map(p=>p.id),['milesweb','namehero']);
 assert.deepEqual(metadata[route].itemLinks.map(p=>p.path),expected.map(id=>'/'+id));
 for(const p of data.providers){
  assert.ok(p.name&&p.plan&&p.term&&p.firstPayment&&p.renewal&&p.location&&p.locationSource,p.id+' needs billing and location scope');
  assert.equal(p.checked,data.checked);
  assert.ok(p.price===null||(p.currency==='INR'?/^₹\d/:/^US\$\d/).test(p.price),p.name+' must keep its source currency');
  assert.ok(pages.has('/'+p.id));
  assert.ok(html.includes('href="/'+p.id+'"'));
  for(const key of ['term','location'])assert.ok(html.includes(encode(p[key])),p.name+' must retain '+key);
  assert.ok(html.includes('src="'+logo(p.id).file+'"'),p.name+' needs its actual logo');
 }
 assert.ok(html.includes('data-us-filter="INR"')&&html.includes('data-us-filter="USD"'));
 assert.ok(html.includes('not directly comparable numbers')&&html.includes('rather than a measured speed ranking'));
 assert.ok(pages.get('/top-10-hosting').includes('href="'+route+'"'));
 for(const p of data.providers) assert.ok(directory.order.includes(p.id),p.id+' must remain in the full company directory');
 for(const p of data.newProviders){
  const review=pages.get('/'+p.id);
  assert.ok(review.includes('class="pg-review-story pg-compact-review"'));
  assert.ok(review.includes('Buying hosting from India'));
  assert.ok(!review.includes('Serving a U.S. audience'));
  for(const key of ['plan','term','location','renewal'])assert.ok(review.includes(encode(p[key])),p.name+' review needs '+key);
  assert.ok(review.includes('href="'+route+'">India hosting comparison</a>'));
  assert.ok(review.includes('No customer-review score is assigned.'));
  for(const location of ['/','/reviews'])assert.ok(pages.get(location).includes('data-provider-id="'+p.id+'"'));
 }
 const models=JSON.parse(pages.get('/compare').match(/const plans = ([\s\S]*?);\s*const picker =/)[1]);
 assert.equal(models.milesweb.intro,'₹69/mo · 36 months paid upfront; 18% GST extra');
 assert.ok(models.namehero.intro.startsWith('US$1.75/mo'));
 assert.equal(data.byId.bigrock.price,null,'Do not invent a regional BigRock price');
 assert.equal(data.byId.hosting.price,null,'Do not reuse an unverified promotion as a fresh price');
 console.log('India checks passed: exact ten-company order, native currencies, billing, locations, two shared reviews and all discovery links.');
};
