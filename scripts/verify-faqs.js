const assert = require('node:assert/strict');
const content = require('../data/faq-content.json');
const decode = text => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>');

module.exports = function verifyFaqs(pages) {
  const seen = new Set();
  let answers = 0;
  for (const [route, html] of pages) {
    const rendered = [...html.matchAll(/<details class="pg-faq-item"([^>]*)>([\s\S]*?)<\/details>/g)];
    if (!rendered.length) continue;
    const group = html.match(/class="pg-faq-introduction">[\s\S]*?<h2 id="([^"]+)"/)[1];
    assert.ok(content[group], route + ' has no FAQ source group');
    assert.ok(!seen.has(group), 'FAQ groups need unique names across pages');
    seen.add(group);
    assert.equal(rendered.length, content[group].length, route + ' FAQ source/render counts differ');
    assert.equal(rendered.filter(([,attributes]) => /\bopen\b/.test(attributes)).length, 1, route + ' should initially show one answer');
    for (let index = 0; index < rendered.length; index++) {
      const [, attributes, item] = rendered[index];
      assert.ok(attributes.includes('name="' + group + '"'), route + ' needs a named exclusive accordion');
      const question = decode(item.match(/class="pg-faq-label">([^<]+)</)[1]);
      const answer = decode(item.match(/class="pg-faq-answer"><p>([\s\S]*?)<\/p>/)[1]);
      assert.ok(question.trim() && answer.trim(), route + ' needs a complete question and answer');
      assert.deepEqual([question, answer], content[group][index], route + ' must render the shared FAQ source');
      answers++;
    }
  }
  assert.deepEqual([...seen].sort(), Object.keys(content).sort(), 'Every FAQ source group must appear on a page');
  console.log(`FAQ checks passed: ${answers} complete answers in ${seen.size} exclusive groups.`);
};
