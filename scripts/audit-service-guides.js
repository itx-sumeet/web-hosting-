const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {categories} = require('../data/hosting-categories');
const {guides, updated} = require('../data/service-guide-content');
const reviewContent = require('../data/service-review-focus');
const pages = require('../editorial-site')();
const encode = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
const words = value => value.trim().split(/\s+/).length;
const paragraphs = new Map();
const rows = [];
let reviewPointCount = 0;
const exampleCopy = new Set();

assert.deepEqual(Object.keys(guides).sort(), Object.keys(categories).sort(), 'Every service needs its own guide copy');
assert.deepEqual(Object.keys(reviewContent).sort(), Object.keys(categories).sort(), 'Every service needs its own provider-review criteria');
for (const [slug, guide] of Object.entries(guides)) {
  const category = categories[slug];
  const html = pages.get(category.path);
  assert.ok(html, category.path + ' is missing');
  assert.equal(guide.how.length, 3, slug + ' needs a complete explanation of the process');
  assert.equal(guide.terms.length, 3, slug + ' needs its key terms explained');
  assert.equal(guide.alternatives.length, 2, slug + ' needs relevant options to compare');
  const review = category.reviewFocus;
  assert.equal(review.points.length, 3, slug + ' needs three review priorities');
  reviewPointCount += review.points.length;
  assert.equal(new Set(review.points.map(item=>item.title)).size, review.points.length, slug + ' repeats a review priority');
  assert.ok(html.includes(encode(review.lead)), slug + ' needs its own review context');
  for (const example of review.points) {
    for (const key of ['text']) {
      assert.ok(example[key] && html.includes(encode(example[key])), slug + ' is missing a visible example ' + key);
      assert.ok(!exampleCopy.has(example[key]), slug + ' repeats a generic example paragraph');
      exampleCopy.add(example[key]);
    }
  }
  assert.ok(guide.description.length <= 165, slug + ' has an overly long search description');
  assert.ok(guide.title.length <= 65, slug + ' has an overly long search title');
  for (const suffix of ['how', 'alternatives']) {
    assert.equal(html.split('id="category-' + slug + '-' + suffix + '"').length - 1, 1, slug + ' has a missing or repeated guide section');
  }
  const narrative = [...guide.intro, ...guide.how.map(([,text])=>text), ...guide.alternatives.map(item=>item.text), guide.mistake[1], guide.buyingNote];
  for (const paragraph of narrative) {
    assert.ok(html.includes(encode(paragraph)), slug + ' has copy that is not visible in its page');
    const normalised = paragraph.toLowerCase().replace(/\s+/g, ' ').trim();
    const previous = paragraphs.get(normalised);
    assert.ok(!previous, slug + ' repeats original guide copy from ' + previous);
    paragraphs.set(normalised, slug);
  }
  const related = [...category.relatedSlugs, ...guide.alternatives.map(item=>item.slug)];
  assert.equal(new Set(category.relatedSlugs).size, category.relatedSlugs.length, slug + ' repeats a related guide');
  for (const target of related) {
    assert.ok(target !== slug && categories[target], slug + ' has an invalid or self-referencing recommendation');
    assert.ok(html.includes('href="' + categories[target].path + '"'), slug + ' is missing its related guide');
  }
  for (const [,url] of guide.references) assert.ok(html.includes('href="' + encode(url) + '"'), slug + ' is missing a new source');
  const allNarrative = [...narrative, ...category.education.why, ...review.points.map(item=>item.text), ...category.variants.map(([,text])=>text), ...category.checklist];
  const wordCount = allNarrative.reduce((total, text)=>total+words(text), 0);
  const sentenceCount = allNarrative.reduce((total,text)=>total+Math.max(1,text.split(/[.!?]+(?:\s|$)/).filter(Boolean).length), 0);
  rows.push({path:category.path,title:guide.title,description:guide.description,reviewPriorities:review.points,editorialWords:wordCount,averageWordsPerSentence:+(wordCount/sentenceCount).toFixed(1),relatedGuides:category.relatedSlugs.map(s=>categories[s].path),newReferenceCount:guide.references.length});
}
assert.equal(new Set(rows.map(row=>row.title)).size, rows.length, 'Guide search titles must be distinct');
assert.equal(new Set(rows.map(row=>row.description)).size, rows.length, 'Guide descriptions must be distinct');
const report = {reviewed:updated,scope:'23 provider-comparison guides, service directory, homepage summaries and company-page guide links',guideCount:rows.length,reviewPointCount,uniquePriorityParagraphs:exampleCopy.size,uniqueNarrativeParagraphs:paragraphs.size,notes:['Guides assess provider offers, support, costs and evidence. Definitions explain the terms used in the comparison.','Provider listings appear before the deeper comparison method and alternatives.','Provider prices, product membership, ratings and historical source dates are protected by the existing test suite.','Search titles and descriptions are editorial choices; rankings and traffic gains are not guaranteed.'],pages:rows};
fs.writeFileSync(path.join(__dirname, '../research/service-guide-content-audit-2026-11-30.json'), JSON.stringify(report, null, 2)+'\n');
console.log('Service review audit passed: '+rows.length+' comparison guides, '+reviewPointCount+' review priorities, '+paragraphs.size+' distinct narrative paragraphs and valid provider links.');
