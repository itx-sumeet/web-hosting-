const fs=require('node:fs');
const path=require('node:path');
const sources=[...require('../../data/provider-research').providers.map(p=>({id:p.id,name:p.name,official:require('../../data/provider-catalogue')[p.id].source})),...require('../../data/usa-hosting').newProviders];
const attribute=(tag,key)=>tag.match(new RegExp('\\b'+key+'\\s*=\\s*["\x27]([^"\x27]*)["\x27]','i'))?.[1]?.replaceAll('&amp;','&');
const records=[];
async function inspect(p){
  try {
    const response=await fetch(p.official,{signal:AbortSignal.timeout(35000),headers:{'User-Agent':'Mozilla/5.0'}});
    const html=await response.text();
    fs.writeFileSync(path.join(__dirname,p.id+'-source.html'),html);
    const resolve=value=>{try{return new URL(value,response.url).href}catch{return value}};
    const images=[...html.matchAll(/<img\b[^>]*>/gi)].map(m=>m[0]).filter(tag=>/logo|brand/i.test(tag)).slice(0,18).map(tag=>({url:resolve(attribute(tag,'src')||attribute(tag,'data-src')),alt:attribute(tag,'alt'),class:attribute(tag,'class'),width:attribute(tag,'width'),height:attribute(tag,'height')}));
    const icons=[...html.matchAll(/<link\b[^>]*>/gi)].map(m=>m[0]).filter(tag=>/\brel\s*=\s*["'][^"']*icon/i.test(tag)).map(tag=>({url:resolve(attribute(tag,'href')),rel:attribute(tag,'rel'),sizes:attribute(tag,'sizes')}));
    const inline=[...html.matchAll(/<svg\b[^>]*(?:logo|brand)[\s\S]*?<\/svg>/gi)].slice(0,3).map(m=>m[0]);
    const record={id:p.id,name:p.name,source:p.official,finalUrl:response.url,status:response.status,title:html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1],images,icons,inlineCount:inline.length};
    inline.forEach((svg,i)=>fs.writeFileSync(path.join(__dirname,p.id+'-inline-'+i+'.svg'),svg));
    records.push(record); console.log(JSON.stringify(record));
  } catch(error){records.push({id:p.id,error:error.message});console.log(JSON.stringify({id:p.id,error:error.message}));}
}
let next=0;
awaitWorkers();
async function awaitWorkers(){await Promise.all(Array.from({length:3},async()=>{while(next<sources.length)await inspect(sources[next++])}));fs.writeFileSync(path.join(__dirname,'source-inspection.json'),JSON.stringify(records,null,2)+'\n');}
