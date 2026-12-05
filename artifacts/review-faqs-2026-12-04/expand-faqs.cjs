const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../..');
const target=path.join(root,'data/faq-content.json');
const content=JSON.parse(fs.readFileSync(target,'utf8'));
const additions=require('./additions.json');
const directory=require(path.join(root,'data/directory-products'));
let added=0;
for(const id of directory.order){
 const group='review-'+id+'-faq', entries=content[group];
 if(!entries||!additions[id])throw Error('Missing FAQ group: '+id);
 for(const entry of additions[id]){
  const existing=entries.find(([question])=>question===entry[0]);
  if(existing){if(existing[1]!==entry[1])throw Error('Answer changed since preparation: '+id);continue;}
  entries.push(entry);added++;
 }
 if(entries.length<8||entries.length>10)throw Error(id+': expected 8–10 FAQs, found '+entries.length);
 if(new Set(entries.map(([q])=>q.toLowerCase())).size!==entries.length)throw Error('Repeated question: '+id);
}
fs.writeFileSync(target,JSON.stringify(content,null,2)+'\n');
fs.writeFileSync(path.join(root,'research/company-review-faqs-2026-12-04.json'),JSON.stringify({updated:'2026-12-04',scope:'Every company review now has eight provider-specific FAQs. Existing answers and purchase-policy notes are retained. New answers use the plan facts already documented in the reviews; original source-check dates and protected facts are unchanged.',added,totalCompanyAnswers:directory.order.reduce((sum,id)=>sum+content['review-'+id+'-faq'].length,0),companies:directory.order.map(id=>({id,count:content['review-'+id+'-faq'].length,questions:content['review-'+id+'-faq'].map(([q])=>q)}))},null,2)+'\n');
console.log('Added '+added+' FAQs; '+directory.order.length+' company reviews each have eight answers.');
