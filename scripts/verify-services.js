const assert = require('node:assert/strict');
const catalogue = require('../data/provider-catalogue');
const serviceResearch = require('../data/provider-services.json');
const {categories, providersFor} = require('../data/hosting-categories');

module.exports = function verifyServices(pages) {
  let count = 0;
  const encode = text => require('./editorial-copy').text(text).replaceAll('&','&amp;').replaceAll('"','&quot;');
  for (const [id, provider] of Object.entries(serviceResearch.providers)) {
    const page = pages.get('/'+id);
    assert.equal(catalogue[id].services, provider.services, 'Company content must use the single service catalogue');
    assert.equal(new Set(provider.services.map(s=>s.key)).size,provider.services.length,id+' has duplicate service keys');
    assert.ok(page.includes('Service listings checked <time datetime="'+provider.checked+'"'));
    if (provider.status==='confirmation-required') assert.ok(provider.services.every(s=>s.verification==='confirm-global'));
    for (const service of provider.services) {
      count++;
      assert.ok(service.name && service.text && service.sourceType);
      assert.ok(serviceResearch.groups[service.group],id+' has an unknown service group');
      assert.ok(['listed','confirm-global'].includes(service.verification));
      assert.ok(service.categories.length,id+' service is missing categories');
      assert.ok(page.includes('data-company-service="'+service.key+'"'),id+' missing service '+service.name);
      for (const href of [service.url,service.source]) {
        const url=new URL(href);
        assert.equal(url.protocol,'https:');
        assert.ok(url.hostname.endsWith('.com'),id+' must use a global .com source');
        assert.ok(!/^\/(?:in|en-in)(?:\/|$)/.test(url.pathname),id+' has an Indian regional source');
        assert.ok(page.includes('href="'+encode(href)+'"'),id+' service source missing from rendered page');
      }
      for (const tag of service.categories) assert.ok(categories[tag],id+' has unknown category '+tag);
    }
  }
  for (const c of Object.values(categories)) {
    const matches=providersFor(c,catalogue);
    const page=pages.get(c.path);
    const education=c.education;
    assert.ok(education && education.whatTitle && education.whyTitle,c.slug+' needs a complete service explanation');
    assert.equal(education.why.length,2,c.slug+' needs specific reasons to use the service');
    assert.ok(education.consideration,c.slug+' needs a practical consideration');
    const review = c.reviewFocus;
    assert.equal(review.points.length,3,c.slug+' needs three provider-review priorities');
    assert.ok(review.lead,c.slug+' needs a review-focused introduction');
    assert.equal(new Set(review.points.map(item=>item.title)).size,3,c.slug+' repeats a review priority');
    const positions=['explained','why','use-cases','providers'].map(section=>page.indexOf('id="category-'+c.slug+'-'+section+'"'));
    assert.ok(positions.every((position,index)=>position>=0 && (!index || position>positions[index-1])),c.slug+' must explain the service and review priorities before listing companies');
    assert.ok(page.indexOf('id="category-'+c.slug+'-providers"') < page.indexOf('id="category-'+c.slug+'-how"'),c.slug+' must show provider reviews before the deeper comparison method');
    assert.equal((page.match(/class="pg-use-case"/g)||[]).length,3,c.slug+' must render all three review priorities');
    for (const text of [education.whatTitle,education.whyTitle,...c.intro,...education.why,education.consideration,...review.points.flatMap(item=>[item.title,item.text])]) {
      assert.ok(typeof text==='string' && text.trim(),c.slug+' has empty educational copy');
      assert.ok(page.includes(encode(text)),c.slug+' is missing educational content: '+text.slice(0,60));
    }
    for (const [,url] of education.references||[]) assert.ok(page.includes('href="'+encode(url)+'"'),c.slug+' is missing its educational reference');
    const actual=[...page.matchAll(/data-category-provider="([^"]+)"/g)].map(m=>m[1]).sort();
    assert.deepEqual(actual,matches.map(p=>p.id).sort(),c.slug+' provider membership differs from service catalogue');
    for (const {services} of matches) for (const s of services) assert.ok(page.includes('href="'+encode(s.url)+'"'),c.slug+' missing matching product link');
    assert.ok(matches.length,c.slug+' needs relevant companies');
  }
  const ids = slug => providersFor(categories[slug],catalogue).map(p=>p.id);
  for (const id of ['dreamhost','namecheap']) assert.ok(ids('cloud').includes(id));
  for (const id of ['hosting','hostinger','godaddy']) assert.ok(ids('reseller').includes(id));
  assert.ok(ids('windows').includes('godaddy'));
  assert.ok(ids('cpanel').includes('ultahost'));
  assert.ok(!ids('dedicated').includes('godaddy'),'Retired GoDaddy dedicated servers must stay excluded');
  assert.ok(!ids('dedicated').includes('hostinger'),'Cloud/VPS resources are not a physical dedicated server');
  for (const c of Object.values(catalogue)) for (const s of c.services.filter(s=>/\bVDS\b/.test(s.name))) {
    assert.ok(s.categories.includes('vps'));
    assert.ok(!s.categories.includes('dedicated'),'Virtual dedicated servers belong in VPS');
  }
  assert.ok(!catalogue.hostinger.services.some(s=>/\brestore\b/i.test(s.name)),'Hostinger Restore is not a backup product');
  const fixture={sample:{services:[{name:'Dedicated resources',text:'A shared cloud service',categories:['cloud']}]}};
  assert.deepEqual(providersFor(categories.dedicated,fixture),[],'Category matching must use explicit product tags, not marketing keywords');
  console.log(`Service checks passed: ${count} service/tool listings across ${Object.keys(catalogue).length} companies and ${Object.keys(categories).length} categories.`);
  console.log(`Service reviews passed: ${Object.keys(categories).length} guides connect service definitions and comparison priorities to provider reviews.`);
};
