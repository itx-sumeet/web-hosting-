const fs=require('node:fs');
const path=require('node:path');
const providers=require('../../data/usa-hosting').newProviders;
const root=__dirname;
async function main(){
  const records=await Promise.all(providers.map(async p=>{
    try{
      const response=await fetch(p.official,{headers:{'User-Agent':'Mozilla/5.0'},signal:AbortSignal.timeout(20000)});
      const html=await response.text();
      fs.writeFileSync(path.join(root,p.id+'.html'),html);
      const tags=[...html.matchAll(/<(?:link|img|image|meta)\b[^>]*>/gi)].map(m=>m[0]);
      const candidates=tags.filter(t=>/favicon|apple-touch|logo|brandmark/i.test(t)).map(t=>t.slice(0,1600));
      const record={id:p.id,url:response.url,status:response.status,candidates:[...new Set(candidates)].slice(0,20)};
      console.log(JSON.stringify(record));
      return record;
    }catch(error){const record={id:p.id,error:error.message};console.log(JSON.stringify(record));return record;}
  }));
  fs.writeFileSync(path.join(root,'discovery.json'),JSON.stringify(records,null,2)+'\n');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
