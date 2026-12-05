const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const root=path.resolve(__dirname,'../..');
const read=file=>JSON.parse(fs.readFileSync(path.join(__dirname,file),'utf8'));
const records=read('downloaded-assets.json').filter(r=>r.file&&r.id!=='liquid-web');
for(const r of read('browser-assets.json'))records.push({id:r.id,file:r.file,url:r.asset.url,sourcePage:r.sourcePage});
records.push(read('liquid-web-source.json'));
const original=fs.readFileSync(path.join(__dirname,'hostgator-official.svg'),'utf8');
const start=original.indexOf('<g id="Snappy-Default">');let depth=0,end;
for(const tag of original.slice(start).matchAll(/<g\b[^>]*>|<\/g>/g)){depth+=tag[0].startsWith('</')?-1:1;if(depth===0){end=start+tag.index+tag[0].length;break;}}
if(start<0||!end)throw Error('Missing official mascot');
fs.writeFileSync(path.join(__dirname,'hostgator-mark.svg'),'<svg xmlns="http://www.w3.org/2000/svg" width="29" height="39" viewBox="0 0 29 39" fill="none" stroke="none" fill-rule="evenodd">'+original.slice(start,end)+'</svg>\n');
records.push({id:'hostgator',file:'hostgator-mark.svg',url:'https://www.hostgator.com/web-hosting',sourcePage:'https://www.hostgator.com/web-hosting',extraction:'Original Snappy-Default SVG group; paths and colors preserved. ViewBox limited to the mascot.'});
const sources=read('source-inspection.json'),companies={};
fs.mkdirSync(path.join(root,'public/logo/official'),{recursive:true});
for(const r of records){
  const bytes=fs.readFileSync(path.join(__dirname,r.file)),ext=path.extname(r.file);let width,height;
  if(ext==='.png'){width=bytes.readUInt32BE(16);height=bytes.readUInt32BE(20);}
  else if(ext==='.webp'){width=300;height=82;}
  else {const svg=bytes.toString();if(!/<svg\b/.test(svg)||/<script\b|<foreignObject\b|\bonload\s*=|<use\b/i.test(svg))throw Error('Unexpected SVG: '+r.id);const box=svg.match(/viewBox="([^"]+)"/)?.[1].trim().split(/[\s,]+/).map(Number);width=box?.[2]||parseFloat(svg.match(/\bwidth="([^"]+)"/)?.[1]);height=box?.[3]||parseFloat(svg.match(/\bheight="([^"]+)"/)?.[1]);}
  if(!(width>0&&height>0))throw Error('Missing dimensions: '+r.id);
  const file='/logo/official/'+r.id+ext;fs.copyFileSync(path.join(__dirname,r.file),path.join(root,'public',file));
  companies[r.id]={file,width,height,shape:width/height>1.5?'wide':'square',sourcePage:r.sourcePage||sources.find(s=>s.id===r.id).source,sourceAsset:r.url,checked:'2026-12-03',sha256:createHash('sha256').update(bytes).digest('hex'),...(r.extraction?{extraction:r.extraction}:{})};
}
if(Object.keys(companies).length!==12)throw Error('Expected twelve official logos');
fs.writeFileSync(path.join(root,'data/company-logo-assets.json'),JSON.stringify({checked:'2026-12-03',scope:'Official artwork replaces the eleven letter placeholders and the blurry BigRock copy. Original colors and proportions are preserved.',companies},null,2)+'\n');
console.log('Saved 12 official company logos.');
