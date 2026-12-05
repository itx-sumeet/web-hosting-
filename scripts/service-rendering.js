const {categories} = require('../data/hosting-categories');
const serviceResearch = require('../data/provider-services.json');

module.exports = ({research, catalogue, mark, icon, escape, external}) => {
  const entries = Object.values(categories);
  const groups = [['hosting','Hosting services'],['website','Website and business services']];
  const checked = iso => `<time datetime="${iso}">${new Date(iso+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</time>`;
  const serviceDate = checked(serviceResearch.checked)+(serviceResearch.latestAddition?'; additions checked '+checked(serviceResearch.latestAddition):'');
  function categoryProviders(matches) {
    const serviceLink = (s, linkedUrls) => {
      const name = linkedUrls.has(s.url) ? `<span>${escape(s.name)}</span>` : external(s.url,s.name);
      linkedUrls.add(s.url);
      return `<li>${name}${s.checked?`<span class="pg-meta">Checked ${checked(s.checked)}</span>`:''}${s.verification==='confirm-global'?'<span class="pg-service-unconfirmed">Global offer needs confirmation</span>':''}</li>`;
    };
    return `<div class="pg-category-provider-grid">${matches.map(item=>{
      const p=research.providers.find(p=>p.id===item.id);
      const pending=item.services.every(s=>s.verification==='confirm-global');
      const linkedUrls = new Set();
      return `<article class="pg-category-provider" data-category-provider="${p.id}"><div class="pg-category-provider-top">${mark(p.id)}<div><h3>${escape(p.name)}</h3><p>${item.services.length} matching ${item.services.length===1?'service':'services'}${pending?' · confirmation needed':''}</p></div></div><ul class="pg-category-matches">${item.services.slice(0,3).map(s => serviceLink(s, linkedUrls)).join('')}</ul>${item.services.length>3?`<details class="pg-more-services"><summary>View ${item.services.length-3} more matching ${item.services.length-3===1?'service':'services'}</summary><ul class="pg-category-matches">${item.services.slice(3).map(s => serviceLink(s, linkedUrls)).join('')}</ul></details>`:''}${pending?'<p class="pg-pending-note">Confirm the current global product and specifications before buying.</p>':''}<div class="pg-category-provider-links"><a href="/${p.id}">Read ${escape(p.name)} review</a></div></article>`;
    }).join('')}</div>`;
  }
  function menu() {
    return `<details class="pg-hosting-menu" data-nav="categories"><summary>Services</summary><div class="pg-hosting-menu-panel">${groups.map(([key,label])=>`<div class="pg-menu-service-group"><p>${label}</p>${entries.filter(c=>c.section===key).map(c=>`<a href="${c.path}">${icon(c.icon)}<span>${escape(c.label)}</span></a>`).join('')}</div>`).join('')}<a class="pg-menu-all-guides" href="/hosting-types">Browse all ${entries.length} service guides</a></div></details>`;
  }
  function guideDirectory() {
    const goals = [
      ['A blog, portfolio or small business site', 'Start with the space, email and help your website needs. These guides explain the main choices for getting it online.', ['shared', 'wordpress', 'builders']],
      ['An online store', 'Your shop needs support for its platform, busy checkouts and changing orders. Find out which hosting details deserve a closer look.', ['ecommerce', 'magento', 'storage']],
      ['A web app or automation', 'Find a service that supports your code, keeps your data and handles the jobs your app runs.', ['applications', 'vps', 'n8n-vps']],
      ['Websites for clients', 'Look at separate accounts, client access and who provides support. The right setup depends on how you want to run the service.', ['reseller', 'cpanel', 'professional']],
      ['Domains and business email', 'Understand registration, renewals and mailboxes, including what you can buy separately from website hosting.', ['domains', 'email', 'security']],
      ['A safer or faster website', 'Learn what backup, security and speed tools do, and which questions to ask before paying for them.', ['storage', 'security', 'performance']]
    ];
    return `  <div data-page="hosting-types" data-title="Hosting and Website Service Guides" data-description="Find simple explanations of hosting, domains, email, backups and website tools, with practical comparisons and buying checks." hidden>
    <div class="pg-shell pg-inner-header"><header class="pg-inner-hero pg-glass"><p class="pg-eyebrow">Hosting guides</p><h1 id="pg-hosting-types-title" tabindex="-1">Find the right kind of hosting</h1><p class="pg-hero-copy">Not sure where to start? Choose the type of website or service you need. Our ${entries.length} guides explain the features worth paying attention to and link to the relevant hosting company reviews.</p><p class="pg-meta">By <a href="/about">top web hosting reviews.</a> · Guides updated ${checked(require('../data/service-guide-content').updated)} · Source dates appear on the provider listings.</p></header></div>
    <section class="pg-shell pg-chunk" aria-labelledby="pg-guide-goals"><div class="pg-section-head"><div><p class="pg-eyebrow">Start here</p><h2 id="pg-guide-goals" tabindex="-1">What do you need hosting for?</h2></div></div><article class="pg-card pg-card-copy pg-review-block"><h3>Choose around your website</h3><p>A simple website, a busy shop and a custom app can need different plans. Start with the closest match below. If your project needs Windows, the <a href="/hosting/windows">Windows hosting guide</a> explains the choice between web hosting and a VPS.</p></article><div class="pg-card-grid">${goals.map(([title,text,slugs])=>`<article class="pg-card pg-card-copy"><h3>${escape(title)}</h3><p>${escape(text)}</p><ul class="pg-guide-goal-links">${slugs.map(slug=>`<li><a href="${categories[slug].path}">${escape(categories[slug].label)}</a></li>`).join('')}</ul></article>`).join('')}</div></section>
    ${groups.map(([key,label])=>`<section class="pg-shell pg-chunk" aria-labelledby="pg-guides-${key}"><div class="pg-section-head"><h2 id="pg-guides-${key}">${label}</h2></div><div class="pg-card-grid">${entries.filter(c=>c.section===key).map(c=>`<article class="pg-card pg-card-copy"><span class="pg-topic-icon">${icon(c.icon)}</span><h3>${escape(c.label)}</h3><p>${escape(c.summary)}</p><a class="pg-text-link" href="${c.path}">Read the ${escape(c.short)} guide</a></article>`).join('')}</div></section>`).join('')}
    <section class="pg-shell pg-chunk"><article class="pg-card pg-card-copy pg-review-block"><h2>Ready to look at providers?</h2><p>Once you know which kind of service you need, open a company review for its plans, prices and points to keep in mind. Each guide links to providers with relevant offers.</p><p>Use the price for the product you want to buy. A shared-hosting offer will have different costs from a VPS or business mailbox. Check the full payment and renewal before ordering.</p><p><a href="/reviews">Read hosting company reviews</a> · <a href="/compare">Compare hosting plans</a> · <a href="/how-we-review">How we check our sources</a></p></article></section></div>\n\n`;
  }
  return {categoryProviders,menu,guideDirectory,checked,serviceDate};
};
