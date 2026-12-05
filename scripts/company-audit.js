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
    'Official plan prices and scoped features rechecked: 30 November 2026. Company-background sources retain 21 November. Scope: global .com products. This is a dated source comparison, not a checkout purchase or a live-price feed. The full record is research/brand-prices-features-2026-11-30.json.', '',
    `Reviewed all ${entries.length} company pages, ${Object.values(catalogue).reduce((n,c)=>n+c.plans.length,0)} named primary-plan tiers and ${products.length} additional product offers. ${products.filter(p=>p.price).length} additional offers have an advertised rate; other entries explain the price or global-specification gap.`, '',
    `Customer-review snapshots remain 19 November. The wider ${Object.values(catalogue).reduce((n,c)=>n+c.services.length,0)}-entry service directory retains its original 20 November check; seven Hostinger additions and six BigCloudy product refreshes carry a 21 November date. Adding current product offers does not imply that every older listing was reverified.`, '',
    'The six BigCloudy specialist products and 23 named tiers were also rechecked on 30 November. Their US-dollar prices, 12-month or 36-month commitments and resources match the earlier observations. See research/brand-prices-features-2026-11-30.json; the original 21 November research remains available.', '',
    '## Corrections and important distinctions', '',
    '- Bluehost: corrected the 12-month Starter / Business / eCommerce Essentials renewals to US$13.79 / US$18.29 / US$27.49 per month. Added a verified Professional Email rate for one user; kept its separate term and capacity.',
    '- DreamHost: the selected Black Friday shared cards now require 48 months at US$1.79 / US$2.79 / US$6.79 per month. Updated the full first payments, matching renewals, self-managed Stack 4 VPS and Remixer Build. The advertised sale ends 30 November. Removed the obsolete alternate four-year pricing.',
    '- Hosting.com additional products: read dynamic cards in the browser with the relevant selector. Previously missing cPanel, WordPress, WooCommerce, managed VPS, dedicated and reseller prices now have explicit terms. Linux VPS 2GB is US$3.49/month for 36 months. Preserve stated upfront totals, including the one-cent WordPress/WooCommerce difference.',
    '- Namecheap: use the displayed US first-year payments (26.88 / 34.88 / 58.88), rather than multiplying monthly labels. Use a neutral 50 GB storage label for Stellar Business because source terminology differs.',
    '- Namecheap sale terms: the page advertises an additional coupon through 4 December, but the final discounted checkout amount is unverified. Purchases at the sale price are excluded from the usual hosting money-back guarantee.',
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
