const assert=require('node:assert/strict');
const details=require('../data/provider-details.json');
const catalogue=require('../data/provider-catalogue');
const research=require('../data/provider-research');
const {categories}=require('../data/hosting-categories');
const standouts=require('../data/provider-standouts.json');
const encode=text=>require('./editorial-copy').text(text).replaceAll('&','&amp;').replaceAll('"','&quot;');

module.exports=pages=>{
  assert.deepEqual(Object.keys(details.providers).sort(),research.providers.map(p=>p.id).sort(),'Every company needs the current profile and product review');
  let products=0,prices=0;
  for(const [id,d] of Object.entries(details.providers)){
    const page=pages.get('/'+id),c=catalogue[id];
    const sequence=id==='bigcloudy'
      ? ['overview','prices','buying','plan','operations','research','faq','about','standouts','products','services']
      : ['overview','prices','plan','operations','research','faq','more','about','standouts','analysis','buying','products','services'];
    const ordered=sequence.map(part=>page.indexOf('id="review-'+id+'-'+part+'"'));
    assert.ok(ordered.every((at,i)=>at>=0&&(!i||at>ordered[i-1])),id+' must present the compact decision path before supporting company, product and service details');
    assert.equal(d.about.paragraphs.length,2,id+' needs a complete company overview');
    const differences=standouts.providers[id];
    assert.ok(differences?.intro&&differences.teaser,id+' needs a clear reason to consider its products');
    // Directory introductions use the maintained reading copy; the sourced
    // product differences below remain on the full company review.
    const directoryIntro=require('../data/directory-products').companies[id].products.all.description;
    assert.ok(pages.get('/').includes(encode(directoryIntro)),id+' needs its current introduction in the homepage directory');
    for(const item of differences.items){
      assert.ok(item.benefit&&item.example&&item.check&&item.scope,id+' must explain product use and scope');
      assert.ok(item.sources.length,id+' needs evidence for a product difference');
      for(const[,url]of item.sources){
        assert.ok(page.includes('href="'+encode(url)+'"'),id+' missing standout source');
        if(item.status==='official-product')assert.ok(new URL(url).hostname.endsWith('.com')&&!new URL(url).hostname.endsWith('trustpilot.com'),id+' product claims need official .com evidence');
      }
      if(id==='bigrock')assert.equal(item.status,'global-unconfirmed',id+' must not receive an unverified product endorsement');
    }
    for(const text of d.about.paragraphs)assert.ok(page.includes(encode(text)),id+' is missing its company description');
    assert.equal((page.match(/data-product-offer="/g)||[]).length,d.products.length,id+' is missing a reviewed product family');
    for(const product of d.products){
      products++;
      assert.ok(categories[product.category],id+' has an unknown product category');
      assert.ok(c.services.some(s=>s.categories.includes(product.category)),id+' product is not matched to its documented service catalogue');
      assert.ok(product.term&&product.features.length&&product.purpose,id+' needs product scope, features and payment terms');
      assert.equal(product.checked,details.checked);
      assert.ok(new URL(product.source).hostname.endsWith('.com'),id+' must retain global .com sources');
      assert.ok(page.includes('href="'+encode(product.source)+'"'),id+' product evidence missing');
      assert.ok(page.includes('data-price-status="'+product.status+'"'));
      if(product.price){prices++;assert.ok(/^US\$/.test(product.price));assert.ok(page.includes(encode(product.price)),id+' missing product price');assert.notEqual(product.status,'global-unconfirmed');}
      if(product.status==='global-unconfirmed')assert.equal(product.price,null,'Unconfirmed global services cannot receive an invented rate');
    }
    assert.equal(d.operations.length,2,id+' needs support and backup responsibilities');
    assert.ok(page.includes('2026-11-19')&&page.includes('2026-11-20')&&page.includes(details.checked),id+' must keep review, service and current-plan dates distinct');
    for(const tier of c.plans){
      assert.ok(tier.billing&&tier.firstPayment&&tier.priceChecked,id+' tier needs billing and price scope');
      assert.equal(tier.priceChecked,details.checked);
      if(tier.firstPayment.endsWith(' calculated')){
        const rate=Number(tier.intro.match(/US\$([\d.]+)/)[1]);
        const months=Number(tier.billing.match(/^(\d+) months/)[1]);
        const payment=Number(tier.firstPayment.match(/US\$([\d,.]+)/)[1].replaceAll(',',''));
        assert.equal(Math.round(rate*months*100),Math.round(payment*100),id+' '+tier.name+' calculated payment must match its actual term');
      }
    }
    assert.equal(research.providers.find(p=>p.id===id).planChecked,c.planChecked,id+' entry example and plan family need the same checked date');
    if(id==='bigrock'){assert.equal(c.plans.length,0);assert.ok(d.products.every(p=>p.price===null&&p.status==='global-unconfirmed'));}
  }
  assert.deepEqual(catalogue.namecheap.plans.map(t=>t.firstPayment),['US$26.88 advertised','US$34.88 advertised','US$58.88 advertised'],'Namecheap uses displayed annual payments, not monthly multiplication');
  assert.equal(catalogue.namecheap.plans[2].storage,'50 GB storage');
  assert.equal(catalogue.hosting.planSource,'https://hosting.com/black-friday/','Fresh Hosting.com prices need the browser-verified promotional source');
  const gd=details.providers.godaddy.products.find(p=>p.category==='vps');
  assert.ok(gd.features.some(text=>/Linux-only/.test(text)),'The lowest GoDaddy VPS quote cannot be presented as a Windows price');
  console.log(`Company checks passed: ${research.providers.length} sourced profiles, ${Object.values(catalogue).reduce((n,c)=>n+c.plans.length,0)} named plan tiers and ${products} product offers (${prices} with advertised prices), with explicit terms and dates.`);
};
