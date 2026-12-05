const fs = require('node:fs');
const path = require('node:path');
const base = path.join(__dirname, '../public');
const root = '#hosting-glass-page.pg-premium';

// Scope the approved demo styles above the old editorial style specificity.
// Parse blocks rather than splitting commas inside :is(), :not() or media queries.
function selectors(value) {
  const items=[]; let start=0, depth=0;
  for(let i=0;i<value.length;i++) {
    if(value[i]==='('||value[i]==='[') depth++;
    if(value[i]===')'||value[i]===']') depth--;
    if(value[i]===','&&!depth){items.push(value.slice(start,i));start=i+1;}
  }
  items.push(value.slice(start));
  return items.map(s=>{
    s=s.trim();
    if(s===':root'||s==='body')return root;
    if(s==='html')return 'html';
    return root+' '+s;
  }).join(', ');
}
function scope(css) {
  let result='', position=0;
  while(position<css.length) {
    const open=css.indexOf('{',position);
    if(open<0){result+=css.slice(position);break;}
    const prelude=css.slice(position,open);
    let depth=1, quote=null, i=open+1;
    for(;i<css.length&&depth;i++) {
      const ch=css[i];
      if(quote){if(ch===quote&&css[i-1]!=='\\')quote=null;continue;}
      if(ch==='"'||ch==="'"){quote=ch;continue;}
      if(ch==='{')depth++;
      if(ch==='}')depth--;
    }
    const body=css.slice(open+1,i-1);
    const media=prelude.replace(/\/\*[\s\S]*?\*\//g,'').trim().startsWith('@');
    result+=(media?prelude:selectors(prelude.replace(/\/\*[\s\S]*?\*\//g,'')))+' {'+(media?scope(body):body)+'}\n';
    position=i;
  }
  return result;
}
module.exports = () => {
  const target=path.join(base,'design');
  fs.mkdirSync(target,{recursive:true});
  for(const name of ['infrastructure.jpg','hostinger-logo.png','instrument-sans-latin.woff2','instrument-serif-italic-latin.woff2','image-details.json']) fs.copyFileSync(path.join(base,'premium-preview/assets',name),path.join(target,name));
  fs.writeFileSync(path.join(base,'premium-fonts.css'),fs.readFileSync(path.join(base,'premium-preview/fonts.css'),'utf8').replaceAll('./assets/','/design/'));
  fs.writeFileSync(path.join(base,'premium.css'),scope(fs.readFileSync(path.join(base,'premium-preview/style.css'),'utf8'))+'\n'+root+' .site-header nav a[aria-current] {color:#fff;border-bottom-color:#ba91ff;}\n'+root+' .brand-disc img[src="/design/hostinger-logo.png"] {width:135px;height:135px;border-radius:25px;}\n'+root+' .perspective-copy > .quiet-link {display:inline-block;margin-top:20px;color:#ead8ff;border-color:#8e75a3;}\n');
};
