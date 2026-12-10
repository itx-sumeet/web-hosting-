const uae = require('../data/uae-hosting');
const assessments = {...require('../data/review-assessments.json')};
const legacyPolicies = require('../data/review-purchase-policies.json');
const policies = {...legacyPolicies, providers: {...legacyPolicies.providers}};
for (const p of uae.newProviders) {
  const peers = (p.group === 'enterprise' ? uae.enterprise : uae.business).filter(other => other.id !== p.id);
  if (peers.length < 2) peers.push(uae.business[1]);
  assessments[p.id] = {verdict:p.fit, costNote:p.tradeoff, alternatives:peers.slice(0,2).map(other => [other.id,
    other.group === p.group ? 'Compare '+other.name+' for a similar '+(p.group === 'enterprise' ? 'managed infrastructure project' : 'business website')+'. Match the service scope, selected server location and complete invoice before choosing.' : 'For a smaller website, compare '+other.name+' and its web-hosting range. A shared account and an enterprise managed service have different resources, support responsibilities and costs.'])};
  policies.providers[p.id] = {checked:p.checked,url:p.policySource || p.companySource,status:'eligibility-unconfirmed',summary:'Refund eligibility and cancellation charges for this selected offer were not confirmed. Request the applicable service agreement, cancellation notice, eligible fees and treatment of domains, setup, licences and prepaid terms before ordering.'};
}
const original = require('../data/provider-research').providers;
const added = require('../data/additional-providers');
const catalogue = require('../data/provider-catalogue');
const providers = new Map([...original,...added].map(provider=>[provider.id,provider]));
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link = (url,label) => `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;

function purchase(id) {
  const policy=policies.providers[id], assessment=assessments[id];
  if(!policy||!assessment)throw new Error('Missing editorial evidence for '+id);
  const checked = policy.checked || policies.checked;
  const label = policy.checked ? 'Request the applicable purchase terms' : 'Read the purchase-policy source';
  const scope = policy.checked ? 'Eligibility review' : 'Policy source checked';
  const date = new Date(checked+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  return `<div class="pg-purchase-policy" data-policy-status="${policy.status}"><h3>Refunds and cancellation</h3><p>${escape(policy.summary)}</p><p class="pg-meta">${link(policy.url,label)} · ${scope} <time datetime="${checked}">${date}</time>. Plan prices retain their own check dates.</p>${assessment.costNote?`<p>${escape(assessment.costNote)}</p>`:''}</div>`;
}

function alternatives(id) {
  const assessment=assessments[id];
  if(!assessment)throw new Error('Missing assessment for '+id);
  return `<div class="pg-editorial-alternatives">${assessment.alternatives.map(([key,reason])=>{
    const provider=providers.get(key);
    if(!provider)throw new Error('Unknown alternative '+key);
    const source=catalogue[key]?.planSource||provider.source||provider.official;
    return `<article data-editorial-alternative="${key}"><h3><a href="/${key}">${escape(provider.name)} review</a></h3><p>${escape(reason)}</p><p class="pg-meta">${link(source,'Check the compared product')} · Offer dates and terms are listed in the company review.</p></article>`;
  }).join('')}</div>`;
}

function evidenceNote(id) {
  return `<p class="pg-meta pg-review-evidence-note">Research-based assessment by <a href="/about">top web hosting reviews.</a> Published plan facts and editorial judgments are separated from outside customer feedback. Independent performance testing is not included. <a href="/how-we-review">Review method and corrections</a>.</p>`;
}

function plans(id, html) {
  if(!/<\/section>\s*$/.test(html))throw new Error('Missing pricing section for '+id);
  const terms=require('../data/hosting-terms.json');
  const glossary=html.includes('pg-plain-terms')?'':`<details class="pg-plain-terms"><summary>Hosting terms in plain English</summary><dl>${['storage','backup','renewal','ssl'].map(key=>`<div><dt>${escape(terms[key].term||terms[key].label||key)}</dt><dd>${escape(terms[key].meaning)}</dd></div>`).join('')}<div><dt>Staging</dt><dd>A private copy of a website used to test changes before publishing them.</dd></div></dl></details>`;
  return html.replace(/<\/section>(\s*)$/,glossary+purchase(id)+'</section>$1');
}

module.exports = {assessments,policies,purchase,alternatives,evidenceNote,plans};
