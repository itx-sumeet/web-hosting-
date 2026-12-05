const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const sources={
  siteground:'https://www.siteground.com/img/apple-touch-icon.png',
  hostgator:'https://www.hostgator.com/hg_files/apple-touch-icon.png',
  'wp-engine':'https://wpengine.com/assets/manifest/favicon-192x192.png',
  greengeeks:'https://www.greengeeks.com/_ipx/_/img/logo-icon.svg',
  kinsta:'https://kinsta.com/wp-content/uploads/2024/09/cropped-Kinsta-black-favicon-1-192x192.png',
  scalahosting:'https://www.scalahosting.com/asset/images/favicons/android-icon-192x192.png',
  'liquid-web':'https://res.cloudinary.com/lwcom/images/f_auto,q_auto/v1776858458/prod/favicon/favicon.svg?_i=AA',
  hostwinds:'https://www.hostwinds.com/images/apple-touch-icon-180x180.png',
  ionos:'https://www.ionos.com/favicon.svg'
};
async function main(){
  const results=await Promise.all(Object.entries(sources).map(async([id,url])=>{
    try{
      const res=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0','Accept':'image/svg+xml,image/png,image/*;q=0.8'},signal:AbortSignal.timeout(20000)});
      const bytes=Buffer.from(await res.arrayBuffer());
      if(!res.ok)throw new Error('HTTP '+res.status);
      const svg=bytes.toString().includes('<svg');
      const png=bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
      if(!svg&&!png)throw new Error('Not an SVG or PNG: '+res.headers.get('content-type'));
      if(svg&&/<script\b|<foreignObject\b|\bon\w+\s*=/i.test(bytes.toString()))throw new Error('Active SVG content');
      const file=id+(svg?'.svg':'.png');
      fs.writeFileSync(path.join(__dirname,file),bytes);
      const record={id,source:url,resolved:res.url,file,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')};
      console.log(JSON.stringify(record));return record;
    }catch(error){const record={id,error:error.message};console.log(JSON.stringify(record));return record;}
  }));
  fs.writeFileSync(path.join(__dirname,'downloaded.json'),JSON.stringify(results,null,2)+'\n');
  await Promise.all([
    ['inmotion-press','https://www.inmotionhosting.com/press'],
    ['cloudways-media','https://www.cloudways.com/en/media-kit.php?ref_id=web_footer']
  ].map(async([id,url])=>{
    const res=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0'},signal:AbortSignal.timeout(20000)});
    const html=await res.text();fs.writeFileSync(path.join(__dirname,id+'.html'),html);
    const tags=[...html.matchAll(/<(?:a|link|img)\b[^>]*>/gi)].map(m=>m[0]).filter(t=>/logo|brand|icon|media|\.zip|\.eps/i.test(t));
    console.log(JSON.stringify({id,status:res.status,candidates:[...new Set(tags)].slice(0,35)}));
  }));
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
