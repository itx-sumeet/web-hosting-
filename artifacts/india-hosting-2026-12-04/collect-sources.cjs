const fs=require('node:fs');
const path=require('node:path');
const urls={milesweb:'https://www.milesweb.in/hosting/shared-hosting',namehero:'https://www.namehero.com/web-hosting',bigrock:'https://www.bigrock.in/web-hosting/linux-hosting'};
(async()=>{for(const [id,url] of Object.entries(urls)){try{const r=await fetch(url,{signal:AbortSignal.timeout(20000)});const html=await r.text();fs.writeFileSync(path.join(__dirname,id+'.html'),html);const assets=[...html.matchAll(/<(?:link|img)\b[^>]*(?:icon|logo)[^>]*>/gi)].map(m=>m[0]);console.log(JSON.stringify({id,status:r.status,assets:assets.slice(0,18)}));}catch(e){console.log(id+': '+e.message);process.exitCode=1;}}})();
