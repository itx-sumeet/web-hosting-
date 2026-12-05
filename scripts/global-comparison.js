const money = require('../public/price-format').format;
const companyLogo = require('../data/company-logos');
// Render comparisons from the same global data used by the company pages.
module.exports = ({research, catalogue, logos, date, planDate, escape, external, companyPriceTable, priceTable}) => {
  const productComparison = require('./product-comparison')({escape,external});
  const models = Object.fromEntries(research.providers.map(p => {
    const c = catalogue[p.id];
    const tier = c.plans[0];
    const firstBill = p.prices.find(([label]) => /upfront|first-term base|first-year base|first-year payment/i.test(label));
    const renewalBill = p.prices.find(([label]) => /renewal (?:base|total|bill)/i.test(label));
    return [p.id, {
      name: p.name + ' ' + p.plan, provider: p.name,
      intro: p.compactIntro, bill: firstBill ? firstBill.join(': ') : 'Confirm full invoice and term',
      renewal: p.compactRenewal, renewalBill: renewalBill ? renewalBill.join(': ') : 'Confirm renewal term and full invoice',
      websites: tier?.websites ?? 'Not verified', storage: tier?.storage ?? 'Not verified',
      email: tier?.email ?? 'Not verified', backups: tier?.backups ?? 'Not verified',
      extras: tier?.extra ?? 'Request global plan specification', note: p.tradeoff,
      source: p.official,checked:c.planChecked,logo:companyLogo(p.id).file,logoShape:companyLogo(p.id).shape
    }];
  }));
  for(const p of require('../data/additional-providers')) {
    models[p.id]={name:p.name+' '+p.plan,provider:p.name,
      intro:(p.price||'Quote required')+' · '+p.term,bill:p.firstPayment,
      renewal:p.renewal,renewalBill:'Confirm the renewal term and full invoice',
      websites:p.websites,storage:p.storage,email:p.email,backups:p.backups,
      extras:p.features.join(' · '),note:p.tradeoff,source:p.source,checked:p.checked,
      logo:companyLogo(p.id).file,logoShape:companyLogo(p.id).shape};
  }
  const initial = ['hostinger', 'bigcloudy'];
  const rows = [['Introductory offer','intro'],['Full first payment','bill'],['Renewal / standard price','renewal'],['Full renewal payment','renewalBill'],['Websites / domains','websites'],['Storage','storage'],['Email','email'],['Backups','backups'],['Other listed features','extras'],['Source checked','checked']];
  const options = selected => Object.entries(models).map(([id,p]) => `<option value="${id}"${id === selected ? ' selected' : ''}>${escape(p.name)}</option>`).join('');
  const markup = `  <div id="compare" data-page="compare" data-title="Compare Hosting Plans and Features" data-description="Compare named hosting offers, with plan features, currencies, billing terms and clearly identified verification limits." hidden>
  <div class="pg-shell pg-inner-header">
    <a class="pg-review-back" href="/reviews">All hosting providers</a>
    <header class="pg-inner-hero pg-glass"><p class="pg-meta">Dated hosting offers · source dates shown with each plan</p><h1 id="pg-compare-title" tabindex="-1">Compare hosting plans and features</h1><p class="pg-hero-copy">Compare two named hosting offers and the work each includes. Check website or server resources, backups, management and the full payment term. Choose offers for the same kind of project before comparing their prices. MilesWeb uses an India rupee offer; dollar and rupee amounts are not directly comparable.</p><p class="pg-meta">We could not confirm current global prices and plan limits for BigRock. Those offers are marked clearly.</p></header>
    <nav class="pg-jump-nav" data-standard-comparison aria-label="On this comparison"><a href="#pg-company-ranges">Company prices</a><a href="#pg-side-by-side-title">Side by side</a><a href="#pg-market-title">Payment details</a><a href="#pg-tradeoffs-title">Before you choose</a><a href="#pg-comparison-evidence">What these figures mean</a></nav>
  </div>
  ${productComparison}
  <section class="pg-shell pg-chunk" data-standard-comparison aria-labelledby="pg-company-ranges"><div class="pg-section-head"><h2 id="pg-company-ranges" data-anchor-page="compare" tabindex="-1">Company plan ranges and features</h2></div><p class="pg-meta">Each price range applies to the named hosting service. Read the company review for a full plan comparison. We mark global offers we could not confirm.</p><div class="pg-card pg-market-summary">${companyPriceTable(research.providers, 'Global company hosting ranges')}</div></section>
  <div class="pg-shell pg-chunk" data-standard-comparison><section class="pg-compare pg-glass" aria-labelledby="pg-side-by-side-title"><div class="pg-section-head"><h2 id="pg-side-by-side-title" data-anchor-page="compare" tabindex="-1">Compare two hosting plans</h2><p class="pg-meta">Product features and billing terms differ</p></div>
    <div class="pg-pickers">${initial.map((id,index) => `<label>${index ? 'Second' : 'First'} offer<select data-picker>${options(id)}</select></label>`).join('')}</div><p class="pg-sr" id="pg-compare-status" role="status"></p>
    <div class="pg-table-frame"><table class="pg-table" aria-label="Global hosting features and billing"><thead><tr><th scope="col">Plan feature</th>${initial.map(id => `<th scope="col"><div class="pg-plan-heading">${logos[id].replace(/ data-brand="[^"]+"/, ' data-table-logo')}<span data-plan-name>${escape(models[id].name)}</span></div></th>`).join('')}</tr></thead><tbody>${rows.map(([label,key]) => `<tr><th scope="row">${label}</th>${initial.map(id => `<td data-key="${key}">${money(models[id][key])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="pg-meta">A low monthly figure may need several years paid at once. The calculated totals leave out taxes and extras. Check what you pay today and what it will cost to keep the plan later.</p>
  </section></div>
  <section class="pg-shell pg-chunk" data-standard-comparison aria-labelledby="pg-market-title"><div class="pg-section-head"><h2 id="pg-market-title" data-anchor-page="compare" tabindex="-1">What will the first payment cover?</h2></div><div class="pg-card pg-market-summary">${priceTable(research.providers, 'Global entry-offer billing examples')}</div></section>
  <section class="pg-shell pg-chunk" data-standard-comparison aria-labelledby="pg-tradeoffs-title"><div class="pg-section-head"><h2 id="pg-tradeoffs-title" data-anchor-page="compare" tabindex="-1">What to check before choosing</h2></div><div class="pg-two-grid">${initial.map(id => `<article class="pg-card pg-card-copy pg-review-block"><h3 data-compare-note-title>${escape(models[id].name)}</h3><p data-compare-note>${escape(models[id].note)}</p><a data-compare-review href="/${id}">Read the ${escape(models[id].provider)} review</a><br>${external(models[id].source, models[id].provider + ' official details').replace('<a ', '<a data-compare-source ')}</article>`).join('')}</div></section>
  <section class="pg-shell pg-chunk" aria-labelledby="pg-comparison-evidence"><article class="pg-card pg-card-copy pg-review-block"><h2 id="pg-comparison-evidence" data-anchor-page="compare" tabindex="-1">What these figures mean</h2><p>These offers were checked on the dates shown. We have not tested their speed, time online or support ourselves. A company score or a test of another plan cannot tell you how your own website will run.</p><a href="/compression">Read our website compression guide</a></article></section>
  </div>\n\n`;
  return {markup, models};
};
