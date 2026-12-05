const fs=require('node:fs');
const path=require('node:path');
async function main(){
  const url='https://res.cloudinary.com/lwcom/images/f_svg,q_auto/fl_sanitize/v1776857540/prod/lw-logotype/lw-logotype.svg?_i=AA';
  const response=await fetch(url,{signal:AbortSignal.timeout(30000)});
  const bytes=Buffer.from(await response.arrayBuffer());
  if(!response.ok||!bytes.toString().includes('<svg'))throw Error('Official logo could not be downloaded');
  fs.writeFileSync(path.join(__dirname,'liquid-web-wordmark.svg'),bytes);
  fs.writeFileSync(path.join(__dirname,'liquid-web-source.json'),JSON.stringify({id:'liquid-web',kind:'wordmark',sourcePage:'https://www.liquidweb.com/',url,file:'liquid-web-wordmark.svg'},null,2));
  console.log('Saved official Liquid Web SVG wordmark.');
}
main();
