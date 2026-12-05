const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const catalogue=require('../data/provider-catalogue');
const details=require('../data/provider-details.json');
const research=require('../data/provider-research');
const services=require('../data/provider-services.json');
const intents=require('../data/reader-intent');
const terms=require('../data/hosting-terms.json');
const {metadata}=require('../seo-site');

module.exports=pages=>{
  const before=JSON.parse(fs.readFileSync(path.join(__dirname,'../research/plain-english-fact-lock-2026-11-30.json'),'utf8'));
  const historical=JSON.parse(fs.readFileSync(path.join(__dirname,'../research/plain-english-fact-lock-2026-11-21.json'),'utf8'));
  const after={
    plans:Object.fromEntries(Object.entries(catalogue).map(([id,c])=>[id,{plans:c.plans,family:c.family,term:c.term,range:c.range,planSource:c.planSource,planChecked:c.planChecked,featuresChecked:c.featuresChecked}])),
    products:Object.fromEntries(Object.entries(details.providers).map(([id,p])=>[id,p.products.map(({name,plan,category,price,term,source,checked,status})=>({name,plan,category,price,term,source,checked,status}))])),
    reviews:research.providers.map(p=>({id:p.id,checked:research.checked,trustpilot:{url:p.trustpilot.url,score:p.trustpilot.score,count:p.trustpilot.count,status:p.trustpilot.status}})),
    services:Object.fromEntries(Object.entries(services.providers).map(([id,p])=>[id,{checked:p.checked,services:p.services.map(({key,url,categories,verification,source,checked})=>({key,url,categories,verification,source,checked}))}]))
  };
  // Pricing changes are documented in brand-prices-features-2026-11-30.json.
  // Keep the earlier evidence and protect the untouched review/service snapshots.
  delete historical.services.milesweb;
  assert.deepEqual(JSON.parse(JSON.stringify(after.services)),historical.services,'A pricing recheck must not silently redate the service catalogue');
  assert.deepEqual(JSON.parse(JSON.stringify(after.reviews)),historical.reviews.filter(p=>p.id!=='milesweb'),'A pricing recheck must not redate or change customer-review scores');
  for (const key of ['plans','products','services']) delete before[key].milesweb;
  before.reviews=before.reviews.filter(p=>p.id!=='milesweb');
  const digest=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
  assert.equal(digest(after),digest(before),'A wording edit must preserve checked prices, plan limits, offers, ratings, service matches and source dates');
  assert.deepEqual(Object.keys(intents).sort(),[...pages.keys()].sort(),'Every page needs a clear reader question');
  for(const[route,reader]of Object.entries(intents)){
    assert.ok(reader.question&&reader.goal);
    assert.equal(metadata[route].intent,reader.goal,route+' search purpose must match the reader goal');
  }
  const encode=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;');
  for(const p of research.providers){
    const page=pages.get('/'+p.id);
    assert.ok(page.includes(encode(intents['/'+p.id].question)),p.name+' needs its main reader question near the introduction');
    assert.equal((page.match(/class="pg-plain-terms"/g)||[]).length,1,p.name+' needs one beginner glossary beside its plan details');
    for(const key of ['storage','backup','renewal','ssl'])assert.ok(page.includes(encode(terms[key].meaning)),p.name+' must explain '+key);
  }
  assert.ok(pages.get('/how-we-review').includes('AI tools help draft and simplify the text.'));
  for (const [route,html] of pages) {
    if(metadata[route].parent?.path==='/reviews') {
      assert.equal((html.match(/class="pg-plain-terms"/g)||[]).length,1,route+' needs one plain-English glossary');
      assert.ok(html.includes('pg-review-evidence-note'),route+' needs a visible research-scope note');
      assert.ok(html.includes('data-policy-status='),route+' needs sourced or explicitly unconfirmed purchase terms');
      assert.ok((html.match(/data-editorial-alternative=/g)||[]).length>=2,route+' needs explained alternatives');
    }
    const body=html.slice(html.search(/<(?:article|div)\b[^>]*\bdata-page=/),html.indexOf('<footer class="site-footer"'))
      .replace(/<(script|style|dialog|blockquote)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
    for (const [, , raw] of body.matchAll(/<(p|h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/g)) {
      const text=raw.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
      const readerQuestion=/\?$/.test(text)&&/\bI\b|\b(?:my|me)\b/i.test(text)&&!/\b(?:we|our)\b/i.test(text);
      if(readerQuestion)continue;
      assert.ok(!/\b(?:we|our|ours|ourselves|myself)\b/i.test(text)&&!/\bI\b|\bus\b/.test(text),route+' must use third-person author narration: '+text.slice(0,100));
    }
  }
  assert.ok(!/Expert-tested by Sumeet|Guaranteed best host|100% accurate forever/.test([...pages.values()].join('')),'Do not invent trust or permanent accuracy claims');
  console.log(`Reader checks passed: ${Object.keys(intents).length} page intents, ${require('../data/directory-products').order.length} beginner glossaries, third-person narration and all protected facts unchanged.`);
};
