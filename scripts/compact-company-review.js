// Shared reading order and compact sections established by the BigCloudy review.
// Content, plan counts, screenshots and evidence remain specific to each company.
const evidence = require('./review-evidence');
module.exports = ({p,description,header,verdict,strengths,considerations,plans,
  featureRows,featureVisual,featureNotes,feedback='',faq='',more,alternatives,escape,verdictAlias='',featureIntro=''}) => {
  const id='review-'+p.id;
  const fold=(label,body,key)=>`<details class="pg-review-disclosure" data-review-extra="${key}"${key==='features'?'':` name="${p.id}-more"`}><summary>${label}</summary><div class="pg-disclosure-body">${body}</div></details>`;
  return `  <article class="pg-review-story pg-compact-review" id="${id}" data-page="${id}" data-title="${escape(p.name)} Hosting Review: Plans and Features" data-description="${escape(description)}" aria-labelledby="review-title-${p.id}" hidden>
    <div class="pg-shell pg-inner-header"><a class="pg-review-back" href="/reviews">All hosting providers</a>${header}</div>
    <nav class="pg-shell pg-jump-nav" aria-label="On this review"><a href="#${id}-overview">Verdict</a><a href="#${id}-prices">Plans and pricing</a><a href="#${id}-plan">Features and support</a>${feedback?`<a href="#${id}-research">Customer feedback</a>`:''}${faq?`<a href="#${id}-faq">FAQ</a>`:''}<a href="#${id}-more">More details</a></nav>
    <section class="pg-shell pg-chunk pg-compact-verdict" aria-labelledby="${id}-overview"><div class="pg-section-head"><h2 id="${id}-overview" tabindex="-1">Verdict</h2></div><p${verdictAlias?` id="${escape(verdictAlias)}"`:''} class="pg-compact-verdict-copy">${escape(evidence.assessments[p.id].verdict)}</p><div class="pg-compact-pros-cons" id="${id}-fit"><div><h3>Reasons to consider it</h3><ul>${strengths.map(text=>`<li>${escape(text)}</li>`).join('')}</ul></div><div><h3>Things to check</h3><ul>${considerations.map(text=>`<li>${escape(text)}</li>`).join('')}</ul></div></div>${evidence.evidenceNote(p.id)}</section>
    ${evidence.plans(p.id,plans)}
    <section class="pg-shell pg-chunk pg-company-features pg-compact-features" aria-labelledby="${id}-plan"><div class="pg-section-head"><h2 id="${id}-plan" tabindex="-1">Features and support</h2></div>${featureIntro}<div class="pg-review-media-row pg-review-media-row-features"><div class="pg-table-frame"><table class="pg-table pg-compact-features-table" aria-label="${escape(p.name)} hosting features and support"><thead><tr><th scope="col">Feature</th><th scope="col">What to expect</th></tr></thead><tbody>${featureRows.map(([label,text])=>`<tr><th scope="row">${escape(label)}</th><td>${escape(text)}</td></tr>`).join('')}</tbody></table></div><div class="pg-review-feature-visual">${featureVisual}</div></div>${fold('All feature and support notes',featureNotes,'features')}</section>
    ${feedback?feedback.replace('</section>','<p class="pg-meta pg-feedback-limit">These are outside review sources. We have not run our own speed, uptime or support tests.</p></section>'):''}
    ${faq}
    <section class="pg-shell pg-chunk pg-compact-extras" aria-labelledby="${id}-more"><div class="pg-section-head"><h2 id="${id}-more">More details</h2></div>${more.filter(item=>item.body).map(item=>fold(item.label,item.body,item.key)).join('')}</section>
    <section class="pg-shell pg-chunk pg-compact-alternatives" aria-labelledby="${id}-alternatives"><h2 id="${id}-alternatives">Alternatives and when to consider them</h2>${evidence.alternatives(p.id)}<nav aria-label="Compare ${escape(p.name)} plans"><a href="/compare?first=${p.id}">Compare plans side by side</a></nav></section>
  </article>\n\n`;
};
