const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const {companies}=require('../data/company-logo-assets.json');
const logo=require('../data/company-logos');
const directory=require('../data/directory-products');
const usa=require('../data/usa-hosting');

module.exports=pages=>{
  for(const [id,asset] of Object.entries(companies)){
    const bytes=fs.readFileSync(path.join(__dirname,'../public',asset.file));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256,id+' must match its recorded official artwork');
    assert.ok(asset.width>0&&asset.height>0&&asset.checked&&asset.sourceAsset,id+' needs provenance and dimensions');
    assert.equal(new URL(asset.sourcePage).protocol,'https:');
    assert.ok(['square','wide'].includes(asset.shape));
    if(asset.file.endsWith('.svg')){
      const svg=bytes.toString();
      assert.match(svg,/<svg\b/);
      assert.ok(!/<script\b|<foreignObject\b|\bonload\s*=|<use\b/i.test(svg),id+' must be a self-contained image');
      assert.ok(!/font-family="Arial,sans-serif"[^>]*>\w{1,2}<\/text>/.test(svg),id+' must not keep a generated letter tile');
    }else assert.ok(asset.width>=128&&asset.height>=80,id+' raster logo must be clear at the display sizes');
    for(const route of ['/','/reviews','/'+id]){
      const image=pages.get(route).match(new RegExp('<img\\b[^>]*data-company-logo="'+id+'"[^>]*>'))?.[0];
      assert.ok(image&&image.includes('src="'+asset.file+'"'),id+' needs its official logo on '+route);
      assert.ok(image.includes('data-logo-shape="'+asset.shape+'"'),id+' needs its matching proportions');
    }
  }
  for(const id of directory.order){
    assert.equal(directory.companies[id].logo,logo(id).file,id+' directory source must use the shared logo');
    assert.ok(fs.existsSync(path.join(__dirname,'../public',logo(id).file)),id+' logo must ship locally');
  }
  const usaPage=pages.get('/top-10-web-hosting-providers-in-usa');
  for(const p of usa.providers){
    const image=usaPage.match(new RegExp('<img\\b[^>]*data-company-logo="'+p.id+'"[^>]*>'))?.[0];
    assert.ok(image&&image.includes('src="'+logo(p.id).file+'"'),p.name+' USA listing must show the same logo');
  }
  const comparison=pages.get('/compare'),models=JSON.parse(comparison.match(/const plans = ([\s\S]*?);\s*const picker =/)[1]);
  for(const id of directory.order){assert.equal(models[id].logo,logo(id).file);assert.equal(models[id].logoShape,logo(id).shape);}
  console.log(`Company logo checks passed: ${Object.keys(companies).length} official assets and ${directory.order.length} shared company logos.`);
};
