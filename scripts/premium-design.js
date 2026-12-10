const money = require('../public/price-format').format;
// Approved visual design, rendered with the site's checked research at build time.
const fs = require('node:fs');
const path = require('node:path');
const preview = fs.readFileSync(path.join(__dirname, '../public/premium-preview/index.html'), 'utf8');
const readerIntent = require('../data/reader-intent');
const standouts = require('../data/provider-standouts.json');
const seoPages = require('../data/seo-pages');
const {categories} = require('../data/hosting-categories');
const directoryProducts = require('../data/directory-products');
const providerImages = require('./provider-images');
const companyLogo = require('../data/company-logos');
const dubai = require('./dubai-design');

module.exports = ({research, catalogue, escape, external, date, planDate}) => {
  const screenshot = require('./provider-screenshot')({escape, external});
  const logo = require('./company-logo')({escape});
  const clean = html => html
    .replaceAll('src="assets/', 'src="/design/')
    .replaceAll('../images/', '/images/')
    .replaceAll('src="../logo/', 'src="/logo/')
    .replace(/href="company\.html\?(?:v=2&amp;)?provider=([a-z]+)"/g, 'href="/$1"')
    .replace(/href="index\.html(?:\?v=2)?(?:#[^"]+)?"/g, 'href="/"')
    .replaceAll('target="_blank" rel="noopener noreferrer" href="https://www.topwebhostingreviews101.com/', 'href="/');
  const block = name => clean(preview.match(new RegExp('<section class="' + name + '"[\\s\\S]*?</section>'))[0]);
  const image = p => p.id==='hostinger'?'<img src="/design/hostinger-logo.png" alt="" width="105" height="105">':logo(p.id,{size:105});
  const searchIndex = Object.entries(seoPages).map(([path, page]) => {
    const company = research.providers.find(p => path === '/'+p.id) || (directoryProducts.companies[path.slice(1)]?{id:path.slice(1),name:directoryProducts.companies[path.slice(1)].name}:null);
    const category = Object.values(categories).find(c => c.path === path);
    return {
      path,
      title: company ? company.name+' review' : category?.label || page.label,
      type: company ? 'Company review' : category ? 'Service guide' : 'Website page',
      keywords: [page.title, page.description, ...(category?.aliases || []), ...(company ? catalogue[company.id]?.highlights || directoryProducts.companies[company.id].products.all.features : []), ...(company ? require('../data/uae-hosting').byId[company.id]?.aliases || [] : []), ...(company?.id==='bigcloudy'?require('../data/bigcloudy-specialist-products.json').products.map(p=>p.label):[])].join(' ')
    };
  });
  const header = () => `<div id="home"><header class="site-header" data-scrolled="false" data-scroll-dir="up">
    <a class="wordmark" href="/" aria-label="Top Web Hosting Reviews 101 home"><span class="wordmark-symbol">101<span></span></span><span>top web hosting<br><strong>reviews.</strong></span></a>
    <button class="header-search-toggle" type="button" aria-label="Search" aria-controls="site-header-search" aria-expanded="false"><svg class="search-toggle-open" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><svg class="search-toggle-close" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
    <button class="menu-toggle" type="button" aria-controls="main-nav" aria-expanded="false"><span>Menu</span><span class="menu-toggle-icon" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span></button>
    <nav class="header-nav" id="main-nav" aria-label="Main navigation"><a href="/hosting-types" data-nav="hosting-types">Hosting types</a><a href="/reviews" data-nav="reviews">Reviews</a><a href="/compare" data-nav="compare">Compare</a><a href="/top-10-hosting" data-nav="top-10-hosting">Top 10 Hosting</a><a href="/how-we-review" data-nav="how-we-review">How reviews work</a></nav>
    <form class="header-search" id="site-header-search" role="search" aria-label="Search the website" action="/reviews" method="get">
      <div class="header-search-field"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><label class="sr-only" for="site-search-input">Search companies and guides</label><input id="site-search-input" name="q" type="search" role="combobox" placeholder="Search companies &amp; guides" autocomplete="off" autocapitalize="none" spellcheck="false" aria-autocomplete="list" aria-haspopup="listbox" aria-controls="site-search-results" aria-expanded="false"><button class="header-search-clear" type="button" aria-label="Clear search" hidden><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button></div>
      <div class="header-search-panel" hidden><p class="header-search-caption">Popular pages</p><ul id="site-search-results" role="listbox" aria-label="Search suggestions"></ul><p class="header-search-empty" hidden>No matching pages. Try a company name or a service such as WordPress.</p></div><p class="sr-only" id="site-search-status" role="status" aria-live="polite"></p>
    </form>
    <script type="application/json" id="site-search-index">${JSON.stringify(searchIndex).replaceAll('<','\\u003c')}</script>
  </header></div>\n\n`;
  const footer = () => clean(preview.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)[0])
    .replaceAll('href="#providers"','href="/reviews"').replaceAll('href="#guides"','href="/hosting-types"').replaceAll('href="#method"','href="/how-we-review"')
    .replace('Design preview · Published-source research','Hosting reviews and guides')
    .replace('</div>\n  </footer>', '</div>\n    <button class="pg-scroll-top" id="pg-scroll-top" type="button" data-scrolled="false" aria-label="Back to top (0% scrolled)"><span class="pg-scroll-percent" aria-hidden="true"><strong class="pg-scroll-number" data-scroll-number>0</strong><small class="pg-scroll-unit">%</small></span><span class="pg-scroll-arrow" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg></span></button>\n  </footer>');
  const hero = dubai.hero;
  const researchPanel = dubai.evidence;
  const learning = () => block('section guides-section')
    .replace('The field guide', 'HOSTING GUIDES')
    .replace('Understand your options<br>before you <em>choose.</em>', 'Need help choosing<br><em>a hosting type?</em>')
    .replace('New to a service or unsure what a feature means? Start with a guide, then explore the providers that offer it.', 'Read a guide to learn what each service does and which plan details to compare.');
  const closing = dubai.closing;
  const productPanel = (type, product, showFeatures) => {
    const label = directoryProducts.labels[type];
    const priceLabel = product.label+(product.plan?' · '+product.plan:'');
    const features = showFeatures ? '<details class="feature-disclosure"><summary>'+escape(type==='all'?'Features at a glance':label+' features')+'</summary><ul>'+product.features.map(feature=>'<li>'+escape(feature)+'</li>').join('')+'</ul></details>' : '';
    return '<div class="provider-product-panel'+(product.status==='global-unconfirmed'?' provider-product-unverified':'')+'" data-product-view="'+type+'"'+(type==='all'?'':' hidden')+'><p class="provider-description">'+escape(product.description)+'</p><dl class="provider-facts"><div><dt>'+escape(priceLabel)+'</dt><dd>'+money(product.price||'Quote required')+'</dd><small>'+money(product.term)+'</small></div></dl>'+features+(product.note?'<p class="provider-product-note">'+escape(product.note)+'</p>':'')+'<p class="provider-product-source">'+external(product.source,type==='all'?'Official hosting details':label+' product details')+' · Checked <time datetime="'+escape(product.checked)+'">'+escape(new Date(product.checked+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}))+'</time></p></div>';
  };
  const directorySection = ({showFeatures=true}={}) => {
    const order=directoryProducts.order;
    return '<section class="section providers-section" id="providers"><div class="section-heading"><div><p class="eyebrow">COMPANY REVIEWS</p><h2 id="reviews" tabindex="-1">Compare hosting<br><em>companies.</em></h2></div><p>Choose a hosting type or search for a company. Read its review for plan details, prices, and things to check.</p></div><div class="directory-toolbar"><div class="filter-tabs" role="group" aria-label="Filter providers">'+Object.entries(directoryProducts.labels).map(([key,label])=>'<button'+(key==='all'?' class="selected"':'')+' type="button" data-filter="'+key+'" aria-pressed="'+(key==='all')+'">'+escape(label)+'</button>').join('')+'</div><label class="directory-search"><span class="sr-only">Search companies</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><input id="provider-search" type="search" placeholder="Find a company" autocomplete="off"></label></div><p class="directory-status" id="directory-status" role="status">' + order.length + ' companies to explore</p><div class="provider-grid" id="provider-grid">'+order.map(id=>{
      const p=research.providers.find(p=>p.id===id), c=catalogue[id], company=directoryProducts.companies[id], products=company.products;
      const searchTerms=c?company.name+' '+c.highlights.join(' ')+' '+c.services.map(s=>s.name).join(' '):company.name+' '+Object.values(products).map(product=>[product.label,product.plan,product.description,...product.features].join(' ')).join(' ');
      return '<article class="provider-card" data-provider-id="'+id+'" data-company-name="'+escape(company.name)+'" data-categories="'+Object.keys(products).filter(key=>key!=='all').join(' ')+'" data-search="'+escape(searchTerms)+'"><div class="provider-card-header"><div class="provider-identity">'+logo(id)+'<h3>'+escape(company.name)+'</h3></div><label class="compare-toggle"><input type="checkbox" data-compare="'+id+'" aria-label="Add '+escape(company.name)+' to comparison">Compare</label></div>'+Object.entries(products).map(([type,product])=>productPanel(type,product,showFeatures)).join('')+'<div class="card-footer"><a href="/'+id+'">Read the review</a><span class="card-feedback">'+(p?.trustpilot.score?'<strong>'+escape(p.trustpilot.score)+'/5</strong> '+external(p.trustpilot.url,'Trustpilot'):p?'Rating unavailable':'Rating not assigned')+'</span></div></article>';
    }).join('')+'</div><p class="directory-empty" id="providers-empty" hidden>No matching companies. Try another company name or hosting type.</p><button class="show-more" type="button" id="providers-more" hidden>Show all ' + order.length + ' companies</button><p class="directory-note">Prices apply to the named plan and payment period. Each card shows its source and check date. Ask for a quote when a price is not confirmed. Customer ratings cover the company, not just one plan.</p><div class="compare-tray" id="compare-tray" hidden><div><strong id="compare-selection">Choose two companies</strong><span id="compare-context">Compare plan details and the full bill.</span></div><button class="button button-dark" id="compare-open" type="button" disabled>Compare selected</button><button class="tray-clear" id="compare-clear" type="button">Clear</button></div></section>';
  };
  const reviewHeader = (p, options={}) => {
    const c=options.catalogueEntry||catalogue[p.id], first=c.plans[0];
    const question = `<p class="pg-reader-question">${escape(readerIntent['/'+p.id].question)}</p>`;
    const overview = require('../data/plain-language-copy').providers[p.id] || c.overview;
    const intro = `${question}<p class="pg-review-verdict">${escape(overview)}</p>`;
    const facts = options.facts || (p.id==='bigcloudy'
      ? `<div><dt>Best for</dt><dd>One small website</dd><small>Essential · 1 site and 1 mailbox</small></div><div><dt>Price and term</dt><dd>${money(first.intro)}</dd><small>${escape(first.billing)} · renewal quote required</small></div><div><dt>Trustpilot</dt><dd>${escape(p.trustpilot.score)} / 5</dd><small>${escape(p.trustpilot.count)} reviews · ${date} · company-wide</small></div>`
      : `<div><dt>Entry offer</dt><dd>${money(first?.intro||'Global quote required')}</dd><small>${escape(first?.billing||'Confirm the selected service')}</small></div><div><dt>Plan family</dt><dd>${c.plans.length} plans compared</dd><small>${escape(c.family)}</small></div><div><dt>Customer feedback</dt><dd>${p.trustpilot.score?escape(p.trustpilot.score)+' / 5 on Trustpilot':'Rating unavailable'}</dd><small>${date} · Company-wide feedback</small></div>`);
    const caution = '';
    const captures = providerImages(p.id);
    const brandArt = captures?.hero
      ? screenshot(captures.hero, {hero:true})
      : `<figure class="company-brand-art"><img class="company-art-backdrop" src="/design/infrastructure.jpg" alt="" width="1500" height="1000"><div class="brand-disc${companyLogo(p.id).shape==='wide'?' brand-disc-wide':''}">${image(p)}</div><figcaption class="brand-art-label"><div><strong>${escape(p.name)}</strong><br><span>Plans, features and pricing</span></div><span>Editorial image</span></figcaption></figure>`;
    return `<header class="company-hero pg-premium-company-hero"><div class="company-hero-grid"><div class="company-heading"><p class="eyebrow">Hosting review</p><h1 id="review-title-${p.id}" tabindex="-1">${escape(p.name)}<br><em>${/hosting$/i.test(p.name)?'review.':'hosting review.'}</em></h1>${intro}<div class="hero-actions"><a class="button button-dark" href="#review-${p.id}-prices">${options.planAction?'Read the plan details':'See plans and prices'} <span class="button-dot" aria-hidden="true"></span></a>${external(c.source,'Visit official website').replace('<a ','<a class="quiet-link" ')}</div><p class="author-note">Research by <a href="/about">top web hosting reviews.</a> · Plan details checked ${options.planDate||planDate}</p></div>${brandArt}</div><dl class="company-key-facts">${facts}</dl>${caution}</header>`;
  };
  const planCards = (p, options={}) => {
    const c=options.catalogueEntry||catalogue[p.id];
    return `<div class="plan-grid pg-premium-plans${c.plans.length===4?' pg-premium-plans-four':''}">${c.plans.map((t,i)=>`<article class="plan-card${i===1?' featured':''}"><h3>${escape(t.name)}</h3><p class="plan-term">${escape(t.billing)}</p><p class="plan-price">${money(t.intro)}</p><p class="renewal">${escape(c.renewalLabel||'Renewal')}: ${money(t.renewal)}</p><div class="plan-first-payment">First payment before extras<strong>${money(t.firstPayment)}</strong></div><ul><li>${escape(t.websites)} ${/domain|site/i.test(t.websites)?'':'websites'}</li><li>Storage: ${escape(t.storage)}</li><li>Backups: ${escape(t.backups)}</li><li>Email: ${escape(t.email)}</li><li>${escape(t.extra)}</li></ul>${external(c.planSource,'View this plan').replace('<a ',`<a class="button ${i===1?'button-light':'button-outline'}" `)}</article>`).join('')}</div>`;
  };
  const dubaiReviewHeader = (p, options) => reviewHeader(p, options) + dubai.buyerNotes(p.id);
  const dubaiFooter = () => footer().replace('Hosting reviews, plan comparisons and service buying guides.', 'Compare hosting plans, prices, and features. Find a service that fits your website.').replace('Hosting reviews and guides', 'Hosting reviews with source links');
  return {header,footer:dubaiFooter,hero,directorySection,reviewHeader:dubaiReviewHeader,planCards,research:researchPanel,learning,closing};
};
