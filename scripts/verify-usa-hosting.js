const assert=require('node:assert/strict');
const data=require('../data/usa-hosting');
const {metadata}=require('../seo-site');
const encode=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;');
module.exports=pages=>{
  const featured=['hostinger','bigcloudy','bluehost','siteground','dreamhost','godaddy','namecheap','inmotion-hosting','hostgator','wp-engine','greengeeks'];
  const additional=['kinsta','scalahosting','ultahost','hosting','liquid-web','cloudways','hostwinds','ionos'];
  assert.deepEqual(data.featuredIds,featured,'Preserve every featured name and the supplied order');
  assert.deepEqual(data.additionalIds,additional,'Preserve every additional provider and the supplied order');
  assert.equal(new Set(data.providers.map(p=>p.id)).size,19);
  assert.equal(data.newProviders.length,11);
  const usaRoute='/top-10-web-hosting-providers-in-usa';
  const html=pages.get(usaRoute);
  assert.deepEqual([...html.matchAll(/data-us-provider="([^"]+)"/g)].map(m=>m[1]),[...featured,...additional]);
  assert.ok(html.includes('eleven providers'),'Do not pretend the eleven supplied featured providers total ten');
  for(const p of data.providers){
    assert.ok(p.plan&&p.term&&p.firstPayment&&p.renewal&&p.usLocation&&p.usLocationSource,p.name+' needs offer and location scope');
    assert.ok(p.sources.length&&p.features.length>=3,p.name+' needs sourced specifications');
    assert.equal(p.checked,data.checked);
    assert.ok(p.price===null||/^US\$\d/.test(p.price),p.name+' must keep unknown prices explicit');
    assert.ok(pages.has('/'+p.id),p.name+' review is missing');
    assert.ok(html.includes('href="/'+p.id+'"'),p.name+' must link to its company page');
    assert.ok(html.includes(encode(p.term)),p.name+' must retain its actual billing commitment');
  }
  assert.equal(data.byId.hostgator.price,null,'Do not publish HostGator price placeholders as a real offer');
  assert.equal(data.byId.hostinger.renewal,'US$10.99/month for 12 months','The December source has a different renewal term from the original November snapshot');
  for(const p of data.newProviders){
    const page=pages.get('/'+p.id);
    assert.ok(page.includes('class="pg-review-story pg-compact-review"'),p.name+' must use the common compact company-review layout');
    for(const component of ['company-hero pg-premium-company-hero','company-hero-grid','company-key-facts','pg-jump-nav','pg-premium-plans','pg-company-features','pg-compact-fact-notes','pg-company-operations-grid','pg-compact-pros-cons'])assert.ok(page.includes(component),p.name+' needs the shared '+component+' component');
    assert.ok(!/class="us-company-hero"|class="us-plan-facts"|class="us-hosting-page us-provider-review"|href="\/usa-hosting\.css/.test(page),p.name+' must not retain the separate USA review design');
    for(const key of ['plan','term','firstPayment','renewal','websites','storage','email','backups','support'])assert.ok(page.includes(encode(p[key])),p.name+' must preserve '+key);
    for(const feature of p.features)assert.ok(page.includes(encode(feature)),p.name+' must preserve every sourced feature');
    for(const section of ['about','overview','prices','plan','operations','location','buying','evidence','alternatives'])assert.ok(page.includes('id="review-'+p.id+'-'+section+'"'),p.name+' needs the common '+section+' section');
    for(const s of p.sources)assert.ok(page.includes('href="'+encode(s.url)+'"'),p.name+' needs its primary evidence');
    assert.ok(page.includes('No customer-review score is assigned.'),p.name+' must not invent a rating');
    assert.ok(page.includes('id="us-'+p.id+'-pricing"')&&page.includes('id="us-'+p.id+'-location"'));
    assert.ok(page.includes('href="'+usaRoute+'">USA hosting comparison</a>'),p.name+' must return to the separate USA page');
    assert.ok(pages.get('/reviews').includes('href="/'+p.id+'"'),p.name+' must be discoverable from Reviews');
    for(const route of ['/','/reviews'])assert.ok(pages.get(route).includes('data-provider-id="'+p.id+'"'),p.name+' belongs in the shared directory on '+route);
  }
  assert.deepEqual(metadata[usaRoute].itemLinks.map(p=>p.path),[...featured,...additional].map(id=>'/'+id),'Structured data must describe the visible USA selection');
  assert.deepEqual(metadata['/top-10-hosting'].itemLinks.map(item=>item.path),['/web-hosting-providers-in-uae',usaRoute,'/top-10-web-hosting-providers-in-india'],'Hosting shortlists must expose UAE, USA and India collections');
  assert.match(pages.get('/reviews'),new RegExp('<a href="'+usaRoute+'">[^<]+</a>'),'Reviews must link to the separate USA page');
  const comparison=pages.get('/compare');
  const models=JSON.parse(comparison.match(/const plans = ([\s\S]*?);\s*const picker =/)[1]);
  for(const p of data.newProviders){
    assert.ok(comparison.includes('<option value="'+p.id+'"'),p.name+' must be selectable for comparison');
    for(const key of ['provider','bill','renewal','websites','storage','email','backups','checked'])assert.equal(models[p.id][key],key==='provider'?p.name:key==='bill'?p.firstPayment:p[key]);
  }
  console.log('USA hosting checks passed: 11 featured providers, 8 additional providers, 11 new company reviews, source dates, billing qualifications and discovery links.');
};
