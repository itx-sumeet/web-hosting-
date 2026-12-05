const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {providers} = require('../data/provider-screenshots.json');

module.exports = pages => {
  const expected = ['bluehost','dreamhost','godaddy','hosting','hostinger','namecheap','ultahost'];
  assert.deepEqual(Object.keys(providers).sort(), expected.sort());
  for(const id of expected) {
    const html = pages.get('/'+id);
    const figures = [...html.matchAll(/<figure\b[^>]*data-provider-screenshot="(hero|plans|features)"[^>]*>[\s\S]*?<\/figure>/g)];
    assert.equal(figures.length,3,id+' needs one actual website screenshot in each related section');
    assert.deepEqual(figures.map(f=>f[1]).sort(),['features','hero','plans']);
    for(const [figure, section] of figures) {
      const asset = providers[id][section];
      const source = new URL(asset.sourcePage);
      assert.equal(source.protocol,'https:');
      assert.equal(source.hostname.replace(/^www\./,''),id+'.com',id+' must show its own official website');
      assert.ok(source.hostname.endsWith('.com')&&!/^\/(?:in|en-in)\//.test(source.pathname),id+' must use the global source');
      assert.equal(asset.kind,'screenshot');
      assert.equal(asset.provider,id);
      assert.equal(asset.section,section);
      assert.ok(asset.width>=1200&&asset.height>=500&&asset.captured&&asset.alt&&asset.caption,id+' needs usable section images and dated captions');
      assert.match(asset.currency,/US dollar/);
      assert.ok(figure.includes('src="'+asset.file+'"'));
      assert.ok(figure.includes('width="'+asset.width+'" height="'+asset.height+'"'));
      assert.ok(!/<(?:a|button|summary)\b|\bonclick\s*=|\btabindex\s*=/.test(figure),id+' screenshot must remain static');
      const bytes=fs.readFileSync(path.join(__dirname,'../public',asset.file));
      assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256,id+' screenshot bytes must match their provenance');
      if(section!=='hero')assert.ok(figure.includes('loading="lazy"'));
    }
    const plans=html.slice(html.indexOf('aria-labelledby="review-'+id+'-prices"'),html.indexOf('aria-labelledby="review-'+id+'-prices"')+2500);
    assert.ok(plans.includes(providers[id].plans.file),id+' plan screenshot must appear with pricing');
    const features=html.slice(html.indexOf('aria-labelledby="review-'+id+'-plan"'));
    assert.ok(features.includes(providers[id].features.file),id+' feature screenshot must appear with feature facts');
    assert.ok(!/View full size|class="[^"]*\bpg-screenshot-open\b|<details[^>]*class="pg-archive"/.test(html),id+' must not retain old image enlargement or archive controls');
  }
  assert.ok(!/data-provider-screenshot=/.test(pages.get('/bigrock')),'BigRock keeps its existing images as requested');
  console.log('Provider screenshot checks passed: 21 static official section captures across seven reviews; BigRock preserved.');
};
