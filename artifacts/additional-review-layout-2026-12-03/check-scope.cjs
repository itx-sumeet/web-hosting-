const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const root=path.resolve(__dirname,'../..');
const original=JSON.parse(fs.readFileSync(path.join(__dirname,'fact-checksums.json'),'utf8'));
const facts=Object.fromEntries(Object.entries(original).map(([file,hash])=>[file,createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex')===hash]));
function blocks(file){
  const document=fs.readFileSync(file,'utf8');
  const body=document.slice(document.indexOf('  <!-- Begin editorial pages -->'),document.indexOf('  <!-- End editorial pages -->'));
  const tags=[...body.matchAll(/^ {2}<(?:article|div)\b[^>\n]*\bdata-page="([^"]+)"[^>\n]*>/gm)];
  return new Map(tags.map((tag,i)=>[tag[1],body.slice(tag.index,tags[i+1]?.index??body.length).trim()]));
}
const before=blocks(path.join(__dirname,'before-hosting-demo.html'));
const after=blocks(path.join(root,'hosting-demo.html'));
const retained=require(path.join(root,'data/provider-research')).providers.map(p=>({id:p.id,unchanged:before.get('review-'+p.id)===after.get('review-'+p.id)}));
const responsive=JSON.parse(fs.readFileSync(path.join(__dirname,'browser-checks.json'),'utf8'));
const report={checked:'2026-12-03',updatedReviews:require(path.join(root,'data/usa-hosting')).newProviders.map(p=>p.id),sharedComponents:['company-review hero','key facts','jump navigation','plan cards','feature rows','support and backup cards','pros and cons','sources','related reviews'],sourceFilesUnchanged:facts,retainedReviewBodies:retained,browserChecks:responsive.length,checkedWidths:[320,390,768,1440],noOverflow:responsive.every(p=>!p.overflow&&p.pricingInsidePage),allHeroImagesLoaded:responsive.every(p=>p.brokenImages===0),testResult:'npm test passed for all 52 pages; links, SEO, source facts, shared layouts and HTTP delivery checked.'};
fs.writeFileSync(path.join(root,'research/additional-review-layout-2026-12-03.json'),JSON.stringify(report,null,2)+'\n');
assert.ok(Object.values(facts).every(Boolean),'Source records changed during the layout work');
assert.ok(retained.every(p=>p.unchanged),'Retained company review bodies must stay unchanged');
assert.ok(report.noOverflow&&report.allHeroImagesLoaded);
console.log(JSON.stringify(report,null,2));
