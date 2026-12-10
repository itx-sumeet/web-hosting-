module.exports = ({research, catalogue, editorial, logos, date, planDate, escape, external, hostingDirectory}) => {
  const premium = require('./premium-design')({research,catalogue,escape,external,date,planDate});
  const readerIntent = require('../data/reader-intent');
  const standouts = require('../data/provider-standouts.json');
  const totalPlans = Object.values(catalogue).reduce((sum, company) => sum + company.plans.length, 0);
  const displayRange = range => escape(range).replace(/\/month$/, '<small>per month</small>');
  const score = p => p.trustpilot.score
    ? `<a class="pg-platform-rating" href="${escape(p.trustpilot.url)}" target="_blank" rel="noopener noreferrer"><span>Trustpilot</span> <strong>${escape(p.trustpilot.score)}<small>/5</small></strong> <span>${escape(p.trustpilot.count)} reviews</span></a>`
    : `<div class="pg-platform-rating pg-rating-unavailable"><span>Trustpilot</span> <strong>${p.trustpilot.count ? 'Rating unavailable' : 'Not verified'}</strong>${p.trustpilot.count ? `<span>${escape(p.trustpilot.count)} reviews on the profile</span>` : '<span>Global profile not verified</span>'}</div>`;
  const hero = () => premium.hero();

  const directory = () => research.providers.map(p => {const c=catalogue[p.id], e=editorial[p.id];return `<article class="pg-card pg-provider" data-services="${escape([...new Set(c.services.flatMap(s=>s.categories))].join(' '))}" data-provider="${escape(p.name+' '+c.services.map(s=>s.name+' '+s.categories.join(' ')).join(' '))}"><div class="pg-provider-identity"><div class="pg-provider-top">${logos[p.id]}<div><h3>${escape(p.name)}</h3><span class="pg-provider-status${c.plans.length ? '' : ' pg-status-pending'}">${c.plans.length ? c.plans.length+' plans compared' : 'Global quote pending'}</span></div></div>${score(p)}</div><div class="pg-provider-editorial"><p class="pg-provider-focus">${escape(e.focus)}</p><ul class="pg-features" aria-label="${escape(p.name)} company features and services"><li class="pg-provider-standout"><strong>Worth a look:</strong> ${escape(standouts.providers[p.id].teaser)}</li>${c.highlights.slice(-2).map(text=>`<li>${escape(text)}</li>`).join('')}</ul></div><div class="pg-provider-actions"><span class="pg-price-label">Hosting plan range</span><strong class="pg-provider-price">${displayRange(c.range)}</strong><p class="pg-meta">${escape(c.term)}</p><a class="pg-primary" href="/${p.id}" aria-label="Read ${escape(p.name)} review">Read review</a><a class="pg-text-link" href="/compare?first=${p.id}">Compare this provider</a></div></article>`;}).join('\n');

  const directorySection = options => premium.directorySection(options);

  const reviewHeader = (p, options) => premium.reviewHeader(p, options);

  const assessment = p => {
    const e=editorial[p.id];
    const take = `<div class="pg-editorial-take"><div><p class="pg-eyebrow">Our review</p><h2 id="review-${p.id}-overview">Our take on ${escape(p.name)}</h2></div><div><p>${escape(e.take)}</p><a href="#review-${p.id}-evidence">See the sources</a></div></div>`;
    const pros = `<div class="pg-pros-cons${p.id==='bigcloudy'?' pg-pros-first':''}"><article class="pg-card pg-card-copy"><h3>Reasons to consider it</h3><ul class="pg-strength-list">${e.strengths.map(text=>`<li>${escape(text)}</li>`).join('')}</ul></article><article class="pg-card pg-card-copy"><h3>Things to check</h3><ul class="pg-consideration-list">${e.considerations.map(text=>`<li>${escape(text)}</li>`).join('')}</ul></article></div>`;
    return `<section class="pg-shell pg-chunk" aria-labelledby="review-${p.id}-overview">${p.id==='bigcloudy'?pros+take:take+pros}</section>`;
  };

  const analysis = p => `<section class="pg-shell pg-chunk" aria-labelledby="review-${p.id}-analysis"><article class="pg-plan-analysis"><p class="pg-eyebrow">Choosing a plan</p><h2 id="review-${p.id}-analysis">Which ${escape(p.name)} plan fits your website?</h2><div class="pg-analysis-columns">${editorial[p.id].analysis.map(text=>`<p>${escape(text)}</p>`).join('')}</div><p class="pg-meta">Based on the plan pages and terms linked in this review.</p></article></section>`;

  const shell = html => {
    const start=html.search(/^ *<div id="home"/m);
    const end=html.indexOf('  <!-- Begin editorial pages -->');
    if(start<0||end<start)throw new Error('Missing site masthead boundary');
    const header=premium.header();
    html=html.slice(0,start)+header+html.slice(end);
    html=html.replace(/<section id="hosting-glass-page"[^>]*>/, tag=>tag.replace(/ class="[^"]*"/g,'').replace(/data-theme="[^"]*"/,'data-theme="light"').replace('id="hosting-glass-page"','id="hosting-glass-page" class="pg-authority pg-premium dx-site"'));
    html=html.replace(/<footer class="(?:site-footer|[^"\n]*pg-footer[^"\n]*)"[^>]*>[\s\S]*?<\/footer>/, premium.footer());
    return html.replaceAll('Web Hosting Compressions','Top Web Hosting Reviews 101');
  };
  return {hero,directory,directorySection,reviewHeader,assessment,analysis,shell,premium};
};
