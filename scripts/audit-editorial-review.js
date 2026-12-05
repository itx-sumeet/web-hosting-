// Audit only: reads the rendered website; writes dated research files, not site copy.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const pages = require('../editorial-site')();
const {metadata} = require('../seo-site');
const structure = require('./audit-seo-structure').auditPages(pages);
const root = path.join(__dirname, '..');
const date = '2026-12-04';
const suffix = process.argv.includes('--after') ? '-after-update' : '';
const decode = text => text.replace(/&(?:amp|quot|apos|lt|gt|nbsp);|&#(?:x[\da-f]+|\d+);/gi, entity => {
  const named = {'&amp;':'&','&quot;':'"','&apos;':"'",'&lt;':'<','&gt;':'>','&nbsp;':' '};
  return entity.startsWith('&#') ? String.fromCodePoint(parseInt(entity.slice(entity[2].toLowerCase()==='x'?3:2,-1),entity[2].toLowerCase()==='x'?16:10)) : named[entity.toLowerCase()];
});
const textOf = html => decode(html.replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim();
const hasVoice = text => /\b(?:we|our|ours|ourselves|my|mine|myself|me)\b/i.test(text) || /\bI\b|\bus\b/.test(text);
const attrs = raw => Object.fromEntries([...raw.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(([,key,a,b])=>[key.toLowerCase(),decode(a??b)]));
const voids = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
const paragraphPages = new Map();
const rows = [];

for (const [route, html] of pages) {
  const content = html.slice(html.search(/<(?:article|div)\b[^>]*\bdata-page=/), html.indexOf('<footer class="site-footer"'))
    .replace(/<(script|style|dialog)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
  const stack=[], blocks=[];
  for (const match of content.matchAll(/<(\/?)([a-z][\w:-]*)\b([^>]*?)>/gi)) {
    const [,closing,rawTag,rawAttrs]=match;
    const tag=rawTag.toLowerCase();
    if (closing) {
      const index=stack.findLastIndex(item=>item.tag===tag);
      if(index<0)continue;
      const node=stack[index];
      if(/^(?:p|li|h[1-6]|summary|td|figcaption)$/.test(tag)){
        const inner=content.slice(node.start,match.index);
        if(!(tag==='li'&&/<(?:p|ul|ol|h[1-6])\b/i.test(inner))){
          const text=textOf(inner);
          if(text)blocks.push({tag,text,hidden:node.hidden,disclosure:node.disclosure,quoted:node.quoted,
            readerQuestion:/\?$/.test(text)&&/\bI\b|\b(?:my|me)\b/i.test(text)&&!/\b(?:we|our|ours)\b/i.test(text),
            linkOnly:!textOf(inner.replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi,'')).replace(/[·|.,:–—-]/g,'').trim()});
        }
      }
      stack.splice(index);
    } else if(!voids.has(tag)&&!rawAttrs.endsWith('/')){
      const a=attrs(rawAttrs);
      stack.push({tag,start:match.index+match[0].length,className:a.class||'',
        hidden:stack.some(item=>item.hidden)||/(?:^|\s)hidden(?:\s|=|$)/i.test(rawAttrs)||a['aria-hidden']==='true',
        disclosure:stack.some(item=>item.disclosure)||tag==='details'&&!/(?:^|\s)open(?:\s|=|$)/i.test(rawAttrs),
        quoted:tag==='blockquote'||stack.some(item=>item.quoted)});
    }
  }
  const outline=blocks.filter(block=>/^h[1-6]$/.test(block.tag)).map(({tag,text,hidden,disclosure})=>({level:Number(tag.slice(1)),text,hidden,disclosure}));
  const voice=blocks.filter(block=>!block.hidden&&!block.quoted&&hasVoice(block.text));
  const authorVoice=voice.filter(block=>!block.readerQuestion&&!block.linkOnly);
  const longSentences=blocks.filter(block=>block.tag==='p'&&!block.hidden&&!block.linkOnly).flatMap(block=>block.text.split(/(?<=[.!?])\s+(?=[A-Z“])/).map(text=>({text,words:text.split(/\s+/).length}))).filter(sentence=>sentence.words>=30).sort((a,b)=>b.words-a.words);
  const paragraphs=blocks.filter(block=>block.tag==='p'&&!block.hidden).map(block=>block.text);
  for(const paragraph of new Set(paragraphs.filter(text=>text.split(/\s+/).length>=24))){
    if(!paragraphPages.has(paragraph))paragraphPages.set(paragraph,new Set());
    paragraphPages.get(paragraph).add(route);
  }
  const isReview=metadata[route].parent?.path==='/reviews';
  const alternatives=content.match(/<section\b[^>]*class="[^"]*pg-compact-alternatives[\s\S]*?<\/section>/)?.[0]||'';
  rows.push({route,title:metadata[route].title,type:isReview?'Company review':route.startsWith('/hosting/')?'Service guide':'General page',
    structuralErrors:structure.pages.find(page=>page.route===route)?.errors||[],
    headingCounts:Object.fromEntries([1,2,3,4,5,6].map(level=>['h'+level,outline.filter(heading=>heading.level===level).length])),
    headings:outline,bodyWords:textOf(content).split(/\s+/).length,
    authorVoiceBlocks:authorVoice.length,authorVoiceExamples:authorVoice,
    readerQuestionVoiceBlocks:voice.filter(block=>block.readerQuestion).length,
    navigationalVoiceBlocks:voice.filter(block=>block.linkOnly).length,
    longSentenceCount:longSentences.length,longSentenceExamples:longSentences.slice(0,4),
    jargon:[...new Set((textOf(content).match(/\b(?:triennial|unmetered|NVMe|CDN|IOPS|SLA|egress|IPv4|autoscaling|throughput|staging|C-Class Clean IP|white-label)\b/gi)||[]).map(term=>term.toLowerCase()))],
    faqCount:(content.match(/class="pg-faq-item"/g)||[]).length,
    refundMentions:blocks.filter(block=>!block.hidden&&/refund|money.back|cancell/i.test(block.text)),
    reviewVerdict:isReview?textOf(content.match(/class="pg-compact-verdict-copy"[^>]*>([\s\S]*?)<\/p>/)?.[1]||''):null,
    alternativesExplained:isReview?/<p\b/.test(alternatives):null,
    paragraphs,sourceCount:(content.match(/href="https?:\/\//g)||[]).length});
}
const repeated=[...paragraphPages].filter(([,routes])=>routes.size>=3).map(([text,routes])=>({text,pages:[...routes]})).sort((a,b)=>b.pages.length-a.pages.length);
const reviews=rows.filter(row=>row.type==='Company review');
const summary={date,pages:rows.length,companyReviews:reviews.length,serviceGuides:rows.filter(row=>row.type==='Service guide').length,
  structuralErrors:structure.errors,oneH1Pages:rows.filter(row=>row.headingCounts.h1===1).length,
  pagesWithAuthorVoice:rows.filter(row=>row.authorVoiceBlocks>0).length,
  companyPagesWithAuthorVoice:reviews.filter(row=>row.authorVoiceBlocks>0).length,
  authorVoiceBlocks:rows.reduce((total,row)=>total+row.authorVoiceBlocks,0),
  reviewsWithLinkOnlyAlternatives:reviews.filter(row=>!row.alternativesExplained).length,
  reviewsWithoutFaqs:reviews.filter(row=>row.faqCount===0).map(row=>row.route),
  reviewsWithoutRefundDiscussion:reviews.filter(row=>row.refundMentions.length===0).map(row=>row.route),
  sourceHash:createHash('sha256').update(fs.readFileSync(path.join(root,'hosting-demo.html'))).digest('hex')};
fs.writeFileSync(path.join(root,'research/editorial-review-audit-'+date+suffix+'.json'),JSON.stringify({summary,pages:rows,repeatedParagraphs:repeated},null,2)+'\n');
const lines=['# All-page heading inventory','',`Audited ${date}: ${rows.length} pages. Includes headings inside closed details; hidden search/filter states are labelled. A heading inside a closed disclosure is not missing content.`,
  '', 'Counts describe the current HTML. H5 and H6 are not required when the content has no fifth or sixth level.', ''];
for(const row of rows){
  lines.push('## '+row.route,'',Object.entries(row.headingCounts).map(([tag,count])=>tag.toUpperCase()+': '+count).join(' · '),'');
  for(const heading of row.headings)lines.push('  '.repeat(heading.level-1)+'- H'+heading.level+': '+heading.text+(heading.hidden?' [hidden UI state]':heading.disclosure?' [inside closed disclosure]':''));
  lines.push('');
}
fs.writeFileSync(path.join(root,'research/all-page-headings-'+date+suffix+'.md'),lines.join('\n'));
console.log(JSON.stringify(summary,null,2));
console.log('Author voice by page:');
for(const row of rows)console.log(JSON.stringify({route:row.route,voice:row.authorVoiceBlocks,readerQuestions:row.readerQuestionVoiceBlocks,h:row.headingCounts,longSentences:row.longSentenceCount}));
