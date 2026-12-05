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
  `Local content review: 30 November 2026. Current scope: ${pages.size} pages. The writing target is a class 9 reader who is new to hosting. The original 35-page wording update preserved prices, specifications, dates, ratings and category matches. The separately documented BigCloudy research added five guides and refreshed six product records.`, '',
  '## What changed', '',
  '- Rewrote the company introductions, assessments, 65 feature rows, 55 product descriptions and 20 support/backup sections in more familiar language.',
  '- The 23 service guides explain the category, identify review priorities and link to relevant company reviews before the deeper comparison method. Specialist offers keep their own product details and source dates.',
  '- Refreshed all 23 service guides on 30 November with topic-specific review introductions, search titles, descriptions, three-step comparison methods, simple terminology, relevant alternatives and service-specific buying notes. The service directory starts with comparison goals. See research/service-guide-content-audit-2026-11-30.json.',
  '- Repositioned the complete website around hosting-provider reviews. The homepage, nine company introductions, 23 comparison guides and general pages now lead with assessments, provider evidence, costs and limitations. Replaced service-use cards with 69 provider-review priorities and changed setup steps into comparison methods.',
  '- Revised the tone after reader feedback: all 23 guides now have topic-specific headings, conversational introductions and practical questions. Rewrote the nine company introductions and homepage copy to remove repeated review instructions and formal assessment language. The site still helps readers choose providers; the wording puts their website needs first.',
  '- Clarified hosting terminology: general guides focus on websites, web applications and website platforms. The Windows guide and FAQs distinguish Windows web hosting from a VPS with permitted desktop-program access. They also explain that compatible applications run on Linux servers too.',
  `- The ${answers.length} FAQ answers contain ${Math.min(...answers)}–${Math.max(...answers)} words and keep the single-open accordion behaviour.`,
  '- Added a short glossary beside every company plan comparison. It explains storage, backups, first payments, renewal, SSL and other relevant terms.',
  '- Simplified homepage, comparison, compression, author and method copy. Each company introduction now asks a useful reader question and gives a direct answer.',
  '- Added sourced product differences to all nine company pages and short summaries to the homepage directory. Each explanation includes a use case and product limits; BigRock retains an explicit global confirmation gap. See COMPANY-STANDOUTS.md.',
  '- Added six BigCloudy specialist highlights and 23 named product tiers. Five guides distinguish resources, payment terms and written policies from marketing claims. See research/bigcloudy-specialist-research-2026-11-21.json.',
  '- Kept author/source links, dated evidence, missing global prices and limits on outside tests visible. No credentials, first-hand tests or guaranteed rankings were invented. The method page explains AI-assisted drafting.', '',
  '## Readability check', '',
  `Narrative paragraphs of 18 words or more averaged ${avg(baseline.rows)} words per sentence before and ${avg(rows)} after. This is a sentence-length check, not a validated reading-grade score or a comprehension test with students. Technical names and specifications remain exact, with simpler explanations nearby.`, '',
  '## Reader questions and search intent', '',
  'These are editorial judgments based on each page’s subject. They are not measured keyword volumes or Search Console findings. The aim is to answer the question behind a search, without repeating keywords for their own sake.', '',
  '| Page | Main reader question | What the page helps them do |',
  '| --- | --- | --- |',
  ...Object.entries(intents).map(([route,item])=>`| ${route} | ${item.question} | ${item.goal} |`), '',
  '## Browser checks', '',
  'All 39 current pages were checked at 1280 px and 320 px with one main heading and no document-level horizontal overflow. All 23 guides render three review priorities without card overflow. Pricing tables scroll within their own frames. See research/site-content-review-2026-11-30.json.', '',
  '## Evidence and maintenance', '',
  `- npm test checks all ${pages.size} routes, source links, SEO data, FAQ length and behaviour markup, beginner terms, specialist product facts and the protected factual snapshot.`,
  '- The protected snapshot is research/plain-english-fact-lock-2026-11-30.json. The earlier snapshot is retained. Update it only after a separately documented factual research update; a style edit must not change these facts.',
  '- Plan prices and scoped features were rechecked on 30 November; see research/brand-prices-features-2026-11-30.json. Review scores retain 19 November, company background retains 21 November, and the original service directory retains 20 November with individually dated additions. The factual update changes the documented offers while preserving historical review scores and service mappings.', '',
  '## Writing references', '',
  '- [Google: helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)',
  '- [Google: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)',
  '- [Digital.gov: plain-language guidance](https://digital.gov/guides/plain-language)',
  '- [Micron: NVMe explanation](https://www.micron.com/about/micron-glossary/nvme)', ''
].join('\n');
fs.writeFileSync(path.join(__dirname,'../CONTENT-REVIEW.md'),report);
console.log(`Wrote CONTENT-REVIEW.md for ${pages.size} pages.`);
