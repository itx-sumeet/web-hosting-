const money = require('../public/price-format').format;
require('./build-premium-assets')();
const faqContent = require('../data/faq-content.json');
const fs = require('node:fs');
const path = require('node:path');
const research = require('../data/provider-research');
const catalogue = require('../data/provider-catalogue');
const seoPages = require('../data/seo-pages');
const editorial = require('../data/provider-editorial');
const file = path.join(__dirname, '..', 'hosting-demo.html');
let html = fs.readFileSync(file, 'utf8');
const beginMarker = '  <!-- Begin editorial pages -->';
const endMarker = '  <!-- End editorial pages -->';
const begin = html.indexOf(beginMarker);
const end = html.indexOf(endMarker);
if (begin < 0 || end < begin) throw new Error('Missing editorial boundaries');
const body = html.slice(begin + beginMarker.length, end);
const tags = [...body.matchAll(/^ {2}<(?:article|div)\b[^>\n]*\bdata-page="([^"]+)"[^>\n]*>/gm)];
const pages = new Map(tags.map((tag, i) => [tag[1], body.slice(tag.index, tags[i + 1]?.index ?? body.length)]));
const oldHome = pages.get('home');
const logos = Object.fromEntries(research.providers.map(p => [p.id, `<img class="pg-logo" data-brand="${p.id}" src="/logo/${p.id}.png" alt="" width="37" height="37" loading="lazy">`]));
const heroArt = oldHome.match(/<figure class="pg-art">[\s\S]*?<\/figure>/)?.[0] ?? '';
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const external = (url, label) => `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;
const sourceList = entries => {
  const sources = new Map();
  for (const [label, url] of entries) {
    if (!sources.has(url)) sources.set(url, new Set());
    sources.get(url).add(label);
  }
  return [...sources].map(([url, labels]) => {
    const [label, ...otherUses] = [...labels];
    return `<li>${external(url, label)}${otherUses.length ? ` <span class="pg-meta">Also used for: ${escape(otherUses.join('; '))}.</span>` : ''}</li>`;
  }).join('');
};
const date = '<time datetime="2026-11-19">19 November 2026</time>';
const companyResearch = require('../data/provider-details.json');
const companyDetails = require('./company-details')({catalogue, escape, external});
const planDate = companyDetails.date(companyResearch.checked);
const specialistProducts = require('./specialist-products')({escape, external, date: companyDetails.date});
const source = p => external(p.official, `${p.name} official plan page`);
const section = (id, title, content) => `  <section class="pg-shell pg-chunk" aria-labelledby="${id}"><div class="pg-section-head"><h2 id="${id}" data-anchor-page="home" tabindex="-1">${title}</h2></div>${content}</section>`;
const cards = entries => `<div class="pg-card-grid">${entries.map(([title, copy]) => `<article class="pg-card pg-card-copy"><h3>${title}</h3><p class="pg-meta">${copy}</p></article>`).join('')}</div>`;
const faq = (entries, groupName) => entries.map(([question, answer]) => `<details class="pg-faq-item" name="${escape(groupName)}"><summary class="pg-faq-question"><span class="pg-faq-label">${escape(question)}</span><span class="pg-faq-indicator" aria-hidden="true"></span></summary><div class="pg-faq-answer"><p>${escape(answer)}</p></div></details>`).join('\n');
const faqPanel = require('./faq-design')({escape, faq});
const coverage = c => c.plans.length ? `${c.plans.length} plans compared` : 'Global pricing pending verification';
const guides = require('./editorial-guides')({date, faq, faqPanel});
const hostingDirectory = require('./hosting-directory')({research, catalogue, logos, date, planDate, escape, external, faq, faqPanel});
const authority = require('./authority-content')({research, catalogue, editorial, logos, date, planDate, escape, external, hostingDirectory});

function priceTable(providers, label) {
  return `<div class="pg-table-frame"><table class="pg-table" aria-label="${label}"><thead><tr><th scope="col">Provider and plan</th><th scope="col">Introductory offer</th><th scope="col">Renewal or standard price</th><th scope="col">Capacity</th><th scope="col">Backup coverage</th></tr></thead><tbody>${providers.map(p => `<tr><th scope="row"><a href="#review-${p.id}">${escape(p.name)} ${escape(p.plan)}</a></th><td>${money(p.compactIntro)}</td><td>${money(p.compactRenewal)}</td><td>${escape(p.capacity)}</td><td>${escape(p.backup)}</td></tr>`).join('\n')}</tbody></table></div>`;
}

function companyPriceTable(providers, label) {
  return `<div class="pg-table-frame pg-company-range-frame" tabindex="0" aria-label="${label}. Scroll horizontally to see all columns."><table class="pg-table pg-company-range-table" aria-label="${label}"><thead><tr><th scope="col">Company</th><th scope="col">Hosting service</th><th scope="col">Price range</th><th scope="col">Payment period</th></tr></thead><tbody>${providers.map(p => {
    const c = catalogue[p.id];
    const logo = logos[p.id].replace(/ data-brand="[^"]+"/, '').replace('class="pg-logo"', 'class="pg-logo pg-table-company-logo"');
    return `<tr><th scope="row"><a class="pg-table-company" href="/${p.id}">${logo}<span>${escape(p.name)}</span></a></th><td>${escape(c.family)}<br><span class="pg-meta">${coverage(c)}</span></td><td>${money(c.range)}</td><td>${escape(c.term)}</td></tr>`;
  }).join('')}</tbody></table></div>`;
}

function planFamily(p) {
  const c = catalogue[p.id];
  const id = 'review-' + p.id;
  if (!c.plans.length) return `<section class="pg-shell pg-chunk" aria-labelledby="${id}-prices"><div class="pg-section-head"><h2 id="${id}-prices" data-anchor-page="${id}" tabindex="-1">Plans and pricing</h2><span class="pg-scope">Global quote required</span></div><div class="pg-card pg-card-copy pg-plan-family"><h3>Confirm the global offer</h3><p>${escape(c.priceNote)}</p><p>Ask for the plan name, website and storage limits, email and backup details. Get the full first payment and next renewal payment in writing. We will add a plan table when the global offer can be confirmed.</p><p class="pg-meta">Latest source review ${companyDetails.date(c.planChecked)}. ${escape(companyResearch.providers[p.id].planCheck.note)} ${external(c.planSource, 'Visit the official .com website')}.</p>${companyDetails.plainTerms(p)}</div></section>`;
  const rows = [
    ['Monthly price shown', 'intro'],
    ['First payment before extras', 'firstPayment'],
    ['Payment period', 'billing'],
    ['Websites / domains', 'websites'],
    ['Storage', 'storage'],
    ['Email', 'email'],
    ['Backups', 'backups'],
    ['Other listed features', 'extra']
  ];
  return `<section class="pg-shell pg-chunk" aria-labelledby="${id}-prices"><div class="pg-section-head"><h2 id="${id}-prices" data-anchor-page="${id}" tabindex="-1">Plans and pricing</h2><span class="pg-scope">${c.plans.length} plans compared</span></div>
    ${authority.premium.planCards(p)}
    <div class="pg-card pg-card-copy pg-plan-family"><h3>${escape(c.family)}</h3><p class="pg-meta">${escape(c.term)} · plan cards checked ${companyDetails.date(c.planChecked)}</p><p>${escape(c.priceNote)}</p>
    <p class="pg-meta pg-table-hint">Scroll the table sideways to see every plan on smaller screens.</p><div class="pg-table-frame" tabindex="0" aria-label="Scroll to compare all ${escape(p.name)} plans"><table class="pg-table pg-tier-table" aria-label="${escape(p.name)} plan and feature comparison"><thead><tr><th scope="col">Plan feature</th>${c.plans.map(t => `<th scope="col">${escape(t.name)}</th>`).join('')}</tr></thead><tbody>${rows.map(([label,key]) => `<tr${key === 'intro' ? ' class="pg-tier-price-row"' : ''}><th scope="row">${escape(label)}</th>${c.plans.map(t => `<td>${money(t[key])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="pg-meta">${external(c.planSource, 'Official plan comparison and current offer')}. ${p.id==='namecheap'?'The first-year payments above are the amounts displayed by the source; they differ from multiplying its monthly labels.':'Calculated base payments use the advertised monthly rate and billed term.'} Confirm taxes and any optional charges before paying. “Unlimited” and “unmetered” remain subject to the provider’s resource and usage terms.</p>${companyDetails.alternativeBilling(p, c.planSource)}${companyDetails.plainTerms(p)}</div>
  </section>`;
}

function companyFeatures(p) {
  const c=catalogue[p.id], id='review-'+p.id;
  return `<section class="pg-shell pg-chunk pg-company-features" aria-labelledby="${id}-plan"><div class="pg-section-head"><div><p class="pg-eyebrow">Know what you get</p><h2 id="${id}-plan" data-anchor-page="${id}" tabindex="-1">Features the company provides</h2></div></div><p class="pg-company-section-intro">${c.plans.length ? 'Compare the features of the exact plan you want. Plan details were checked '+companyDetails.date(c.featuresChecked)+'. A tool sold by the company is not automatically included in every plan.' : 'We could not confirm what each global plan includes. The notes below explain the available sources. Ask for a written list of features with your quote.'}</p><div class="pg-feature-facts">${c.features.map(f=>`<article class="pg-feature-fact"><h3>${escape(f.title)}</h3><p class="pg-feature-applies"><span>Applies to</span>${escape(f.scope)}</p><div><p>${escape(f.text)}</p>${external(f.source??c.planSource,'Read feature source')}</div></article>`).join('')}</div></section>`;
}

function companyServices(p) {
  const c = catalogue[p.id];
  const id = 'review-' + p.id;
  const {categories} = require('../data/hosting-categories');
  const {groups} = require('../data/provider-services.json');
  const checked = new Date(c.servicesChecked + 'T00:00:00Z').toLocaleDateString('en-GB', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  const tags = [...new Set(c.services.flatMap(s => s.categories))];
  const grouped = Object.entries(groups).filter(([key]) => c.services.some(s => s.group === key));
  return `<section class="pg-shell pg-chunk pg-service-catalogue" aria-labelledby="${id}-services"><div class="pg-section-head"><div><p class="pg-eyebrow">More from ${escape(p.name)}</p><h2 id="${id}-services" data-anchor-page="${id}" tabindex="-1">Hosting types and other services</h2></div><span class="pg-scope">${c.services.length} services and tools</span></div><p>${escape(c.serviceNote)}</p><p class="pg-meta">Service listings checked <time datetime="${c.servicesChecked}">${checked}</time>. These listings do not update the dated plan prices above. Features, availability and charges depend on the selected product.</p><nav class="pg-service-tags" aria-label="${escape(p.name)} service categories">${tags.map(tag=>`<a href="${categories[tag].path}">${escape(categories[tag].label)}</a>`).join('')}</nav><div class="pg-service-groups">${grouped.map(([key,label],i)=>`<details class="pg-service-group"${i===0?' open':''}><summary><span>${escape(label)}</span><span class="pg-service-count">${c.services.filter(s=>s.group===key).length}</span><span class="pg-group-indicator" aria-hidden="true"></span></summary><ul class="pg-service-list">${c.services.filter(s=>s.group===key).map(s=>`<li data-company-service="${escape(s.key)}"><div><h3>${escape(s.name)}</h3><p>${escape(s.text)}</p>${s.verification==='confirm-global'?'<p class="pg-pending-note">Confirm the current global offer with the provider.</p>':''}<div class="pg-service-category-links">${s.categories.map(tag=>`<a href="${categories[tag].path}">${escape(categories[tag].label)}</a>`).join('')}</div></div><div class="pg-service-source">${external(s.url,s.verification==='confirm-global'?'Check global availability':'View service')}<small>${escape(s.sourceType)}${s.checked ? ` · checked ${companyDetails.date(s.checked)}` : ''}</small>${s.source!==s.url?external(s.source,'Listing source'):''}</div></li>`).join('')}</ul></details>`).join('')}</div></section>`;
}

function home() {
  return `  <div data-page="home" data-title="Web Hosting Reviews and Plan Comparisons" data-description="Compare hosting plans, features and customer feedback in plain English.">
  ${authority.hero()}

  ${authority.directorySection()}

  ${authority.premium.research()}
  ${authority.premium.learning()}
  ${hostingDirectory.serviceBrowser()}

  ${section('pg-needs-title', 'Start with the website you want to run', cards([
    ['A first website or portfolio', 'Start with the pages, images and email accounts you need. Check shared hosting plans that support your website software and offer suitable backups. Choose enough storage to grow without paying for features you will not use.'],
    ['Several business or client sites', 'Add up the storage used by every website and database. Ask whether you can restore one site or test updates before publishing. A high website limit still shares the plan’s storage and other resources.'],
    ['An online store or custom application', 'Check that the plan supports your store or application. Look for enough resources, a way to test changes and backups that protect recent orders. Test your website and checkout before committing to a long contract.']
  ]))}



  ${section('pg-home-pricing-title', 'Compare hosting prices and plan features', `<p class="pg-meta">Global .com offers rechecked ${planDate}. Prices are in US dollars. Each range covers the named hosting service; VPS, dedicated and other products have separate prices. Offers we could not confirm are marked clearly.</p>
    <div class="pg-card pg-market-summary"><h3>Global offers</h3>${companyPriceTable(research.providers, 'Global company plan ranges')}</div>
    <p class="pg-meta">“Quote required” means we could not confirm the current global price. Ask the provider for the full cost. Taxes, domain renewals, email and optional extras can change your bill.</p><a href="#compare">Compare billing and plan details</a>`)}

  ${section('pg-buying-title', 'Compare the full cost before you pay', cards([
    ['Read the first invoice', 'Start with the amount due today. A low monthly figure may need several years paid at once. Compare the same payment period and currency so you can see the real difference.'],
    ['Budget for the next term', 'Renewal is what you pay to keep a service after its first period. Ask for that full amount. Add email, domains and tools that start charging after a free offer ends.'],
    ['Plan for recovery and a move', 'Ask what is backed up, how long copies are kept and how to restore them. Confirm whether the move includes files, databases and email. Keep your own backup and test the new website before cancelling the old service.']
  ]))}

  ${section('pg-method-title', 'How to use our research', `<div class="pg-card-grid">
    <article class="pg-card pg-card-copy"><h3>Official plan pages and terms</h3><p class="pg-meta">We use provider pages to check plan features, offer terms and costs. We label calculated totals and prices we could not confirm. Every company review links to its sources.</p></article>
    <article class="pg-card pg-card-copy"><h3>What other customers say</h3><p class="pg-meta">Trustpilot shows company feedback. HostAdvice and HostingSeekers add reviews and guides. We explain which service each source covers so you can judge whether it helps with your choice.</p></article>
    <article class="pg-card pg-card-copy"><h3>What we have not tested</h3><p class="pg-meta">Prices, features and ratings can change. We have not run our own hosting speed or uptime tests. Our compression example shows how a sample file changes size; it does not rank providers.</p></article>
  </div><p class="pg-meta">Read recent feedback about the product you plan to buy. Check the review count and the source date. We keep each platform’s findings separate so you can see where they agree and where they differ.</p><p class="pg-meta"><a href="/how-we-review">Read our hosting research method</a> · <a href="#compression">Understand caching, compression and test results</a></p>`)}

  <section class="pg-questions-section" aria-labelledby="pg-faq-title"><div class="pg-shell pg-chunk pg-faq">
    ${faqPanel({id:'pg-faq-title', title:'Questions before you choose?', intro:'Understand the essentials, from plan limits and pricing to backups and moving your website.', questions:faqContent["pg-faq-title"]})}
  </div></section>
  ${authority.premium.closing()}
  </div>\n\n`;
}

function reviewsPage() {
  return `  <div data-page="reviews" data-title="Web Hosting Company Reviews" data-description="Compare hosting companies, plan features and customer feedback." hidden>
    <div class="pg-shell pg-inner-header"><header class="pg-inner-hero pg-glass"><p class="pg-eyebrow">Find your next web host</p><h1 id="pg-reviews-title" tabindex="-1">Web hosting reviews made clear</h1><p class="pg-hero-copy">Compare ${research.providers.length} hosting companies without getting lost in the small print. Start with the features you need, then read a full review before you choose.</p><p class="pg-meta">By <a href="/about">top web hosting reviews.</a> · Official plan review ${planDate} · Customer-feedback snapshot ${date} · <a href="/how-we-review">How we research hosting</a></p></header></div>
    ${authority.directorySection()}
    <section class="pg-shell pg-chunk"><div class="pg-section-head"><h2>Turn your shortlist into a clear choice</h2></div>${cards([
      ['Match the features', 'Compare storage, website limits, email and backups for the exact plan. A company may sell several hosting services with different features.'],
      ['Check the full price', 'Look at the payment due today, the length of the contract and any services that renew separately. A monthly rate may require years of payment upfront.'],
      ['Read the customer feedback', 'Look for recent reviews about the service you need. A company rating can include domains, email and server products as well as web hosting.']
    ])}<p><a href="/compare">Compare plans side by side</a> · <a href="/hosting-types">Explore the hosting guides</a></p></section>
  </div>\n\n`;
}

function review(p) {
  const c = catalogue[p.id];
  const companyQuestions = p.questions;
  const id = 'review-' + p.id;
  const anchor = suffix => `${id}-${suffix}`;
  const old = pages.get(id);
  // Preserve capture dates. Remove obsolete captures for offers that changed or
  // whose current numerical price could not be confirmed.
  const captures = ['bigcloudy', 'bigrock', 'hosting', 'hostinger'].includes(p.id) ? [] : [...old.matchAll(/<figure class="pg-screenshot">[\s\S]*?<\/figure>/g)].map(m => m[0]);
  const sourceCards = [
    `<article class="pg-card pg-research-card"><h3>Trustpilot</h3><p class="pg-meta pg-source-type">Company-wide feedback · checked on the date below</p><p class="pg-source-score"><strong>${p.trustpilot.score ? escape(p.trustpilot.score) + ' / 5' : escape(p.trustpilot.status)}</strong><span>${p.trustpilot.count ? escape(p.trustpilot.count) + ' reviews' : 'Score and count not verified'}</span></p><ul class="pg-source-points"><li><strong>What customers mention</strong>${escape(p.trustpilot.positive)}</li><li><strong>Concerns to consider</strong>${escape(p.trustpilot.negative)}</li></ul>${external(p.trustpilot.url, 'Read the Trustpilot profile')}</article>`,
    ...['hostadvice', 'hostingseekers'].filter(key => p[key]).map((key, i) => `<article class="pg-card pg-research-card"><h3>${i ? 'HostingSeekers' : 'HostAdvice'}</h3><p class="pg-meta pg-source-type">${escape(p[key].scope)}</p><ul class="pg-source-points"><li><strong>What the source covers</strong>${escape(p[key].finding)}</li><li><strong>What to keep in mind</strong>${escape(p[key].limit)}</li></ul>${external(p[key].url, 'Read the source coverage')}</article>`)
  ].join('\n');
  return `  <article class="pg-review-story" id="${id}" data-page="${id}" data-title="${escape(p.name)} Hosting Review: Plans and Features" data-description="${escape(c.summary)}" aria-labelledby="review-title-${p.id}" hidden>
    <div class="pg-shell pg-inner-header">
      <a class="pg-review-back" href="#reviews">All hosting providers</a>
      ${authority.reviewHeader(p)}
    </div>
    <nav class="pg-shell pg-jump-nav" aria-label="On this review"><a href="#${anchor('about')}">About</a>${p.id==='bigcloudy'?'<a href="#review-bigcloudy-specialists">Specialist products</a>':''}<a href="#${anchor('standouts')}">Why choose it</a><a href="#${anchor('prices')}">Plans and pricing</a><a href="#${anchor('products')}">Other products</a><a href="#${anchor('plan')}">Features</a><a href="#${anchor('operations')}">Support and backups</a><a href="#${anchor('services')}">All services</a><a href="#${anchor('research')}">Customer feedback</a><a href="#${anchor('faq')}">FAQ</a></nav>
    ${companyDetails.profile(p)}
    ${specialistProducts.highlights(p)}
    ${companyDetails.distinctive(p)}
    ${planFamily(p)}
    ${authority.analysis(p)}
    ${companyDetails.products(p)}
    ${companyFeatures(p)}
    ${companyDetails.operations(p)}
    ${authority.assessment(p)}
    ${companyServices(p)}
    <section class="pg-shell pg-chunk pg-fit-section" aria-labelledby="${anchor('fit')}"><div class="pg-glass pg-fit-band pg-contrast-panel"><h2 id="${anchor('fit')}" data-anchor-page="${id}" tabindex="-1">Is this hosting right for you?</h2><div class="pg-fit-grid"><div><h3>Who should consider it?</h3><p>${escape(c.fit)}</p></div><div><h3>What should you check?</h3><p>${escape(c.consideration)}</p></div></div></div></section>
    <section class="pg-shell pg-chunk" aria-labelledby="${anchor('buying')}"><div class="pg-card pg-card-copy pg-review-block"><h2 id="${anchor('buying')}" data-anchor-page="${id}" tabindex="-1">Before you buy</h2><p>Before paying, confirm the plan, billing term, global offer and control panel. Check the full first payment, renewal costs, trial charges and what the migration service covers.</p><details class="pg-entry-example"><summary>${c.plans.length ? escape(p.plan) + ": an entry-plan billing example" : "Global quote checklist"}</summary><dl class="pg-feature-detail">${p.prices.map(([label,value]) => `<div><dt>${escape(label)}</dt><dd>${money(value)}</dd></div>`).join('')}</dl><p>${escape(p.priceNote)}</p><h3>${escape(p.cautionTitle)}</h3><p>${escape(p.caution)}</p>${external(p.documents[0]?.[1] ?? p.official, 'Official billing and service details')}</details></div></section>
    <section class="pg-shell pg-chunk" aria-labelledby="${anchor('research')}"><h2 id="${anchor('research')}" data-anchor-page="${id}" tabindex="-1">What customers and reviewers say</h2><p class="pg-meta pg-research-intro">Sources checked ${date}. Trustpilot scores cover feedback about the whole company and may change. Customer comments describe individual experiences. We identify the product covered by each outside reviewer.</p><div class="pg-research-grid">${sourceCards}</div></section>
    <section class="pg-questions-section" aria-labelledby="${anchor('faq')}"><div class="pg-shell pg-chunk pg-faq">${faqPanel({id:anchor('faq'), title:p.name+' FAQs', intro:'Plan details, pricing and practical checks before you buy.', questions:companyQuestions})}</div></section>
    <section class="pg-shell pg-chunk" aria-labelledby="${anchor('evidence')}"><div class="pg-card pg-card-copy pg-review-block"><h2 id="${anchor('evidence')}" data-anchor-page="${id}" tabindex="-1">Sources and verification</h2><p>Plan details come from the linked provider pages. Notes from company profiles and other reviewers are named separately. Prices show a dated offer. Check the product, payment period and final bill before buying.</p><ul class="pg-note-list">${sourceList([['Official company product catalogue', c.source], ['Official plan-family comparison', c.planSource], [companyResearch.providers[p.id].about.sourceLabel, companyResearch.providers[p.id].about.source], ...companyResearch.providers[p.id].products.map(product => [product.name+' product information', product.source]), ...p.documents])}</ul><p class="pg-meta">We have not run our own speed, uptime or support tests for these plans. A company rating or a test of another product does not measure the performance of this plan.</p>
      ${captures.length ? `<details class="pg-archive"><summary>View official-page screenshots captured 18 November 2026</summary><p class="pg-meta">These older screenshots are for reference. Use the dated plan details above and check the current official order before buying.</p>${captures.join('\n')}</details>` : ''}
      <a href="#compression">Read our website compression guide</a>
    </div></section>
    ${hostingDirectory.related(p)}
    <section class="pg-shell pg-chunk" aria-labelledby="${anchor('alternatives')}"><div class="pg-section-head"><h2 id="${anchor('alternatives')}">Compare other hosting providers</h2></div><p class="pg-meta">Check the hosting family, required features and billing term when comparing ${escape(p.name)} with another provider.</p><div class="pg-card-grid">${seoPages['/' + p.id].related.map(key => { const other = research.providers.find(item => item.id === key); const family = catalogue[key]; return `<article class="pg-card pg-card-copy"><h3>${escape(other.name)} hosting review</h3><p class="pg-meta">${escape(family.family)}. ${escape(family.highlights.slice(0, 2).join('. '))}.</p><a href="/${key}">View ${escape(other.name)} plan details</a></article>`; }).join('')}</div><p class="pg-meta"><a href="/compare?first=${p.id}">Compare ${escape(p.name)} features side by side</a></p></section>
  </article>\n\n`;
}

const {markup: comparison, models: comparePlans} = require('./global-comparison')({research, catalogue, logos, date, planDate, escape, external, companyPriceTable, priceTable});

let compression = pages.get('compression').replace(/  <!-- Begin compression buying guide -->[\s\S]*?  <!-- End compression buying guide -->\n/g, '');
compression = compression.replace('>Hosting compression</h1>', '>Gzip and Brotli website compression</h1>');
// Keep the sample explanation readable without changing its data or controls.
for (const [oldText,newText] of [
  [
    "HTTP compression reduces the bytes sent for text files such as HTML, CSS, and JavaScript. Try the same HTML sample in three formats, then see how we’ll test hosting plans.",
    "Gzip and Brotli make text files smaller before your browser downloads them. Try the same sample in three formats. Then learn how to check a real website."
  ],
  [
    "Sample file · Host benchmarks pending",
    "Sample file · This example does not test hosting companies"
  ],
  [
    "How we’ll compare hosts",
    "How to compare hosting results"
  ],
  [
    "The request’s Accept-Encoding header says which compression formats the browser can read.",
    "The browser tells the server which compression types it can read. This message is called Accept-Encoding."
  ],
  [
    "The response’s Content-Encoding header says which format was actually used, such as gzip or br for Brotli.",
    "The server sends a label called Content-Encoding. It tells the browser whether the file uses Gzip, Brotli or another format."
  ],
  [
    "The browser reconstructs the original file. Smaller responses can cut transfer time, especially on slower connections.",
    "The browser reads the original file from the smaller download. Sending less data can help on a slow connection."
  ],
  [
    "The lab shows the difference for one sample HTML file. Savings depend on the file and compression settings. Compare actual page load times separately, and optimize images or video using formats designed for them.",
    "This example compares one HTML file. The saving changes with the file and settings. Check real page-loading times separately. Pictures and videos need their own size checks."
  ],
  [
    "A CDN can apply its own compression. Compare results by delivery path before attributing a result to the hosting plan.",
    "A CDN may compress the file too. Check whether a result comes from the host or the CDN before judging the hosting plan."
  ]
]) compression = compression.replaceAll(oldText,newText);

compression = compression.replace(/  <\/div>\s*$/, guides.compression + '  </div>\n\n');
html = html.slice(0, begin + beginMarker.length) + '\n' + home() + reviewsPage() + research.providers.map(review).join('') + comparison + compression + guides.methods + guides.about + hostingDirectory.pages() + html.slice(end);
// The website has one light appearance; dark panels are section-level styling.
html = html.replace("    bindChoice('appearance', (theme) => { root.dataset.theme = theme; });", '');
html = require('./hero-design')({research, catalogue, escape})(html);
// Keep the browser comparison on the same global plan records as the tables.
html = html.replace(/const plans = [\s\S]*?\n    const picker =/, 'const plans = ' + JSON.stringify(comparePlans, null, 2) + ';\n    const picker =');
html = html.replace(/    const renewalNames =[\s\S]*?    const noteTitles =/, '    const noteTitles =');
html = html.replace("const fields = ['intro', 'bill', 'renewal', 'renewalBill', 'websites', 'storage', 'backups'];", "const fields = ['intro', 'bill', 'renewal', 'renewalBill', 'websites', 'storage', 'email', 'backups', 'extras'];");
html = html.replace("new Intl.NumberFormat('en-IN')", "new Intl.NumberFormat('en-US')");
html = html.replace(/    function (?:termBill|updateCompare)\([\s\S]*?(?=    function updateDemo)/, `    function updateCompare(announce = false) {
      const selected = picker.map(control => control.value);
      picker.forEach((control, index) => {
        const key = selected[index];
        for (const option of control.options) option.disabled = option.value === selected[1 - index];
        const plan = plans[key];
        names[index].textContent = plan.name;
        logos[index].src = '/logo/' + key + '.png';
        for (const field of fields) { if (window.SitePricing) window.SitePricing.write(cells[field][index], plan[field]); else cells[field][index].textContent = plan[field]; }
        noteTitles[index].textContent = plan.name;
        notes[index].textContent = plan.note;
        sources[index].href = plan.source;
        sources[index].textContent = plan.provider + ' official details';
        reviewLinks[index].href = '/' + key;
        reviewLinks[index].textContent = 'Read the ' + plan.provider + ' review';
      });
      if (announce) compareStatus.textContent = 'Comparing ' + names.map(node => node.textContent).join(' and ') + '.';
    }

`);

// Use real URLs for navigation between pages, keeping fragments for sections.
const pageLinks = new Map([['home', '/'], ['reviews', '/reviews'], ['compare', '/compare'], ['compression', '/compression'], ...research.providers.map(p => ['review-' + p.id, '/' + p.id])]);
html = html.replace(/href="#([a-z][a-z0-9-]*)"/g, (original, target) => pageLinks.has(target) ? 'href="' + pageLinks.get(target) + '"' : original);
html = html.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="Compare ten hosting providers with clear pricing explanations, plan limits and dated findings from Trustpilot, HostAdvice and HostingSeekers.">');
html = html.replace('<title>Web Hosting Reviews &amp; Plan Comparisons | Web Hosting Compressions</title>', '<title>Web Hosting Reviews and Pricing Compared | Web Hosting Compressions</title>');
html = html.replace(/\n  #hosting-glass-page \.pg-provider-summary \{[^\n]+\}\n(?:  #hosting-glass-page[^\n]*\n){5}/g, '\n');
html = html.replace(/\n  \/\* Research copy layout \*\/[\s\S]*?(?=<\/style>)/, '');
html = html.replace('</style>\n\n<section id="hosting-glass-page"', `
  /* Research copy layout */
  #hosting-glass-page { font-size: 16px; }
  #hosting-glass-page .pg-meta { font-size: .875rem; }
  #hosting-glass-page .pg-hero-copy { font-size: clamp(16px,1.55vw,18px); }
  #hosting-glass-page .pg-provider { grid-template-columns: minmax(0,.85fr) minmax(0,1.6fr) minmax(0,1.1fr); align-items: start; padding: 20px; }
  #hosting-glass-page .pg-provider-top { grid-column: 1; grid-row: 1; }
  #hosting-glass-page .pg-provider-summary { grid-column: 2; grid-row: 1 / span 2; margin: 0; font-size: 1rem; line-height: 1.7; }
  #hosting-glass-page .pg-provider .pg-features { grid-column: 3; grid-row: 1 / span 2; grid-template-columns: 1fr; font-size: .875rem; }
  #hosting-glass-page .pg-provider .pg-secondary { grid-column: 1; grid-row: 2; margin: 0; min-height: 44px; white-space: normal; }
  #hosting-glass-page .pg-card-copy p, #hosting-glass-page .pg-review-story .pg-fit-grid p, #hosting-glass-page .pg-plan-questions details p, #hosting-glass-page .pg-review-story .pg-feature-detail dd, #hosting-glass-page .pg-source-points { font-size: 1rem; line-height: 1.7; }
  #hosting-glass-page .pg-note-list { font-size: 1rem; }
  #hosting-glass-page .pg-card-copy a, #hosting-glass-page .pg-jump-nav a, #hosting-glass-page .pg-table, #hosting-glass-page .pg-pickers select { font-size: .875rem; }
  #hosting-glass-page .pg-archive { margin: 24px 0; }
  #hosting-glass-page .pg-archive summary { cursor: pointer; font-weight: 600; padding: 12px 0; }
  #hosting-glass-page .pg-faq details p { color: var(--pg-subtle); font-size: 1rem; line-height: 1.8; }
  #hosting-glass-page .pg-scope { display: inline-block; margin: 8px 0; padding: 4px 9px; border: 1px solid var(--pg-line); border-radius: 8px; color: var(--pg-accent); background: var(--pg-panel-soft); font-size: .875rem; font-weight: 600; }
  #hosting-glass-page .pg-plan-family { padding: clamp(16px,3vw,28px); }
  #hosting-glass-page .pg-plan-family .pg-table-frame { margin: 20px 0 14px; border: 1px solid var(--pg-line); border-radius: 12px; overflow-x: auto; }
  #hosting-glass-page .pg-tier-table { min-width: 700px; table-layout: fixed; }
  #hosting-glass-page .pg-table-hint { display: none; }
  #hosting-glass-page .pg-tier-table th, #hosting-glass-page .pg-tier-table td { padding: 14px; vertical-align: top; overflow-wrap: anywhere; }
  #hosting-glass-page .pg-tier-table th:first-child { width: 155px; }
  #hosting-glass-page .pg-tier-table thead th { background: var(--pg-panel-soft); color: var(--pg-ink); font-size: 1rem; }
  #hosting-glass-page .pg-tier-price-row td { font-size: 1.125rem; font-weight: 700; color: var(--pg-accent); }
  #hosting-glass-page .pg-company-feature-grid .pg-card, #hosting-glass-page .pg-service-grid .pg-card { display: flex; flex-direction: column; align-items: flex-start; padding: 22px; }
  #hosting-glass-page .pg-company-feature-grid .pg-card > a, #hosting-glass-page .pg-service-grid .pg-card > a { margin-top: auto; padding-top: 14px; }
  #hosting-glass-page .pg-company-feature-grid .pg-scope { font-size: .875rem; line-height: 1.4; }
  #hosting-glass-page .pg-company-highlights { font-size: .875rem; }
  #hosting-glass-page .pg-entry-example { margin: 18px 0; padding: 16px; border: 1px solid var(--pg-line); border-radius: 12px; }
  #hosting-glass-page .pg-entry-example summary { cursor: pointer; font-weight: 650; }
  #hosting-glass-page .pg-entry-example .pg-feature-detail { margin: 14px 0; }
  #hosting-glass-page .pg-breadcrumbs { margin-bottom: 14px; }
  #hosting-glass-page .pg-breadcrumbs ol { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; list-style: none; padding: 0; margin: 0; }
  #hosting-glass-page .pg-breadcrumbs li + li::before { content: '/'; margin-right: 8px; color: var(--pg-subtle); }
  #hosting-glass-page .pg-card-copy p + p { margin-top: 14px; }
  #hosting-glass-page .pg-footer-links { display: flex; flex-wrap: wrap; gap: 10px 18px; }
  @media (max-width: 800px) {
    #hosting-glass-page .pg-table-hint { display: block; }
    #hosting-glass-page .pg-provider { grid-template-columns: minmax(0,1fr) minmax(0,1fr); }
    #hosting-glass-page .pg-provider-summary { grid-column: 1 / -1; grid-row: 2; }
    #hosting-glass-page .pg-provider .pg-features { grid-column: 1 / -1; grid-row: 3; grid-template-columns: repeat(2,minmax(0,1fr)); }
    #hosting-glass-page .pg-provider .pg-secondary { grid-column: 2; grid-row: 1; justify-self: end; }
  }
  @media (max-width: 475px) {
    #hosting-glass-page .pg-provider { grid-template-columns: minmax(0,1fr); }
    #hosting-glass-page .pg-provider .pg-secondary { grid-column: 1; grid-row: 4; justify-self: start; }
    #hosting-glass-page .pg-provider .pg-features { grid-template-columns: 1fr; }
  }
</style>\n\n<section id="hosting-glass-page"`);
html = html.replace(/<nav class="pg-footer-links"[\s\S]*?<\/nav>/g, '');
html = html.replace('<span>Web Hosting Compressions</span>\n    <button', '<span>Web Hosting Compressions</span>\n    <nav class="pg-footer-links" aria-label="Research and guides"><a href="/about">About top web hosting reviews.</a><a href="/how-we-review">How we research hosting</a><a href="/compare">Compare hosting plans</a><a href="/compression">Compression guide</a></nav>\n    <button');
// Avoid accumulating whitespace when the footer is regenerated.
html = html.replace(/(<span>Web Hosting Compressions<\/span>)\n\s*\n\s*(<button)/, '$1\n    <nav class="pg-footer-links" aria-label="Research and guides"><a href="/about">About top web hosting reviews.</a><a href="/how-we-review">How we research hosting</a><a href="/compare">Compare hosting plans</a><a href="/compression">Compression guide</a></nav>\n    $2');
html = require('./extract-site-images')(html, path.join(__dirname, '..'));
html = html.replace(/(<figure class="pg-art">\s*<img)(?![^>]*fetchpriority=)/, '$1 fetchpriority="high"');
html = authority.shell(html);
fs.writeFileSync(file, html);
// Keep the legacy EJS entry points on the same checked content as Express.
for (const p of [{id: 'index'}, ...research.providers]) {
  const route = p.id === 'index' ? '/' : '/' + p.id;
  fs.writeFileSync(path.join(__dirname, '..', 'views', p.id + '.ejs'), `<%# Content is maintained in data/provider-research.js, data/provider-catalogue.js and hosting-demo.html. %>\n<%- sitePages.get('${route}') %>\n`);
}
const audit = [
  '# Hosting content research audit',
  '',
  'Original plan and review snapshot: 19 November 2026. Official company and product information rechecked 21 November 2026; see data/provider-details.json and COMPANY-RECHECK.md. Review-platform figures retain their original date. Original service-listing check: 20 November 2026; seven Hostinger additions checked 21 November; see SERVICE-AUDIT.md and data/provider-services.json for product sources, category membership and global confirmation limits. Scope: the homepage, nine provider reviews, service guides, the comparison page and compression explanation. This is not a live-price feed or an independent verification of customer allegations.',
  '',
  '## Current company-page update', '',
  'All nine pages present sourced company background, named hosting plans, separate product offers, scoped features, support and recovery details, the full service directory and dated customer-feedback context. Official global plan cards were rechecked on 21 November; BigRock remains global-quote pending. Source dates and review snapshots are shown separately.', '',
  '## Editorial rules',
  '',
  '- Use global .com product pages and USD offers. Never relabel regional allocations or convert local rates as a global quote.',
  '- Attribute Trustpilot findings to individual posts or its automated review summary. Scores and counts are dated company-profile observations, not a hosting benchmark.',
  '- Identify the actual HostAdvice product; do not transfer VPS or premium-tier measurements to entry shared plans.',
  '- Identify HostingSeekers material as directory, comparison or historical news coverage. Explain conflicts with current official information.',
  '- Label calculations, standard prices, trials and unknown totals distinctly. Do not infer a renewal from a crossed-out reference price.',
  '- Keep retained global screenshots dated 18 November; remove regional and superseded captures.',
  '',
  '## Material corrections and verification limits',
  '',
  '- BigCloudy: global .com shared cards list Essential $1.79, Business $2.19, Premium $2.49 and Premium Cloud $3.29 per month on 36-month offers. Capacity is 20/50/80/120 GB NVMe; renewals require a quote.',
  '- Bluehost, GoDaddy, Hostinger, Namecheap and UltaHost: refreshed Trustpilot review counts from the profiles accessed in this check.',
  '- GoDaddy: removed the implication that paid SSL is compulsory after year one. The current product page describes an included AutoSSL alternative.',
  '- Hosting.com: the static page response omitted dynamic prices. A browser check of the live official one-year promotional cards confirmed Starter $1.49/$13.99 renewal, Pro $3.49/$19.99 renewal and Max $5.99/$27.99 renewal, with first payments of $17.88/$41.88/$71.88. The matrix has its own billing selector, so these rates are explicitly scoped to the one-year cards. Hosting Panel and cPanel offers remain distinct.',
  '- Hostinger: the global .com comparison lists Premium $1.99/$10.99 renewal, Unlimited $2.79/$16.99 and Cloud Startup $7.99/$25.99, all on 48-month offers. Removed the regional Single tier.',
  '- BigRock: .com product pages redirect to regional storefronts from this location. Browser approval review rejected those redirects under the global-only instruction. Global tier prices, capacities and invoices remain explicitly unverified; no regional figures were carried over.',
  '- Trustpilot: BigRock separate global profile score/count could not be verified; removed the earlier regional profile score.',
  '- Namecheap: standard term prices remain labelled as standard prices, not guaranteed renewal invoices. The current trial and billing selection must be checked in the order.',
  '- UltaHost: the card specifies a 24-month renewal; initial term and full first payment remain unconfirmed. No precise backup retention duration was found in its shared-page description.',
  '- DreamHost: current eligible website-hosting terms specify 30 days, despite older third-party 97-day claims. Email continuation after three months is disclosed.',
  '- HostAdvice main-domain BigRock access returned HTTP 403; the public UK-region article was accessible and used with its region identified. No access barrier was bypassed.',
  '- No first-party speed, uptime, compression or support-response benchmarks were run. The sample compression lab remains explicitly illustrative.',
  '',
  '## Provider-by-provider source record',
  '',
  ...research.providers.flatMap(p => [
    `### ${p.name} — ${p.plan} (${p.market})`, '',
    p.summary, '',
    `Official: [plan page](${p.official})${p.documents.map(([label,url]) => ` · [${label}](${url})`).join('')}`, '',
    `Pricing: ${p.prices.map(([label,value]) => `${label}: ${value}`).join('; ')}.`, '',
    p.priceNote, '',
    `Trustpilot: [profile](${p.trustpilot.url}) — ${p.trustpilot.score ? p.trustpilot.score + "/5" : p.trustpilot.status}; ${p.trustpilot.count ? p.trustpilot.count + " reviews" : "count not verified"}. ${p.trustpilot.positive} ${p.trustpilot.negative}`, '',
    `HostAdvice: [coverage](${p.hostadvice.url}) — ${p.hostadvice.scope}. ${p.hostadvice.finding} ${p.hostadvice.limit}`, '',
    ...(p.hostingseekers ? [`HostingSeekers: [coverage](${p.hostingseekers.url}) — ${p.hostingseekers.scope}. ${p.hostingseekers.finding} ${p.hostingseekers.limit}`] : []), ''
  ]),
  '## Maintenance', '',
  'Edit `data/provider-research.js` and `data/provider-catalogue.js` for dated plan/review facts, `data/provider-services.json` for the service catalogue after a fresh source check, and `data/faq-content.json` for FAQ copy. Every FAQ answer must contain 50–60 words. Run `npm run content:refresh`. The generator updates all editorial pages, comparison tables and audits. Express and the legacy EJS entry points share the generated content. Snapshot dates must never be advanced without another source check.', '',
  '## Company coverage and multi-tier pricing', '',
  'The expanded company pages describe service categories and features with explicit product/tier scope. Verified global families compare three or four website-hosting tiers. BigRock global table is pending a confirmed USD quote. An entry-plan bill remains an optional example rather than the scope of the review.', '',
  'Presentation reference: [HostAdvice plan tables](https://hostadvice.com/hosting-company/namecheap-reviews/) group plans by product family. This informed the layout; current specifications come from official sources.', '',
  ...research.providers.flatMap(p => { const c = catalogue[p.id]; return [
    `### ${p.name} company catalogue`, '',
    `[Company source](${c.source}) · [Plan-family source](${c.planSource})`, '',
    `Compared family: ${c.family}. ${c.term}. Price range: ${c.range}.`, '',
    ...c.plans.map(t => `- ${t.name}: ${t.intro}; ${c.renewalLabel ?? 'renewal'} ${t.renewal}; ${t.websites} websites/domains; ${t.storage}.`), '',
    c.priceNote, '',
    `Service categories: ${c.services.map(s => `[${s.name}](${s.url})`).join(' · ')}.`, ''
  ]; })
].join('\n');
fs.writeFileSync(path.join(__dirname, '..', 'review-content-plan.md'), audit);
require('./service-audit')();
require('./company-audit')();
require('./standout-audit')();
require('./reader-content-audit');
console.log(`Updated homepage, directories, ${research.providers.length} company reviews, ${Object.keys(require('../data/hosting-categories').categories).length} service guides, comparisons and research pages.`);
