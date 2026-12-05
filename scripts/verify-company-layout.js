const assert=require('node:assert/strict');
const directory=require('../data/directory-products');
const research=require('../data/provider-research');

module.exports=pages=>{
  for(const id of directory.order){
    const html=pages.get('/'+id),prefix='review-'+id;
    assert.match(html,/<article class="pg-review-story [^"]*pg-compact-review\b/,id+' must use the approved compact layout');
    const positions=['overview','prices','plan','more','alternatives'].map(key=>html.indexOf('aria-labelledby="'+prefix+'-'+key+'"'));
    assert.ok(positions.every((position,index)=>position>=0&&(!index||position>positions[index-1])),id+' must keep verdict, pricing, features, optional details and alternatives in order');
    assert.ok(html.includes('class="pg-compact-pros-cons"'),id+' needs the compact strengths and considerations panel');
    assert.ok(html.includes('pg-review-media-row-features'),id+' needs the paired feature layout');
    assert.ok(html.includes('data-review-extra="features"'),id+' must retain the complete feature and support information');
    assert.ok(html.includes('data-review-extra="sources"'),id+' must retain its source evidence');
    const disclosures=[...html.matchAll(/<details\b[^>]*data-review-extra="[^"]+"[^>]*>/g)].map(m=>m[0]);
    assert.ok(disclosures.length>=4&&disclosures.every(tag=>! /\bopen(?:\s|>|=)/.test(tag)),id+' supporting sections start collapsed');
    if(research.providers.some(p=>p.id===id))assert.ok(html.includes(prefix+'-faq'),id+' must retain the existing FAQs');
  }
  console.log(`Company layout checks passed: all ${directory.order.length} reviews share compact sections and accessible supporting details.`);
};
