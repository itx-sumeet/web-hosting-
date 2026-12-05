const fs=require('node:fs');
const path=require('node:path');
const intents=require('../data/reader-intent');
const faq=require('../data/faq-content.json');
const pages=require('../editorial-site')();
const baseline=require('../research/plain-english-baseline-2026-11-21.json');
const text=html=>html.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
const countWords=s=>s.trim().split(/\s+/).length;
const rows=[...pages].map(([route,html])=>{
  const paragraphs=[...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(m=>text(m[1])).filter(p=>countWords(p)>=18);
  const words=paragraphs.reduce((n,p)=>n+countWords(p),0);
  const sentences=paragraphs.reduce((n,p)=>n+Math.max(1,p.split(/[.!?]+(?:\s|$)/).filter(s=>s.trim()).length),0);
  return {route,words,sentences,average:+(words/sentences).toFixed(1)};
});
const avg=list=>(list.reduce((n,r)=>n+r.words,0)/list.reduce((n,r)=>n+r.sentences,0)).toFixed(1);
const answers=Object.values(faq).flatMap(entries=>entries.map(([,a])=>countWords(a)));
const report=[
  '# Plain-English content and reader-intent review', '',
  `Local content review: 21 November 2026. Current scope: ${pages.size} pages. The writing target is a class 9 reader who is new to hosting. The original 35-page wording update preserved prices, specifications, dates, ratings and category matches. The separately documented BigCloudy research added five guides and refreshed six product records.`, '',
  '## What changed', '',
  '- Rewrote the company introductions, assessments, 65 feature rows, 55 product descriptions and 20 support/backup sections in more familiar language.',
  '- Rewrote the original 18 service guides and 54 examples, then added five original specialist guides with 15 practical examples. The reading order remains: what it is, why to use it, examples, then companies.',
  `- The ${answers.length} FAQ answers contain ${Math.min(...answers)}–${Math.max(...answers)} words and keep the single-open accordion behaviour.`,
  '- Added a short glossary beside every company plan comparison. It explains storage, backups, first payments, renewal, SSL and other relevant terms.',
  '- Simplified homepage, comparison, compression, author and method copy. Each company introduction now asks a useful reader question and gives a direct answer.',
  '- Added sourced product differences to all nine company pages and short summaries to the homepage directory. Each explanation includes a use case and product limits; BigRock retains an explicit global confirmation gap. See COMPANY-STANDOUTS.md.',
  '- Added six BigCloudy specialist highlights and 23 named product tiers. Five guides distinguish resources, payment terms and written policies from marketing claims. See research/bigcloudy-specialist-research-2026-11-21.json.',
  '- Kept author/source links, dated evidence, missing global prices and limits on outside tests visible. No credentials, first-hand tests or guaranteed rankings were invented. The method page explains AI-assisted drafting.', '',
  '## Readability check', '',
  `Narrative paragraphs of18words or more averaged ${avg(baseline.rows)}words per sentence before and ${avg(rows)}after. This is a sentence-length check, not a validated reading-grade score or a comprehension test with students. Technical names and specifications remain exact, with simpler explanations nearby.`, '',
  '## Reader questions and search intent', '',
  'These are editorial judgments based on each page’s subject. They are not measured keyword volumes or Search Console findings. The aim is to answer the question behind a search, without repeating keywords for their own sake.', '',
  '| Page | Main reader question | What the page helps them do |',
  '| --- | --- | --- |',
  ...Object.entries(intents).map(([route,item])=>`| ${route} | ${item.question} | ${item.goal} |`), '',
  '## Browser checks', '',
  'The original 35 pages were checked at 1280px and 320px with no document-level horizontal overflow. The five new guides and updated BigCloudy section have a separate browser check recorded in research/bigcloudy-specialist-browser-2026-11-21.json. Pricing tables scroll within their own frames.', '',
  '## Evidence and maintenance', '',
  `- npm test checks all ${pages.size} routes, source links, SEO data, FAQ length and behaviour markup, beginner terms, specialist product facts and the protected factual snapshot.`,
  '- The protected snapshot is research/plain-english-fact-lock-2026-11-21.json. Update it only after a separately documented factual research update; a style edit must not change these facts.',
  '- Provider checks remain 21 November, review scores 19 November, and the original service directory 20 November with seven Hostinger additions and six BigCloudy product refreshes dated 21 November. The BigCloudy audit documents its authorised service-category and source-date updates; legacy shared-plan prices and review ratings are unchanged.', '',
  '## Writing references', '',
  '- [Google: helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)',
  '- [Google: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)',
  '- [Digital.gov: plain-language guidance](https://digital.gov/guides/plain-language)',
  '- [Micron: NVMe explanation](https://www.micron.com/about/micron-glossary/nvme)', ''
].join('\n').replace(/(?<=[A-Za-z])(?=\d)/g,' ').replace(/(?<=\d)(?=[A-Za-z])/g,' ');
fs.writeFileSync(path.join(__dirname,'../CONTENT-REVIEW.md'),report);
console.log(`Wrote CONTENT-REVIEW.md for ${pages.size} pages.`);
