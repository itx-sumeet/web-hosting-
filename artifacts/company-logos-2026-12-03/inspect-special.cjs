const fs=require('node:fs');
const path=require('node:path');
const sources=[['inmotion-hosting','https://www.inmotionhosting.com/press'],['cloudways','https://www.cloudways.com/en/media-kit.php']];
async function main(){
  for(const[id,url]of sources){
    const response=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0'},signal:AbortSignal.timeout(30000)});
    const text=await response.text();fs.writeFileSync(path.join(__dirname,id+'-brand-source.html'),text);
    const matches=[...text.matchAll(/<(?:img|link|a)\b[^>]*(?:logo|brand|favicon|icon)[^>]*>/gi)].map(m=>m[0]).filter(tag=>!tag.includes('navigation')).slice(0,45);
    console.log(JSON.stringify({id,status:response.status,url:response.url,matches}));
  }
}
main();
