const fs = require('node:fs');
const path = require('node:path');
const data = require('../data/provider-services.json');
const catalogue = require('../data/provider-catalogue');
const research = require('../data/provider-research');
const {categories,providersFor} = require('../data/hosting-categories');

module.exports = function writeServiceAudit() {
  const all = Object.values(data.providers).flatMap(p=>p.services);
  const pending = all.filter(s=>s.verification==='confirm-global');
  const lines = [
    '# Company services and category audit', '',
    'Original service-listing check: 20 November 2026; seven Hostinger additions and six BigCloudy product refreshes verified 21 November. Implemented locally; not deployed by this task. Official plan prices and scoped features were separately rechecked on 30 November; company-background sources retain 21 November; review-rating snapshots retain 19 November. See COMPANY-RECHECK.md.', '',
    `${all.length} service and tool listings across ${research.providers.length} companies, mapped to ${Object.keys(categories).length} public service guides. ${all.length-pending.length} listings use accessible official .com catalogue/product evidence; ${pending.length} require confirmation of the current global offer. This is a catalogue review, not a purchase, product test or guarantee of complete availability.`, '',
    'Scope: '+data.scope, '',
    '## Provider coverage', '',
    '| Company | Services and tools | Global offers needing confirmation | Category coverage |',
    '| --- | ---: | ---: | --- |',
    ...research.providers.map(p=>{
      const item=data.providers[p.id];
      const tags=[...new Set(item.services.flatMap(s=>s.categories))];
      return `| ${p.name} | ${item.services.length} | ${item.services.filter(s=>s.verification==='confirm-global').length} | ${tags.map(tag=>categories[tag].label).join(', ')} |`;
    }), '',
    '## Material corrections and limits', '',
    '- Added missing cloud services for DreamHost (DreamCompute, DreamObjects and DreamPress) and Namecheap (EasyWP). DreamObjects is configurable object storage, not an automatic website-backup promise.',
    '- Added Hosting.com Enhance and cPanel reseller offerings, managed/unmanaged VPS, application hosting and related tools. Do not assume Plesk availability from old copy.',
    '- GoDaddy offers VPS and a separate branded reseller storefront programme. [Its dedicated servers were retired](https://www.godaddy.com/en/help/dedicated-servers-end-of-life-42327), so GoDaddy is excluded from physical dedicated-server matches. Old reseller marketing references to dedicated servers do not override that retirement notice.',
    '- Bluehost and UltaHost VDS products are virtual servers and appear in VPS; each provider’s separate physical dedicated-server product supports its dedicated category match.',
    '- Hostinger agency services support its agency/reseller match; its cloud/VPS products do not establish physical dedicated-server availability. Hostinger Restore is an environmental initiative and is excluded from backup/storage services.',
    '- BigRock global .com storefront could not be fully confirmed from this location. Regional redirects, blocked pages, regional prices and test-shop pages were not used to invent global specifications. Its documented service families are marked for confirmation.',
    '- BigCloudy global catalogue lists cPanel shared hosting and dedicated servers, but their current global orders need confirmation because product links lead to a regional store.',
    '- Separately reviewed the six requested BigCloudy pages: forex, SEO, offshore, n8n and DMCA-labelled VPS, plus Magento hosting. Added five specialist guide matches and scoped 23 named tiers to their own products. Observed US-dollar display prices do not confirm global checkout availability, renewal or server location. See research/bigcloudy-specialist-research-2026-11-21.json.',
    '- Domain privacy, SSL, CDN, marketing tools and application templates have their own product scope. A category match is not a guarantee that the service is included in a compared shared plan. Optional cPanel software does not imply every server plan includes its licence.',
    '- Added seven dated Hostinger tools: AI-managed VPS, GPU hosting, managed Node.js, CLI, Preview, SDKs and AI Router. AI assistance is included with VPS, and GPU rental does not establish a physical dedicated-server offer. These tools are mapped to VPS, cloud or applications as appropriate.',
    '- This service catalogue does not assign prices. The separately checked product offers are documented in COMPANY-RECHECK.md. No new performance claims, platform ratings or availability guarantees were added.', '',
    '## Category membership', '',
    ...Object.values(categories).map(c=>`- ${c.label} (${c.path}): ${providersFor(c,catalogue).map(p=>research.providers.find(r=>r.id===p.id).name).join(', ')}.`), '',
    '## Per-service source record', '',
    ...research.providers.flatMap(p=>[
      '### '+p.name,'',data.providers[p.id].note,'',
      ...data.providers[p.id].services.map(s=>`- **${s.name}** — ${s.text} [Service link](${s.url}); [listing evidence](${s.source}) (${s.sourceType}). Categories: ${s.categories.join(', ')}. Status: ${s.verification}. Checked: ${s.checked||data.providers[p.id].checked}.`),''
    ]),
    '## Maintenance and checks','',
    'Edit data/provider-services.json after a fresh service-source check. Category membership, company service sections, search/filter tags and category structured data share that catalogue. New guide copy lives in data/service-categories.js. Run npm run content:refresh, npm test and npm run seo:audit. Restart the preview process after changing server-side data modules.','',
    'npm test checks all services appear on their company page, all matching product URLs appear in the right category, all declared categories are valid, global sources avoid Indian domains/paths, and virtual-server/retired-product corrections remain in place. Browser layout checks are recorded in SEO-AUDIT.md.',''
  ];
  fs.writeFileSync(path.join(__dirname,'..','SERVICE-AUDIT.md'),lines.join('\n'));
};
