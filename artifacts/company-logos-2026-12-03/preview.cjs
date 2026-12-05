const fs=require('node:fs');
const path=require('node:path');
const express=require('express');
const app=express();
app.get('/__logo-audit',(_req,res)=>{
  const files=fs.readdirSync(__dirname).filter(f=>/-official\.(?:svg|png|webp)$|liquid-web-wordmark\.svg/.test(f));
  res.type('html').send('<!doctype html><html><head><meta charset="utf-8"><title>Company logo audit</title><style>body{font:16px Arial;background:#f6f3fa;margin:30px}.logos{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}figure{margin:0;padding:20px;background:white;border-radius:12px}img{width:150px;height:150px;object-fit:contain}#hostgator-source{margin-top:30px;padding:30px;background:#2e578b}h2{font-size:18px}</style></head><body><h1>Official company logo assets</h1><div class="logos">'+files.map(file=>'<figure><h2>'+file+'</h2><img src="/__logo-assets/'+file+'" alt=""></figure>').join('')+'</div><div id="hostgator-source">'+fs.readFileSync(path.join(__dirname,'hostgator-official.svg'),'utf8')+'</div></body></html>');
});
app.use('/__logo-assets',express.static(__dirname));
app.use(require('../../index'));
app.listen(3034,'127.0.0.1',()=>console.log('Logo preview ready on 3034'));
