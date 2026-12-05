const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '../..');
const names = {bluehost:'Bluehost',dreamhost:'DreamHost',godaddy:'GoDaddy',hosting:'Hosting.com',hostinger:'Hostinger',namecheap:'Namecheap',ultahost:'UltaHost'};
const records = [...new Map(JSON.parse(fs.readFileSync(path.join(__dirname,'browser-captures.json'),'utf8')).map(row=>[row.provider+'/'+row.section,row])).values()];
Object.assign(records.find(row=>row.provider==='namecheap'&&row.section==='features'),{clip:{x:0,y:3000,width:1425,height:1600},crop:{x:0,y:560,width:1425,height:660},pixelChanges:'Continuous section crop only; website content unchanged.'});
function dimensions(bytes) {
  let offset=2;
  while(offset<bytes.length){
    if(bytes[offset]!==255)throw new Error('Invalid JPEG marker');
    const marker=bytes[offset+1],length=bytes.readUInt16BE(offset+2);
    if([0xc0,0xc1,0xc2].includes(marker))return {width:bytes.readUInt16BE(offset+7),height:bytes.readUInt16BE(offset+5)};
    offset+=length+2;
  }
  throw new Error('Missing JPEG dimensions');
}
const providers = {};
for(const id of Object.keys(names)) {
  const directory=path.join(root,'public/images/providers',id);
  fs.mkdirSync(directory,{recursive:true});
  providers[id]={};
  for(const section of ['hero','plans','features']) {
    const row=records.find(r=>r.provider===id&&r.section===section);
    if(!row)throw new Error('Missing section '+id+'/'+section);
    const bytes=fs.readFileSync(path.join(__dirname,row.file));
    const file='/images/providers/'+id+'/'+section+'-section-2026-12-03.jpg';
    fs.writeFileSync(path.join(root,'public',file),bytes);
    const source=new URL(row.source);source.hash='';
    const term=id==='hosting'&&section==='plans'?'1-year term':row.term;
    const displayContext=section==='plans'?'US-dollar display · '+row.region+' · '+term:row.region;
    providers[id][section]={
      file,...dimensions(bytes),kind:'screenshot',section,provider:id,
      label:section==='hero'?'Official web-hosting page':section==='plans'?'Official hosting plans':'Official website feature section',
      alt:section==='hero'?names[id]+' web-hosting page showing the website header, hosting offer and hero section.':section==='plans'?names[id]+' website plan section showing its hosting tiers, US-dollar offers and included features.':names[id]+' website feature section showing its published hosting features and descriptions.',
      caption:displayContext+'. Captured 3 December 2026.'+(section==='plans'?' Website offers may differ from the dated comparison below.':''),
      captured:'2026-12-03',sourcePage:source.href,currency:row.currency,region:row.region,
      ...(section==='plans'?{term}:{}),captureMethod:'Browser screenshot of the rendered official website section',
      captureRecord:'artifacts/provider-section-screenshots-2026-12-03/browser-captures.json',
      clip:row.clip,
      ...(id==='namecheap'&&section==='features'?{clip:{x:0,y:3000,width:1425,height:1600},crop:{x:0,y:560,width:1425,height:660},pixelChanges:'Continuous section crop only; website content unchanged.'}:{}),
      sha256:crypto.createHash('sha256').update(bytes).digest('hex')
    };
  }
}
fs.writeFileSync(path.join(root,'data/provider-screenshots.json'),JSON.stringify({captured:'2026-12-03',scope:'Static hero, plan and feature screenshots for seven retained provider reviews. BigCloudy keeps its existing section captures. BigRock keeps its existing images at the owner’s request because its global site redirects to the regional website. These captures do not change dated plan research.',providers},null,2)+'\n');
fs.writeFileSync(path.join(__dirname,'browser-captures.json'),JSON.stringify(records,null,2)+'\n');
console.log('Adopted '+Object.keys(providers).length*3+' official website section screenshots.');
