const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const definitions=[
  ['siteground','https://www.siteground.com/img/apple-touch-icon.png'],
  ['hostgator','https://www.hostgator.com/hg_files/apple-touch-icon.png'],
  ['wp-engine','https://wpengine.com/assets/manifest/favicon-192x192.png'],
  ['greengeeks','https://www.greengeeks.com/_ipx/_/img/logo-icon.svg'],
  ['kinsta','https://kinsta.com/wp-content/uploads/2024/09/cropped-Kinsta-black-favicon-1-192x192.png'],
  ['scalahosting','https://www.scalahosting.com/asset/images/favicons/android-icon-192x192.png'],
  ['liquid-web','https://res.cloudinary.com/lwcom/images/f_auto,q_auto/v1776858458/prod/favicon/favicon.svg?_i=AA'],
  ['hostwinds','https://www.hostwinds.com/images/apple-touch-icon-180x180.png'],
  ['ionos','https://www.ionos.com/favicon.svg']
];
async function main(){
  const records=await Promise.all(definitions.map(async([id,url])=>{
    try{
      const response=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0'},signal:AbortSignal.timeout(30000)});
      const bytes=Buffer.from(await response.arrayBuffer()),type=response.headers.get('content-type');
      if(!response.ok||!type?.startsWith('image/'))throw Error(response.status+' '+type);
      const extension=type.includes('svg')?'svg':type.includes('png')?'png':type.includes('webp')?'webp':null;
      if(!extension)throw Error('Unexpected image format: '+type);
      if(extension==='svg'&&(/<script\b|<foreignObject\b|\bonload\s*=|<use\b/i.test(bytes.toString())))throw Error('SVG needs inspection');
      const file=id+'-official.'+extension;
      fs.writeFileSync(path.join(__dirname,file),bytes);
      return{id,url,finalUrl:response.url,type,file,sha256:createHash('sha256').update(bytes).digest('hex'),bytes:bytes.length};
    }catch(error){return{id,url,error:error.message};}
  }));
  fs.writeFileSync(path.join(__dirname,'downloaded-assets.json'),JSON.stringify(records,null,2)+'\n');
  console.log(JSON.stringify(records,null,2));
}
main();
