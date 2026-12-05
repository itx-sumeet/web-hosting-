const comparisons = require('../data/guide-provider-comparisons.json');
const catalogue = require('../data/provider-catalogue');
const providers = [...require('../data/provider-research').providers,...require('../data/additional-providers')];
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

module.exports = slug => {
  const content=comparisons[slug];
  if(!content)throw new Error('Missing provider comparison for '+slug);
  const id='category-'+slug+'-comparison-examples';
  return `<section class="pg-shell pg-chunk pg-guide-provider-comparison" aria-labelledby="${id}"><div class="pg-section-head"><h2 id="${id}">How the provider options differ</h2></div><p>${escape(content.summary)}</p><div class="pg-editorial-alternatives">${content.examples.map(([key,text])=>{
    const provider=providers.find(provider=>provider.id===key);
    if(!provider)throw new Error('Unknown comparison provider '+key);
    const source=catalogue[key]?.planSource||provider.source||provider.official;
    return `<article data-guide-provider-example="${key}"><h3><a href="/${key}">${escape(provider.name)} review</a></h3><p>${escape(text)}</p><p class="pg-meta"><a href="${escape(source)}" target="_blank" rel="noopener noreferrer">Read the product source</a>. The relevant review identifies the product and its check date.</p></article>`;
  }).join('')}${content.other?`<article data-specialist-alternative><h3>${escape(content.other.name)}</h3><p>${escape(content.other.text)}</p><p class="pg-meta"><a href="${escape(content.other.url)}" target="_blank" rel="noopener noreferrer">Read the official alternative</a> · Product scope checked <time datetime="${content.other.checked}">4 December 2026</time>. No new checkout price or performance score is assigned.</p></article>`:''}</div></section>`;
};
