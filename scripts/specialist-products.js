const money = require('../public/price-format').format;
const research = require('../data/bigcloudy-specialist-products.json');

module.exports = ({escape, external, date}) => {
  const term = plan => `${plan.billingMonths} months prepaid`;
  const highlights = (provider, {compact = false} = {}) => {
    if (provider.id !== 'bigcloudy') return '';
    if (compact) return `<section class="pg-specialist-section pg-specialist-compact" aria-labelledby="review-bigcloudy-specialists"><h2 id="review-bigcloudy-specialists">Specialist hosting products</h2><p class="pg-meta">These are separate offers with their own resources and terms. Product pages checked ${date(research.checked)}.</p><div class="pg-specialist-compact-list">${research.products.map(p=>`<article class="pg-specialist-compact-item" data-specialist-product="${escape(p.key)}"><h3>${escape(p.label)}</h3><p>${escape(p.summary)}</p>${p.guide?`<a href="${p.guide}">Read the guide</a>`:external(p.url,'Read the product page')}<details class="pg-specialist-more"><summary>Price and requirements</summary><div><p class="pg-specialist-price"><span>Advertised from</span><strong>${money(p.plans[0].advertised)}</strong><small>${escape(term(p.plans[0]))}</small></p><ul>${p.features.map(text=>`<li>${escape(text)}</li>`).join('')}</ul><p>${escape(p.check)}</p>${external(p.url,'Official product details')}</div></details></article>`).join('')}</div></section>`;
    return `<section class="pg-shell pg-chunk pg-specialist-section" aria-labelledby="review-bigcloudy-specialists">
      <div class="pg-section-head"><div><p class="pg-eyebrow">Explore beyond shared hosting</p><h2 id="review-bigcloudy-specialists" tabindex="-1">Specialist products from BigCloudy</h2></div><span class="pg-scope">6 products explored</span></div>
      <p class="pg-specialist-intro">Choose around the application you want to run. These are separate product offers with their own resources, payment terms and service conditions.</p>
      <div class="pg-specialist-grid">${research.products.map(p => {
        const first = p.plans[0];
        return `<article class="pg-specialist-card" data-specialist-product="${escape(p.key)}"><p class="pg-specialist-audience">${escape(p.audience)}</p><h3>${escape(p.label)}</h3><p>${escape(p.summary)}</p><div class="pg-specialist-price"><span>Advertised from</span><strong>${money(first.advertised)}</strong><small>${escape(term(first))}</small></div><ul>${p.features.map(item => `<li>${escape(item)}</li>`).join('')}</ul><p class="pg-specialist-check"><strong>Before you choose</strong>${escape(p.check)}</p><div class="pg-specialist-actions">${p.guide ? `<a href="${p.guide}">Read the ${escape(p.label)} guide</a>` : ''}${external(p.url,p.guide?'Official product details':'View offshore VPS product details')}</div></article>`;
      }).join('')}</div>
      <p class="pg-meta">Product pages checked ${date(research.checked)}. Advertised equivalents require the full selected term. Confirm the exact location, full invoice, renewals and extras. Shared hosting prices elsewhere on this page cover different plans.</p>
    </section>`;
  };
  const offer = category => {
    const p = research.products.find(item => item.key === category.specialistKey);
    if (!p) return '';
    const isStore = p.key === 'magento-hosting';
    const id = 'category-'+category.slug+'-offer';
    return `<section class="pg-shell pg-chunk pg-specialist-offer" aria-labelledby="${id}">
      <div class="pg-section-head"><div><p class="pg-eyebrow">A sourced product example</p><h2 id="${id}" tabindex="-1">BigCloudy’s published ${escape(category.short)} plans</h2></div></div>
      <p>These named offers come from BigCloudy’s ${escape(p.label)} page. This is a dated product comparison, not a performance test or a market-wide ranking.</p>
      <div class="pg-table-frame" role="region" tabindex="0" aria-label="Scroll to compare all BigCloudy ${escape(p.label)} plan details"><table class="pg-table pg-specialist-plan-table" aria-label="BigCloudy ${escape(p.label)} advertised plans"><thead><tr><th scope="col">Plan</th><th scope="col">Monthly equivalent</th><th scope="col">Payment term</th><th scope="col">${isStore?'Websites and email':'CPU and memory'}</th><th scope="col">Storage</th></tr></thead><tbody>${p.plans.map(plan => `<tr><th scope="row">${escape(plan.name)}</th><td>${money(plan.advertised)}</td><td>${escape(term(plan))}</td><td>${isStore?escape(plan.websites+'; '+plan.email):escape(plan.cpu+'; '+plan.ram)}</td><td>${escape(plan.storage)}</td></tr>`).join('')}</tbody></table></div>
      <p class="pg-meta">Checked ${date(p.checked)} using the US-dollar display on the product page. The complete selected term is payable; confirm the actual first invoice, server location, renewal, taxes and licence charges. Crossed-out comparison amounts are not verified renewal rates.</p>
      <div class="pg-specialist-facts"><article><h3>What the product page lists</h3><ul>${p.features.map(feature=>`<li>${escape(feature)}</li>`).join('')}</ul></article><article><h3>Product and policy checks</h3><p>${escape(p.scope)}</p><p>${escape(p.check)}</p></article></div>
      <p>${external(p.url,'Read the official '+p.label+' product page')}</p>
    </section>`;
  };
  const ipGuide = category => {
    const guide = category.ipGuide;
    if (!guide) return '';
    const id = 'category-'+category.slug+'-ip-quality';
    return `<section class="pg-shell pg-chunk pg-service-ip-guide" aria-labelledby="${id}">
      <div class="pg-section-head"><div><p class="pg-eyebrow">IP allocation and reputation</p><h2 id="${id}" tabindex="-1">${escape(guide.title)}</h2></div></div>
      <p class="pg-specialist-intro">${escape(guide.intro)}</p>
      <div class="pg-specialist-facts"><article><h3>What the terms mean</h3>${guide.definitions.map(([title,text])=>`<p><strong>${escape(title)}.</strong> ${escape(text)}</p>`).join('')}</article><article><h3>Questions for the provider</h3><ul>${guide.checks.map(check=>`<li>${escape(check)}</li>`).join('')}</ul></article></div>
      <p>${escape(guide.note)}</p>
    </section>`;
  };
  return {highlights,offer,ipGuide};
};
