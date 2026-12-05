const assessments = require('../data/review-assessments.json');
const policies = require('../data/review-purchase-policies.json');
const original = require('../data/provider-research').providers;
const added = require('../data/additional-providers');
const catalogue = require('../data/provider-catalogue');
const providers = new Map([...original,...added].map(provider=>[provider.id,provider]));
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link = (url,label) => `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;

function purchase(id) {
  const policy=policies.providers[id], assessment=assessments[id];
  if(!policy||!assessment)throw new Error('Missing editorial evidence for '+id);
  return `<div class="pg-purchase-policy" data-policy-status="${policy.status}"><h3>Refunds and cancellation</h3><p>${escape(policy.summary)}</p><p class="pg-meta">${link(policy.url,'Read the purchase-policy source')} · Policy source checked <time datetime="${policies.checked}">4 December 2026</time>. Plan prices retain their own check dates.</p>${assessment.costNote?`<p>${escape(assessment.costNote)}</p>`:''}</div>`;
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
