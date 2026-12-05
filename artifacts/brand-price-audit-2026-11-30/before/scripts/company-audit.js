const fs=require('node:fs');
const path=require('node:path');
const details=require('../data/provider-details.json');
const catalogue=require('../data/provider-catalogue');
const research=require('../data/provider-research');

module.exports=()=>{
  const entries=Object.entries(details.providers);
  const products=entries.flatMap(([,d])=>d.products);
  const report=[
    '# Company content and pricing recheck', '',
    'Official company and product review: 21 November 2026. Scope: global .com products. This is a dated source comparison, not a checkout purchase or a live-price feed.', '',
    `Reviewed all ${entries.length} company pages, ${Object.values(catalogue).reduce((n,c)=>n+c.plans.length,0)} named primary-plan tiers and ${products.length} additional product offers. ${products.filter(p=>p.price).length} additional offers have an advertised rate; other entries explain the price or global-specification gap.`, '',
    `Customer-review snapshots remain 19 November. The wider ${Object.values(catalogue).reduce((n,c)=>n+c.services.length,0)}-entry service directory retains its original 20 November check; seven Hostinger additions and six BigCloudy product refreshes carry a 21 November date. Adding current product offers does not imply that every older listing was reverified.`, '',
    'A separate BigCloudy specialist dataset adds six product highlights and 23 named tiers, with five original guides. These tiers are additional to the legacy plan and offer counts above. They use observed US-dollar product-page displays with 12-month or 36-month commitments; no checkout invoice or renewal is claimed. See research/bigcloudy-specialist-research-2026-11-21.json.', '',
    '## Corrections and important distinctions', '',
    '- Namecheap: use the displayed US first-year payments (26.88 / 34.88 / 58.88), rather than multiplying monthly labels. Use a neutral 50 GB storage label for Stellar Business because source terminology differs.',
    '- Hosting.com: browser review of the official US/global Black Friday page confirmed all three one-year rates, first payments and stated renewal rates. The page identifies OpenAPI/MCP and Pro’s Claude Skills Pack. It also says Marketing Suite is automatically added in checkout; its cost needs inspection. No checkout was submitted.',
    '- GoDaddy: standard US cards explicitly identify cPanel. The lowest VPS rate is Linux-only; larger configurations still support Windows. Separate WordPress rates use different terms.',
    '- BigCloudy: homepage JetBackup descriptions differ from the complimentary-backup exclusions in the terms. The page explains this conflict and requests written coverage rather than assuming the broader claim.',
    '- UltaHost: keep named-card rates separate from lower headline promotions. Initial terms, shared mailbox limits and backup-retention duration still need confirmation. Origins in 2018 and US incorporation in 2021 are different facts.',
    '- BigRock: readable .com information provides company context, but its current About link redirected to a regional store. No regional figures establish a global offer.',
    '',
    '## Company source record', '',
    ...research.providers.flatMap(p=>{const d=details.providers[p.id],c=catalogue[p.id];return[
      `### ${p.name}`, '',
      ...d.about.paragraphs.map(text=>text+'\n'),
      `[Company source](${d.about.source}) — ${d.about.sourceLabel}; reviewed ${d.about.checked}.`, '',
      `Primary family: ${c.family}. ${c.term}. ${c.range}. Status: ${d.planCheck.status}.`, '',
      `[Primary pricing source](${d.planCheck.source}). ${d.planCheck.note}`, '',
      '| Named plan | Advertised rate | First-term base payment | Term |',
      '| --- | --- | --- | --- |',
      ...c.plans.map(t=>`| ${t.name} | ${t.intro} | ${t.firstPayment} | ${t.billing} |`), '',
      '| Other product | Named plan | Advertised offer | Billing / scope | Source |',
      '| --- | --- | --- | --- | --- |',
      ...d.products.map(o=>`| ${o.name} | ${o.plan||'Confirm global product'} | ${o.price||'Unconfirmed'} | ${o.term} | [Source](${o.source}) |`), ''
    ];}),
    '## Layout and maintenance', '',
    'Every company page now starts with a two-column About section and a company fact panel, followed by the primary plan comparison, additional product offers, feature rows, a support/backup section, editorial assessment and the complete service directory. Pricing and features have explicit product scope. Tables scroll within their own frame; product and feature rows stack on mobile.', '',
    'Maintain provider-details.json for sourced profiles and additional offers, provider-catalogue.js for named plan comparisons, provider-research.js for entry billing examples and dated feedback, and provider-services.json for the wider service directory. Run npm run content:refresh and npm test after factual updates.', ''
  ].join('\n');
  fs.writeFileSync(path.join(__dirname,'..','COMPANY-RECHECK.md'),report);
};
