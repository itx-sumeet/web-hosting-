const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../..');
function edit(file,fn){const target=path.join(root,file),before=fs.readFileSync(target,'utf8'),after=fn(before);if(before===after)throw Error('No edit: '+file);fs.writeFileSync(target,after);}
edit('scripts/verify-editorial.js',s=>{
 s=s.replace("pages.size, 52, 'Keep Top 10 Hosting separate from the USA comparison, all eleven new reviews and the retained pages'","pages.size, 55, 'Keep both regional comparisons, 22 company reviews and all retained pages'");
 s=s.replace(/assert\.ok\(!pages\.has\('\/milesweb'\)[^\n]*\nassert\.ok\(!\/miles[^\n]*\nfor \(const \[route, html\] of pages\) assert\.ok\(!\/miles[^\n]*\n/,"assert.ok(pages.has('/milesweb')&&pages.has('/namehero'), 'Both requested India additions must have reviews');\n");
 s=s.replace("for (const [route, html] of pages) {\n  assert.ok(!/₹|", "for (const [route, pageHtml] of pages) {\n  if(['/', '/reviews', '/compare', '/milesweb', '/namehero', '/top-10-web-hosting-providers-in-india'].includes(route))continue;\n  const html=pageHtml.replace(/<script\\b[^>]*>[\\s\\S]*?<\\/script>/g,'');\n  assert.ok(!/₹|");
 const start=s.indexOf("    for (const removed of ['/milesweb'");
 const end=s.indexOf("    assert.equal((await fetch(base + '/logo/bigcloudy.png'))",start);
 if(start<0||end<0)throw Error('Missing old removed-route assertion');
 s=s.slice(0,start)+`    for(const variant of ['/milesweb/','/MILESWEB','/review-milesweb']){
      const response=await fetch(base+variant,{redirect:'manual'});
      assert.equal(response.status,308,variant+' must resolve to the restored review');
      assert.equal(response.headers.get('location'),'/milesweb');
    }
`+s.slice(end);
 return s.replace("require('./verify-usa-hosting')(pages);","require('./verify-usa-hosting')(pages);\nrequire('./verify-india-hosting')(pages);");
});
edit('scripts/verify-directory-products.js',s=>s.replace("require('../data/usa-hosting').newProviders","require('../data/additional-providers')").replace('ids.length,20','ids.length,22').replace('new Set(ids).size,20','new Set(ids).size,22'));
edit('scripts/verify-usa-hosting.js',s=>s.replace("[usaRoute],'Top 10 Hosting lists regional shortlists rather than the USA provider selection'","[usaRoute,'/top-10-web-hosting-providers-in-india'],'Top 10 Hosting lists both regional shortlists'") );
edit('scripts/verify-price-format.js',s=>s.replace("require('../data/usa-hosting-providers.json')","require('../data/usa-hosting-providers.json'),require('../data/india-hosting-providers.json')").replace("'Quote required']);","'Quote required','₹69/mo','₹2,484 for 36 months, plus GST','₹1,00,000/year']);").replace('(?:US\\$|\\$)\\d','(?:US\\$|\\$|₹)\\d'));
edit('scripts/verify-company-logos.js',s=>s.replace("console.log('Company logo checks passed: 12 official replacements, all 20 shared company logos and consistent directory/review/comparison/USA placements.');","console.log(`Company logo checks passed: ${Object.keys(companies).length} official assets and ${directory.order.length} shared company logos.`);"));
edit('scripts/verify-company-layout.js',s=>s.replace("console.log('Company layout checks passed: all 20 reviews share compact sections, reading order, paired features and accessible supporting details.');","console.log(`Company layout checks passed: all ${directory.order.length} reviews share compact sections and accessible supporting details.`);"));
edit('scripts/verify-header-search.js',s=>s.replace("require('../data/usa-hosting').newProviders","require('../data/additional-providers')"));
console.log('Updated checks for the explicit India additions while retaining the protected global facts.');
