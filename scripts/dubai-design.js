const money = require('../public/price-format').format;
const directory = require('../data/directory-products');
const categories = require('../data/hosting-categories').categories;
const catalogue = require('../data/provider-catalogue');
const context = require('../data/dubai-provider-context');
const logo = require('./company-logo')({escape});

function escape(value) {
  return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

const icon = name => {
  const paths = {
    directory: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    costs: '<path d="M5 20V10m7 10V4m7 16v-7M3 20h18"/>',
    evidence: '<path d="M8 3H5v18h14V3h-3M9 3h6v4H9zM8 12h8m-8 4h5"/>',
    location: '<circle cx="12" cy="10" r="3"/><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6h14M5 18h14"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M12 6.5h5M12 17.5h5"/>'
  };
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.evidence}</svg>`;
};

function hero() {
  return `<section class="dx-hero" aria-labelledby="pg-title">
    <div class="dx-hero-copy">
      <p class="dx-location">${icon('location')} For website owners in Dubai</p>
      <p class="eyebrow">FIND THE RIGHT PLAN</p>
      <h1 id="pg-title" tabindex="-1">Web hosting reviews.<br><span>Made simple.</span></h1>
      <p>Compare hosting companies and see what each plan includes. Check the first payment, renewal price, and limits before you choose.</p>
      <div class="hero-actions"><a class="button button-dark" href="#providers">Compare companies</a><a class="button button-outline" href="#dubai-fit">Choose a hosting type</a></div>
    </div>
    <div class="dx-hero-visual">
      <figure class="dx-dubai-view"><img src="/design/dubai-daylight-hero-v2.jpg" width="1448" height="1086" alt="Illustration of Downtown Dubai and the Burj Khalifa in daylight." fetchpriority="high"><figcaption>${icon('location')} Dubai, United Arab Emirates</figcaption></figure>
      <aside class="dx-hosting-card" aria-label="Hosting checklist for Dubai buyers">
        <div class="dx-hosting-card-heading"><span class="dx-hosting-symbol">${icon('server')}</span><div><p>BEFORE YOU BUY</p><strong>Start with three checks.</strong></div></div>
        <dl><div><dt>Your website</dt><dd>Blog · business · online store</dd></div><div><dt>Your budget</dt><dd>First payment + renewal</dd></div><div><dt>Your visitors</dt><dd>Server location + support</dd></div></dl>
        <a href="/hosting-types">See the hosting types</a>
      </aside>
    </div>
    <div class="dx-hero-proof"><div><strong>${directory.order.length}</strong><span>Company reviews</span></div><div><strong>${Object.keys(categories).length}</strong><span>Hosting guides</span></div><div><strong>Source dates.</strong><span>See when each offer was checked.</span></div></div>
  </section>
  <div class="dx-entry-grid"><a href="#dubai-fit"><span class="dx-entry-icon">${icon('server')}</span><span><strong>Choose a hosting type.</strong><small>Start with the website you want to run</small></span><span class="dx-entry-plus" aria-hidden="true">+</span></a><a href="#providers"><span class="dx-entry-icon">${icon('directory')}</span><span><strong>Read company reviews.</strong><small>Compare ${directory.order.length} hosting companies</small></span><span class="dx-entry-plus" aria-hidden="true">+</span></a><a href="#costs"><span class="dx-entry-icon">${icon('costs')}</span><span><strong>Check the full cost.</strong><small>See what you pay now and later</small></span><span class="dx-entry-plus" aria-hidden="true">+</span></a></div>
  <div class="dx-brand-line"><p>Company reviews.<br><span>Plans and prices explained.</span></p><div>${['hostinger','bigcloudy','dreamhost','godaddy','cloudways'].map(id => `<a href="/${id}" aria-label="Read the ${escape(directory.companies[id].name)} review">${logo(id, {size:32, lazy:true})}<span>${escape(directory.companies[id].name)}</span></a>`).join('')}</div></div>`;
}

function navigation() {
  return `<nav class="dx-chapters" aria-label="Page sections"><span class="dx-chapter-caption">ON THIS PAGE</span><a href="#dubai-fit" aria-current="location">Choose a type</a><a href="#providers">Companies</a><a href="#costs">Costs</a><a href="#guides">Guides</a><a href="#method">How reviews work</a></nav>`;
}

function fit() {
  return `<section class="dx-fit dx-section" id="dubai-fit" aria-labelledby="dx-fit-title"><div class="dx-fit-heading"><p class="eyebrow">CHOOSE A HOSTING TYPE</p><h2 id="dx-fit-title">What kind of website<br><span>do you want to run?</span></h2><p>A blog, a business website, and an online store can need different tools. Start with the closest match, then compare the companies that offer it.</p><a class="dx-text-link" href="/hosting-types">See all hosting types</a></div><div class="dx-fit-checks"><article>${icon('globe')}<div><h3><a href="/hosting/shared">Blog or business website</a></h3><p>Start with shared hosting. Compare website limits, storage, email, and backups.</p></div></article><article>${icon('directory')}<div><h3><a href="/hosting/wordpress">WordPress website</a></h3><p>Check which plans help with WordPress updates, backups, and testing changes.</p></div></article><article>${icon('server')}<div><h3><a href="/hosting/ecommerce">Online store</a></h3><p>Check support for your shop software, checkout, and order backups.</p></div></article></div></section>`;
}

function costs() {
  const c = catalogue.hostinger;
  const plan = c.plans[0];
  const checkedLabel = new Date(plan.priceChecked + "T00:00:00Z").toLocaleDateString("en-GB", {day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
  return `<section class="dx-costs dx-section" id="costs" aria-labelledby="dx-cost-title"><div class="dx-cost-copy"><p class="eyebrow">CHECK THE FULL COST</p><h2 id="dx-cost-title">What will you pay<br><span>now and later?</span></h2><p>A monthly price may require several years paid at once. Check the first bill, renewal price, taxes, and any extras before you choose.</p><a class="dx-text-link" href="/compare">Compare plan costs</a><div class="dx-cost-principles"><span>First payment</span><span>Renewal price</span><span>Extras and taxes</span></div></div><article class="dx-bill"><div class="dx-bill-top"><span>${logo('hostinger', {size:32, lazy:true})}<strong>Hostinger · ${escape(plan.name)}</strong></span><small>PRICE EXAMPLE</small></div><dl><div class="dx-bill-rate"><dt>Monthly price shown</dt><dd>${money(plan.intro)}</dd></div><div><dt>Payment period</dt><dd>${escape(plan.billing)}</dd></div><div class="dx-bill-total"><dt>Calculated first payment</dt><dd>${money(plan.firstPayment)}</dd></div><div><dt>Renewal price shown</dt><dd>${money(plan.renewal)}</dd></div></dl><p>Offer checked <time datetime="${escape(plan.priceChecked)}">${checkedLabel}</time>. The first payment is calculated from the recorded rate and term. Check the current order for taxes and extras.</p><a href="/hostinger">Read the Hostinger review</a></article></section>`;
}

function evidence() {
  return `<section class="dx-evidence dx-section" id="method" aria-labelledby="dx-evidence-title"><div class="dx-evidence-intro"><p class="eyebrow">HOW REVIEWS WORK</p><h2 id="dx-evidence-title">Where the details<br><span>come from.</span></h2><p>Plan details come from company websites and terms. Reviews link to their sources and show when the information was checked.</p><a class="dx-text-link" href="/how-we-review">Read the review method</a></div><div class="dx-evidence-grid"><article>${icon('evidence')}<h3>Plan details</h3><p>Prices, limits, and included tools are checked against the company’s plan pages and terms.</p><span>SOURCE LINKS INCLUDED</span></article><article>${icon('directory')}<h3>Customer reviews</h3><p>Customer ratings come from the named review platform. They can cover several products from the same company.</p><span>RATINGS HAVE THEIR OWN DATES</span></article><article>${icon('location')}<h3>Testing limits</h3><p>This site has not measured Dubai speed, uptime, or support response times. Confirm the details for your chosen plan.</p><span>NO INDEPENDENT PERFORMANCE TESTS</span></article></div></section>`;
}

function closing() {
  return `<section class="closing-section dx-closing"><p class="eyebrow">YOUR NEXT STEP</p><h2>Ready to compare?<br><span>Choose two companies.</span></h2><p>See their plans, limits, and full payment terms side by side.<br>Or browse all ${directory.order.length} company reviews first.</p><div class="hero-actions"><a class="button button-dark" href="/compare">Compare two companies</a><a class="button button-outline" href="/reviews">Browse all reviews</a></div></section>`;
}

function buyerNotes(id) {
  const entry = context[id];
  if (!entry) return '';
  if (entry.uaeProvider) {
    const scope = entry.productLocation.status === 'confirmed' ? 'The linked offer publishes a Dubai server option' : 'Confirm the origin-server location for the selected service';
    const billing = entry.aedBilling.status === 'confirmed' ? ' and displays AED pricing.' : '. Confirm the invoice currency, taxes and payment schedule.';
    return `<aside class="dx-buyer-notes" aria-label="Dubai buyer context for ${escape(entry.provider)}"><div>${icon('location')}<strong>UAE company presence · ${escape(entry.companyBase)}</strong></div><p>${scope}${billing} Confirm current availability, the final order and recovery arrangements with the provider. Dubai speed and uptime have not been measured.</p><a href="${escape(entry.offerSource)}" target="_blank" rel="noopener noreferrer">Read the selected service information</a></aside>`;
  }
  return `<aside class="dx-buyer-notes" aria-label="Dubai buyer context for ${escape(entry.provider)}"><div>${icon('location')}<strong>Buying this plan from Dubai?</strong></div><p>UAE availability, UAE servers, and AED billing are not confirmed for this offer. Dubai speed and uptime have not been measured.</p><a href="${escape(entry.offerSource)}" target="_blank" rel="noopener noreferrer">Check the current plan with the provider</a></aside>`;
}

function uaeCollection() {
  const uae = require('../data/uae-hosting');
  return `<section class="dx-section dx-uae-collection" aria-labelledby="dx-uae-title"><div class="dx-uae-heading"><p class="eyebrow">LOOKING FOR A UAE COMPANY?</p><h2 id="dx-uae-title">Compare hosting providers<br><span>in the UAE.</span></h2><p>See ${uae.providers.length} UAE providers for business websites and larger projects. A company’s office and the server hosting your website can be in different places.</p><a class="dx-text-link" href="${uae.comparisonPath}">See all UAE providers <span aria-hidden="true">›</span></a></div><div class="dx-uae-cards">${uae.business.slice(0,4).map(p=>`<a href="/${p.id}" class="dx-uae-card"><span class="dx-uae-card-logo">${logo(p.id,{size:44,lazy:true})}</span><h3>${escape(p.name)}</h3><p class="dx-uae-card-location">${escape(p.base)}</p><p class="dx-uae-card-description">${escape(p.features[0])}</p><span class="dx-text-link">Read the review <span aria-hidden="true">›</span></span></a>`).join('')}</div></section>`;
}

module.exports = {hero, navigation, fit, costs, evidence, closing, buyerNotes, uaeCollection};
