const images = require('../data/bigcloudy-images.json');
const details = require('../data/provider-details.json').providers.bigcloudy;
const editorial = require('../data/provider-editorial').bigcloudy;
const evidence = require('./review-evidence');

// Keep the shared-hosting decision in view; make supporting detail optional.
module.exports = ({p, c, escape, external, date, planDate, header, plans, feedback,
  profile, standouts, products, services, specialists, guides, alternatives,
  screenshot, sourceList, faqPanel}) => {
  const id = 'review-bigcloudy';
  const fold = (label, body, key) => `<details class="pg-review-disclosure" data-review-extra="${key}"${key==='features'?'':' name="bigcloudy-more"'}><summary>${label}</summary><div class="pg-disclosure-body">${body}</div></details>`;
  const feature = title => c.features.find(item=>item.title===title);
  const rows = [
    ['Storage', `${c.plans[0].storage} on ${c.plans[0].name}; ${c.plans.at(-1).storage} on ${c.plans.at(-1).name}.`],
    ['Email', c.plans.map(tier=>`${tier.name}: ${tier.email}`).join('. ')+'.'],
    ['Backups', feature('Backup coverage').text],
    ['Support and migration', feature('Migration and assistance').text+' '+details.operations[0].check],
    ['Website tools', 'LiteSpeed, Cloudflare, SSL and an AI website builder are listed. Confirm the control panel, Terminal and WP-CLI access for your account.']
  ];
  const verdict = `<section class="pg-shell pg-chunk pg-compact-verdict" aria-labelledby="${id}-overview"><div class="pg-section-head"><h2 id="${id}-overview" tabindex="-1">Our verdict</h2></div><p id="${id}-analysis" class="pg-compact-verdict-copy">Essential can suit a small website with one mailbox. Higher shared plans add website and email allowances. For client accounts or a custom app, look at the separate reseller and VPS products.</p><div class="pg-compact-pros-cons" id="${id}-fit"><div><h3>Reasons to consider it</h3><ul>${editorial.strengths.map(text=>`<li>${escape(text)}</li>`).join('')}</ul></div><div><h3>Things to check</h3><ul>${editorial.considerations.map(text=>`<li>${escape(text)}</li>`).join('')}</ul></div></div></section>`;
  const fullNotes = `<dl class="pg-compact-fact-notes">${c.features.map(f=>`<div><dt>${escape(f.title)}</dt><dd><p>${escape(f.text)}</p><p class="pg-meta">${escape(f.scope)} · ${external(f.source||c.planSource,'Feature source')}</p></dd></div>`).join('')}</dl><h3 id="${id}-operations">Support and backup responsibilities</h3>${details.operations.map(item=>`<p><strong>${escape(item.label)}.</strong> ${escape(item.text)} ${escape(item.check)} ${external(item.source,'Read the source')}</p>`).join('')}`;
  const features = `<section class="pg-shell pg-chunk pg-compact-features" aria-labelledby="${id}-plan"><div class="pg-section-head"><h2 id="${id}-plan" tabindex="-1">Features and support</h2></div><p class="pg-meta">Shared-hosting features checked ${planDate}. ${external(c.planSource,'Official plan details')}</p><div class="pg-review-media-row pg-review-media-row-features"><div class="pg-table-frame"><table class="pg-table pg-compact-features-table" aria-label="BigCloudy shared-hosting features and support"><thead><tr><th scope="col">Feature</th><th scope="col">What to expect</th></tr></thead><tbody>${rows.map(([label,text])=>`<tr><th scope="row">${label}</th><td>${escape(text)}</td></tr>`).join('')}</tbody></table></div><div class="pg-review-feature-visual">${screenshot(images.features)}<p class="pg-review-visual-note">These are the tools shown on BigCloudy’s website. Check the allowances and backup coverage for the plan you choose.</p></div></div>${fold('All feature and support notes',fullNotes,'features')}</section>`;
  const sources = `<section aria-labelledby="${id}-evidence"><h2 id="${id}-evidence">Sources and verification</h2><p>Plan details come from the linked provider pages. Prices show a dated offer; confirm the current product, term and final bill before paying.</p><ul class="pg-note-list">${sourceList([['Official company product catalogue',c.source],['Official plan-family comparison',c.planSource],[details.about.sourceLabel,details.about.source],...details.products.map(product=>[product.name+' product information',product.source]),...p.documents])}</ul><p>We have not run our own speed, uptime or support tests. Outside ratings and tests describe the company or product named by their source.</p><p><a href="/how-we-review">How we research hosting</a> · <a href="/compression">Our website compression guide</a></p></section>`;
  const more = `<section class="pg-shell pg-chunk pg-compact-extras" aria-labelledby="${id}-more"><div class="pg-section-head"><h2 id="${id}-more">More details</h2></div>${fold('About BigCloudy and its other strengths',profile+standouts+guides,'about')}${fold('Specialist hosting products · 6 options',specialists,'specialists')}${fold('More services and prices',products,'products')}${fold(`Full service catalogue · ${c.services.length} listings`,services,'services')}${fold('Sources and research method',sources,'sources')}</section>`;
  const comparisons = `<section class="pg-shell pg-chunk pg-compact-alternatives" aria-labelledby="${id}-alternatives"><h2 id="${id}-alternatives">Compare other providers</h2><nav aria-label="Alternatives to BigCloudy">${alternatives.map(other=>`<a href="/${other.id}">${escape(other.name)} review</a>`).join('')}<a href="/compare?first=bigcloudy">Compare plans side by side</a></nav></section>`;
  return `  <article class="pg-review-story pg-compact-review" id="${id}" data-page="${id}" data-title="BigCloudy Hosting Review: Plans and Features" data-description="${escape(c.summary)}" aria-labelledby="review-title-bigcloudy" hidden>
    <div class="pg-shell pg-inner-header"><a class="pg-review-back" href="#reviews">All hosting providers</a>${header}</div>
    <nav class="pg-shell pg-jump-nav" aria-label="On this review"><a href="#${id}-overview">Verdict</a><a href="#${id}-prices">Plans and pricing</a><a href="#${id}-plan">Features and support</a><a href="#${id}-research">Customer feedback</a><a href="#${id}-faq">FAQ</a><a href="#${id}-more">More details</a></nav>
    ${verdict.replace(/class="pg-compact-verdict-copy">[\s\S]*?<\/p>/, 'class="pg-compact-verdict-copy">'+escape(evidence.assessments[p.id].verdict)+'</p>').replace('</section>',evidence.evidenceNote(p.id)+'</section>')}
    ${evidence.plans(p.id,plans)}
    ${features}
    ${feedback.replace('</section>','<p class="pg-meta pg-feedback-limit">These are outside review sources. We have not run our own speed, uptime or support tests.</p></section>')}
    <section class="pg-questions-section" aria-labelledby="${id}-faq"><div class="pg-shell pg-chunk pg-faq">${faqPanel({id:id+'-faq',title:'BigCloudy FAQs',intro:'The key questions about plans, backups and costs.',questions:p.questions})}</div></section>
    ${more}
    <section class="pg-shell pg-chunk pg-compact-alternatives" aria-labelledby="${id}-alternatives"><h2 id="${id}-alternatives">Alternatives and when to consider them</h2>${evidence.alternatives(p.id)}<nav aria-label="Compare BigCloudy plans"><a href="/compare?first=bigcloudy">Compare plans side by side</a></nav></section>
  </article>\n\n`;
};
