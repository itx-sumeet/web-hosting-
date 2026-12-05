// Read-only network audit. Saves evidence; never publishes or changes links.
const fs = require('node:fs');
const path = require('node:path');
const pages = require('../editorial-site')();
const {settings} = require('../seo-site');
const origin = settings.origin;
const output = path.join(__dirname, '../research/screaming-frog-live-audit-2026-12-04.json');
const headers = ['strict-transport-security','x-content-type-options','x-frame-options','content-security-policy','referrer-policy','x-robots-tag'];
const internal = new Map(), external = new Map(), results = [];
const decode = value => value.replaceAll('&amp;', '&').replaceAll('&#38;', '&');
function remember(value, source, resource = false) {
  if(!value || /^(?:#|data:|mailto:|tel:|javascript:)/i.test(value))return;
  let url;
  try {url = new URL(decode(value), source);} catch {return;}
  if(!/^https?:$/.test(url.protocol))return;
  url.hash = '';
  const destination = url.origin === origin ? internal : external;
  if(destination === external && resource)return;
  const address = url.href;
  if(!destination.has(address))destination.set(address, new Set());
  destination.get(address).add(source);
}
function inspectHtml(html, url) {
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map(([tag]) => ({src:tag.match(/\bsrc=["']([^"']*)/i)?.[1] || null,alt:tag.match(/\balt=["']([^"']*)/i)?.[1] ?? null}));
  for(const [,href] of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)/gi))remember(href,url);
  for(const [,src] of html.matchAll(/<(?:img|script|source)\b[^>]*\bsrc=["']([^"']+)/gi))remember(src,url,true);
  for(const [,href] of html.matchAll(/<link\b[^>]*\bhref=["']([^"']+)/gi))remember(href,url,true);
  return {canonical:html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)/i)?.[1] || null,
    h1:(html.match(/<h1\b/gi)||[]).length,h2:(html.match(/<h2\b/gi)||[]).length,
    missingAltAttributes:images.filter(image=>image.alt===null),emptyAltImages:images.filter(image=>image.alt==='')};
}
async function inspect(url, isExternal = false) {
  try {
    const response = await fetch(url,{signal:AbortSignal.timeout(12000),headers:{'User-Agent':'TopWebHostingReviews101-LinkAudit/1.0'}});
    const row = {url,status:response.status,finalUrl:response.url,external:isExternal};
    if(isExternal){await response.body?.cancel();return row;}
    row.headers = Object.fromEntries(headers.map(name=>[name,response.headers.get(name)]));
    const type = response.headers.get('content-type') || '';
    if(type.includes('text/html'))Object.assign(row,inspectHtml(await response.text(),response.url));
    else if(type.includes('text/css')){
      const css = await response.text();
      for(const [,src] of css.matchAll(/url\(\s*["']?([^"')\s]+)/gi))remember(src,response.url,true);
    }else await response.body?.cancel();
    return row;
  }catch(error){return {url,external:isExternal,error:error.cause?.code || error.name,message:error.message};}
}
async function batch(values, work) {
  let index = 0;
  await Promise.all(Array.from({length:4},async()=>{while(index<values.length){const url=values[index++];results.push(await work(url));}}));
}
function save() {
  const rows = results.map(row=>({...row,inlinks:[...(row.external?external:internal).get(row.url) || []]}));
  const report = {capturedAt:new Date().toISOString(),origin,rows,
    summary:{internal:rows.filter(row=>!row.external).length,external:rows.filter(row=>row.external).length,
      internal4xx:rows.filter(row=>!row.external&&row.status>=400&&row.status<500).map(row=>({url:row.url,status:row.status,inlinks:row.inlinks})),
      externalStatuses:rows.filter(row=>row.external).reduce((counts,row)=>{const key=row.status || row.error;counts[key]=(counts[key]||0)+1;return counts;},{}),
      missingAltAttributes:rows.flatMap(row=>(row.missingAltAttributes||[]).map(image=>({page:row.url,...image}))),
      canonicalised:rows.filter(row=>row.canonical&&row.canonical!==row.url).map(row=>({url:row.url,canonical:row.canonical}))}};
  fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');
  return report.summary;
}
(async()=>{
  for(const route of [...pages.keys(),'/robots.txt','/sitemap.xml','/llms.txt'])remember(route,origin+'/');
  const inspected = new Set();
  while(true){
    const pending = [...internal.keys()].filter(url=>!inspected.has(url));
    if(!pending.length)break;
    pending.forEach(url=>inspected.add(url));
    await batch(pending,url=>inspect(url));
    save();
    console.log('Checked '+inspected.size+' internal pages and resources.');
  }
  if(process.argv.includes('--external')){
    // Interleave hosts to spread requests across the source sites.
    const hosts = new Map();
    for(const url of external.keys()){const host=new URL(url).host;if(!hosts.has(host))hosts.set(host,[]);hosts.get(host).push(url);}
    const queue=[];
    while([...hosts.values()].some(urls=>urls.length))for(const urls of hosts.values())if(urls.length)queue.push(urls.shift());
    for(let i=0;i<queue.length;i+=40){await batch(queue.slice(i,i+40),url=>inspect(url,true));save();console.log('Checked '+Math.min(i+40,queue.length)+' of '+queue.length+' external links.');}
  }
  console.log(JSON.stringify(save(),null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
