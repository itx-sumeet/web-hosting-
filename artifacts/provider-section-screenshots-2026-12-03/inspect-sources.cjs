const fs = require('node:fs');
const path = require('node:path');
const catalogue = require('../../data/provider-catalogue');
const research = require('../../data/provider-research');
const clean = text => text.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
(async () => {
  const records = await Promise.all(research.providers.filter(p=>p.id!=='bigcloudy').map(async provider => {
    const requested = catalogue[provider.id].planSource;
    try {
      const response = await fetch(requested, {signal:AbortSignal.timeout(30000)});
      const html = await response.text();
      fs.writeFileSync(path.join(__dirname,provider.id+'-source.html'), html);
      return {provider:provider.id,requested,status:response.status,finalUrl:response.url,bytes:Buffer.byteLength(html),title:clean(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||''),headings:[...html.matchAll(/<h[12]\b[^>]*>([\s\S]*?)<\/h[12]>/g)].map(m=>clean(m[1])).filter(Boolean).slice(0,25),ids:[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]).filter(id=>/price|plan|feature|hero|hosting|benefit|compare|security|included/i.test(id)).slice(0,35),anchors:[...html.matchAll(/href=["'](#[^"']+)["']/g)].map(m=>m[1]).filter(a=>/price|plan|feature|hero|benefit|compare/i.test(a)).slice(0,20)};
    } catch(error) {return {provider:provider.id,requested,error:error.message};}
  }));
  fs.writeFileSync(path.join(__dirname,'source-inspection.json'),JSON.stringify(records,null,2));
  console.log(JSON.stringify(records,null,2));
})().catch(error=>{console.error(error);process.exit(1)});
