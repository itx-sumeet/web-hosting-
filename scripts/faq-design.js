module.exports = ({escape, faq}) => ({id, title, intro, questions, compact = false}) => {
  const icon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8H5l-4 3v-11a9.5 9.5 0 0 1 19 0Z" transform="translate(1 -2) scale(.95)"/><path d="M9.5 8a2.5 2.5 0 1 1 4.4 1.6c-.8.7-1.9 1.1-1.9 2.4M12 15h.01"/></svg>';
  for (const [question, answer] of questions) {
    if (!question.trim() || !answer.trim()) throw new Error(`${id}: FAQ questions and answers must be complete`);
  }
  const answers = faq(questions, id).replace('<details class="pg-faq-item"', '<details class="pg-faq-item" open');
  return `<div class="pg-faq-layout${compact ? ' pg-faq-layout-compact' : ''}"><div class="pg-faq-introduction"><span class="pg-faq-symbol">${icon}</span><p class="pg-eyebrow">Frequently asked questions</p><h2 id="${escape(id)}">${escape(title)}</h2><p>${escape(intro)}</p></div><div class="pg-faq-panel"><div class="pg-faq-caption"><span>Helpful answers, in plain English</span><span>${questions.length} questions</span></div><div class="pg-faq-list">${answers}</div></div><div class="pg-faq-help"><span>Still comparing your options?</span><a href="/hosting-types">Explore our service guides</a></div></div>`;
};
