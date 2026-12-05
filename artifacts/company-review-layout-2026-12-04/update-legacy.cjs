const fs=require('node:fs');
const file='scripts/refresh-editorial.js';
let source=fs.readFileSync(file,'utf8');
const start=source.indexOf("  const later = p.id==='bigcloudy'");
const end=source.indexOf('\n}\n\nconst {markup: comparison',start);
if(start<0||end<start)throw new Error('Missing legacy review boundaries');
const replacement=String.raw`  const details=companyResearch.providers[p.id];
  const first=c.plans[0],last=c.plans.at(-1);
  const featureRows=first?[
    ['Storage',first.name+': '+first.storage+'; '+last.name+': '+last.storage+'.'],
    ['Websites',c.plans.map(tier=>tier.name+': '+tier.websites).join('. ')+'.'],
    ['Email',c.plans.map(tier=>tier.name+': '+tier.email).join('. ')+'.'],
    ['Backups',c.plans.map(tier=>tier.name+': '+tier.backups).join('. ')+'.'],
    ['Support and tools',c.features.find(item=>/support|migration|assistance/i.test(item.title))?.text||c.highlights.join('. ')]
  ]:c.features.slice(0,5).map(item=>[item.title,item.text]);
  const capture=providerImages(p.id)?.features;
  const featureVisual=capture
    ? providerScreenshot(capture)+'<p class="pg-review-visual-note">These are the tools shown on '+escape(p.name)+'’s website. Check the allowances and backup coverage for the plan you choose.</p>'
    : '<div class="pg-compact-scope-panel"><p class="pg-eyebrow">Plan scope</p><h3>Check the complete offer.</h3><p>'+escape(c.fit)+'</p><p>'+escape(c.consideration)+'</p>'+external(c.planSource,'Official plan information')+'</div>';
  const featureNotes='<dl class="pg-compact-fact-notes">'+c.features.map(f=>'<div><dt>'+escape(f.title)+'</dt><dd><p>'+escape(f.text)+'</p><p class="pg-meta">'+escape(f.scope)+' · '+external(f.source||c.planSource,'Feature source')+'</p></dd></div>').join('')+'</dl>'+operations;
  const sources='<section aria-labelledby="'+anchor('evidence')+'"><h2 id="'+anchor('evidence')+'">Sources and verification</h2><p>Plan details come from the linked provider pages. Notes from company profiles and other reviewers are named separately. Prices show a dated offer. Check the product, payment period and final bill before buying.</p><ul class="pg-note-list">'+sourceList([['Official company product catalogue',c.source],['Official plan-family comparison',c.planSource],[details.about.sourceLabel,details.about.source],...details.products.map(product=>[product.name+' product information',product.source]),...p.documents])+'</ul><p>We have not run our own speed, uptime or support tests for these plans. A company rating or a test of another product does not measure the performance of this plan.</p><a href="/compression">Read our website compression guide</a></section>';
  return require('./compact-company-review')({
    p,description:c.summary,escape,header:authority.reviewHeader(p,{compact:true}),
    verdict:editorial[p.id].take,strengths:editorial[p.id].strengths,considerations:editorial[p.id].considerations,
    plans,featureRows,featureVisual,featureNotes,feedback:researchSection,
    faq:'<section class="pg-questions-section" aria-labelledby="'+anchor('faq')+'"><div class="pg-shell pg-chunk pg-faq">'+faqPanel({id:anchor('faq'),title:p.name+' FAQs',intro:'The key questions about plans, backups and costs.',questions:companyQuestions})+'</div></section>',
    more:[
      {key:'about',label:'About '+escape(p.name)+' and its other strengths',body:profile+standouts+specialists+hostingDirectory.related(p)},
      {key:'buying',label:'Choosing a plan and billing details',body:analysis+buying+'<p>'+escape(c.fit)+'</p><p>'+escape(c.consideration)+'</p>'},
      {key:'products',label:'More services and prices',body:products},
      {key:'services',label:'Full service catalogue · '+c.services.length+' listings',body:services},
      {key:'sources',label:'Sources and research method',body:sources}
    ],
    alternatives:seoPages['/'+p.id].related.map(key=>research.providers.find(other=>other.id===key))
  });`;
fs.writeFileSync(file,source.slice(0,start)+replacement+source.slice(end));
console.log('Applied the shared compact review layout to eight retained companies.');
