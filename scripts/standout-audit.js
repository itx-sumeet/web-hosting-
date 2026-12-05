const fs=require('node:fs');
const path=require('node:path');
const data=require('../data/provider-standouts.json');
const research=require('../data/provider-research');

module.exports=()=>{
  const lines=[
    '# Company product differences', '',
    'Product-source check: 21 November 2026. These are useful reasons to consider a company for a particular job. They are not claims that a feature is exclusive, that the company is best for everyone, or that we measured its performance.', '',
    '## Coverage', '',
    'All nine company pages have a product-difference section before their plan tables. The homepage and review directory show a short summary. The copy uses familiar language, explains the practical benefit, gives an example and names the product scope.', '',
    'Eight companies have two product explanations supported by official .com product or help pages. BigRock has a catalogue-based section with global details unconfirmed.', '',
    'The original product-difference research did not change saved prices, primary plan specifications, review scores or service-category assignments. Hostinger’s section uses the current AI Builder name and cites its rename announcement; older product names appear only as historical context.', '',
    'The subsequent BigCloudy specialist research adds six highlighted products, 23 named tiers and five guides. Its six service records received documented category and date updates. At that stage, legacy shared-plan prices and review scores were unchanged. A later price-and-feature recheck on 30 November updates documented offers; see research/brand-prices-features-2026-11-30.json. See research/bigcloudy-specialist-research-2026-11-21.json and research/bigcloudy-specialist-browser-2026-11-21.json.', '',
    ...research.providers.flatMap(provider=>{
      const entry=data.providers[provider.id];
      return [
        '## '+provider.name, '', entry.intro, '',
        ...entry.items.flatMap(item=>[
          '### '+item.name, '', item.benefit, '',
          '**Who it helps:** '+item.audience+'.', '',
          '**Example:** '+item.example, '',
          '**What to check:** '+item.check, '',
          '**Scope:** '+item.scope+'. Status: '+item.status+'.', '',
          ...item.sources.map(([label,url])=>'- ['+label+']('+url+')'), ''
        ])
      ];
    }),
    '## Validation', '',
    'Checked the homepage, review directory and all nine company pages at 1280 px and 320 px in the running browser. No page or product-card horizontal overflow was found. Checked the new section link on desktop and mobile: the heading stays visible and the company URL does not gain a section ID. The existing protected-fact check verifies that prices, plan limits, ratings and service matches remain unchanged.', '',
    '## Maintenance', '',
    'Edit data/provider-standouts.json after checking the exact official product. Preserve the difference between shared hosting, separate products and add-ons. Run npm run content:refresh, npm test and npm run seo:audit. Prices and review scores keep their own evidence dates.', ''
  ];
  fs.writeFileSync(path.join(__dirname,'../COMPANY-STANDOUTS.md'),lines.join('\n'));
  console.log('Wrote COMPANY-STANDOUTS.md for nine companies.');
};
