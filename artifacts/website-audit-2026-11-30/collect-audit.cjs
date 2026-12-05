// Read-only audit of current generated pages and ordinary HTTP responses.
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const root = path.resolve(__dirname, '../..');
const pages = require(path.join(root, 'editorial-site'))();
const settings = require(path.join(root, 'data/site-settings'));
const clean = text => text.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const attr = (tag, key) => tag.match(new RegExp('\\b'+key+'="([^"]*)"'))?.[1];
const repeated = new Map();
const rows = [...pages].map(([route, html]) => {
  const body = html.split('<!-- Begin editorial pages -->')[1]?.split('<!-- End editorial pages -->')[0] || html;
  const paragraphs = [...body.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(m => clean(m[1])).filter(s => s.length > 80);
  for (const p of new Set(paragraphs)) {
    if (!repeated.has(p)) repeated.set(p, []);
    repeated.get(p).push(route);
  }
  const images = [...html.matchAll(/<img\b[^>]*>/g)].map(([tag]) => {
    const src = attr(tag, 'src'), file = src?.startsWith('/') ? path.join(root,'public',src.slice(1)) : null;
    return {src,bytes:file && fs.existsSync(file) ? fs.statSync(file).size : null,loading:attr(tag,'loading')||'eager/default',srcset:!!attr(tag,'srcset'),alt:attr(tag,'alt')};
  });
  const css = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/g)].map(([tag]) => attr(tag,'href'));
  const scripts = [...html.matchAll(/<script\b[^>]*src="([^"]+)"[^>]*>/g)].map(m=>m[1]);
  const internal = [...html.matchAll(/<a\b[^>]*href="(\/[^"]*)"[^>]*>([\s\S]*?)<\/a>/g)].map(m=>({href:m[1],label:clean(m[2])}));
  return {route,title:html.match(/<title>([^<]*)<\/title>/)?.[1],wordsInSource:clean(body).split(/\s+/).length,htmlBytes:Buffer.byteLength(html),gzipBytes:zlib.gzipSync(html).length,inlineCssBytes:[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].reduce((n,m)=>n+Buffer.byteLength(m[1]),0),h1:[...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(m=>clean(m[1])),h2:[...body.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(m=>clean(m[1])),images,css,scripts,internalLinks:internal.length,genericReviewLinks:internal.filter(l=>/^(Explore the review|Read the review|Learn more|Read more)$/i.test(l.label)).length,hasSkipLink:/skip.{0,15}(?:main|content)/i.test(html)};
});
const assets = [...new Set(rows.flatMap(p=>[...p.css,...p.scripts]).filter(s=>s?.startsWith('/')).map(s=>s.split('?')[0]))].map(src=>({src,bytes:fs.statSync(path.join(root,'public',src.slice(1))).size}));
const report = {date:'2026-11-30',scope:'Current local repository; source text includes closed accordions and inactive product panels.',pageCount:pages.size,rows,assets,repeatedParagraphs:[...repeated].filter(([,routes])=>routes.length>=5).map(([text,routes])=>({text,routes})).sort((a,b)=>b.routes.length-a.routes.length)};
fs.writeFileSync(path.join(__dirname,'local-inventory.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify({pages:rows.length,totalHtmlKB:Math.round(rows.reduce((n,p)=>n+p.htmlBytes,0)/1000),repeatedInlineCssKB:Math.round(rows[0].inlineCssBytes/1000),sharedAssets:assets,mostRepeated:report.repeatedParagraphs.slice(0,6),largestImages:[...new Map(rows.flatMap(p=>p.images).map(i=>[i.src,i])).values()].sort((a,b)=>b.bytes-a.bytes).slice(0,8)},null,2));

async function inspect(base,route) {
  const started = Date.now();
  try {
    const r = await fetch(base+route,{signal:AbortSignal.timeout(15000)}), html=await r.text();
    return {route,status:r.status,url:r.url,elapsedMs:Date.now()-started,title:html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1],robots:r.headers.get('x-robots-tag'),canonical:html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1],hasRemovedProvider:/miles\s*web/i.test(html),pageCount:route==='/sitemap.xml'?(html.match(/<loc>/g)||[]).length:undefined,robotsBody:route==='/robots.txt'?html.slice(0,1200):undefined};
  } catch (e) {return {route,error:e.message,code:e.cause?.code,elapsedMs:Date.now()-started};}
}
(async()=>{
  const local=await Promise.all(['/','/reviews','/bigcloudy','/compare','/milesweb','/sitemap.xml','/robots.txt'].map(r=>inspect('http://localhost:3000',r)));
  const publicChecks=await Promise.all(['/','/reviews','/bigcloudy','/robots.txt','/sitemap.xml','/milesweb'].map(r=>inspect(settings.origin,r)));
  if(publicChecks[0].status===200) {
    const known=new Set(publicChecks.map(r=>r.route));
    const rest=[...pages.keys()].filter(r=>!known.has(r));
    for(let i=0;i<rest.length;i+=4)publicChecks.push(...await Promise.all(rest.slice(i,i+4).map(r=>inspect(settings.origin,r))));
  }
  fs.writeFileSync(path.join(__dirname,'http-checks.json'),JSON.stringify({date:'2026-11-30',origin:settings.origin,local,public:publicChecks},null,2));
  console.log(JSON.stringify({local,public:publicChecks},null,2));
})();
