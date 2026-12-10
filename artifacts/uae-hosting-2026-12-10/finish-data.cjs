const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const root = path.resolve(__dirname, '../..');
const faqPath = path.join(root, 'data/faq-content.json');
const faq = JSON.parse(fs.readFileSync(faqPath, 'utf8'));
faq['uae-hosting-faq'] = [
  ['Does a UAE company address mean the server is in the UAE?', 'A company address identifies the business, while the hosting location identifies the infrastructure running the website. A local supplier can offer Dubai, European or other server options. Request the origin city for the exact plan, and ask separately where backups are stored. A nearby CDN does not establish the origin location.'],
  ['Which UAE providers should a small business compare first?', 'AEserver, Buzinessware and Tasjeel are useful starting points for business website research. BIGBANG ITS and GCC Web Hosting add further local choices. Compare the selected service, website limits, email, backups and complete invoice. The shortlist reflects published services and local presence; list position does not establish independently tested performance or support quality.'],
  ['How should enterprise hosting be compared with shared hosting?', 'Start with the application and the work required to operate it. ASPGulf and eHosting DataFort offer managed infrastructure services that need a workload specification and proposal. Compare compute, storage, licences, management responsibilities and recovery objectives. An entry shared plan has a different scope, so its headline price cannot represent an enterprise deployment.'],
  ['What costs should be checked before ordering UAE hosting?', 'Request the full first payment, its billing period and the later renewal amount. Check VAT, domain renewal, email, backup restores, migration, licences and setup charges. Keep AED and US-dollar offers in their published currencies until comparing complete invoices. A monthly equivalent may require an annual payment, and a custom service needs a written quote.']
];
for (const [question, answer] of faq['uae-hosting-faq']) {
  const count = answer.split(/\s+/).length;
  if (count < 50 || count > 60) throw new Error(question + ': ' + count + ' words');
}
fs.writeFileSync(faqPath, JSON.stringify(faq, null, 2) + '\n');
async function main() {
  const url = 'https://cdn-ildnglc.nitrocdn.com/yLUfWpMTFOhTdgsQDnNViqovBQkjmUok/assets/images/optimized/rev-3e876fb/tasjeel.ae/wp-content/uploads/2026/12/tasjeel-ae-logo-on-dark.png';
  const response = await fetch(url, {signal:AbortSignal.timeout(25000)});
  if (!response.ok) throw new Error('Tasjeel artwork: HTTP ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.readUInt32BE(12) !== 0x49484452) throw new Error('Expected PNG artwork');
  const file = '/logo/official/tasjeel.png';
  fs.writeFileSync(path.join(root,'public',file),bytes);
  const manifestPath = path.join(root,'data/company-logo-assets.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath,'utf8'));
  manifest.companies.tasjeel = {file,width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20),shape:'wide',sourcePage:'https://tasjeel.ae/',sourceAsset:url,checked:'2026-12-10',sha256:createHash('sha256').update(bytes).digest('hex')};
  fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2)+'\n');
  const data = require('../../data/uae-hosting');
  const evidence = {checked:data.checked,scope:'Seven UAE provider additions. Earlier global and regional research dates are preserved.',method:'Official public service pages, company contacts and the Midis Group eHDF profile. No purchase or performance benchmark was performed.',providers:data.providers.map(p=>({id:p.id,name:p.name,companyBase:p.base,companySource:p.companySource,offer:p.plan,price:p.price,currency:p.currency,term:p.term,firstPayment:p.firstPayment,renewal:p.renewal,location:p.location,locationSource:p.locationSource,publishedDubaiOffer:p.locationPublished,publishedAedPrice:p.aedPublished,sources:p.sources,limits:['Checkout not tested','Refund eligibility not confirmed for the selected order','Speed, uptime and support responses not measured','No customer score assigned']}))};
  fs.writeFileSync(path.join(root,'research/uae-hosting-sources-2026-12-10.json'),JSON.stringify(evidence,null,2)+'\n');
  console.log('Saved four UAE FAQs, seven provider source records and the official Tasjeel logo.');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
