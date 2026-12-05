const fs=require('node:fs');
const path=require('node:path');
const sources=[
 ['cloudways-pack','https://cloudways-static-content.s3.us-east-1.amazonaws.com/Images/Others/Assets/Cloudways-logos-pack.zip'],
 ['inmotion-current','https://www.inmotionhosting.com/wp-content/themes/imh-responsive/assets/svg/imh-25-logo.svg'],
 ['inmotion-icon','https://www.inmotionhosting.com/wp-content/themes/imh-responsive/favicon.ico'],
 ['hostgator-small','https://www.hostgator.com/hg_files/favicon-32x32.png']
];
async function main(){
 await Promise.all(sources.map(async([id,url])=>{
  try{const res=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0'},signal:AbortSignal.timeout(20000)});const bytes=Buffer.from(await res.arrayBuffer());
   fs.writeFileSync(path.join(__dirname,id+new URL(url).pathname.match(/\.[a-z]+$/)[0]),bytes);
   console.log(JSON.stringify({id,url:res.url,status:res.status,type:res.headers.get('content-type'),size:bytes.length,head:bytes.subarray(0,30).toString()}));
  }catch(error){console.log(JSON.stringify({id,error:error.message}));}
 }));
}
main();
