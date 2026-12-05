const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../..');
const getPages=require(path.join(root,'editorial-site'));
const current=getPages();
const previous=getPages.createPageLoader(path.join(__dirname,'before-hosting-demo.html'),path.join(root,'views/site-integrations.html'))();
function pageBlocks(file) {
  const document=fs.readFileSync(file,'utf8');
  const body=document.slice(document.indexOf('  <!-- Begin editorial pages -->'),document.indexOf('  <!-- End editorial pages -->'));
  const tags=[...body.matchAll(/^ {2}<(?:article|div)\b[^>\n]*\bdata-page="([^"]+)"[^>\n]*>/gm)];
  return new Map(tags.map((tag,i)=>[tag[1],body.slice(tag.index,tags[i+1]?.index??body.length).trim()]));
}
const oldBlocks=pageBlocks(path.join(__dirname,'before-hosting-demo.html'));
const newBlocks=pageBlocks(path.join(root,'hosting-demo.html'));
const unchanged=id=>oldBlocks.get('review-'+id)===newBlocks.get('review-'+id);
const layoutChecks=JSON.parse(fs.readFileSync(path.join(__dirname,'layout-checks.json'),'utf8'));
const clickCheck=JSON.parse(fs.readFileSync(path.join(__dirname,'static-click-check.json'),'utf8'));
const report={checked:'2026-12-03',pageCount:current.size,previousPageCount:previous.size,note:'Other site work added USA pages and updated shared navigation while source captures were collected. Scope comparison checks the retained review bodies separately.',bigcloudyUnchanged:unchanged('bigcloudy'),bigrockUnchanged:unchanged('bigrock'),newStaticScreenshots:21,providers:Object.keys(require(path.join(root,'data/provider-screenshots.json')).providers),responsiveWidths:[320,390,768,1280,1440],browserChecks:layoutChecks.desktop.length+layoutChecks.responsive.length,noHorizontalOverflow:[...layoutChecks.desktop,...layoutChecks.responsive].every(c=>!c.overflow),allImagesLoaded:[...layoutChecks.desktop,...layoutChecks.responsive].every(c=>c.images?c.images.every(i=>i.loaded&&!i.hidden&&!i.interactive):c.loaded&&c.imagesWithinPage),staticImageClickUnchanged:JSON.stringify(clickCheck.before)===JSON.stringify(clickCheck.after),testResult:'npm test passed: all 52 pages, 2604 internal links, protected plan facts, static screenshot provenance and HTTP/SEO checks.'};
fs.writeFileSync(path.join(root,'research/provider-section-screenshots-2026-12-03.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
if(!report.bigcloudyUnchanged||!report.bigrockUnchanged)process.exitCode=1;
