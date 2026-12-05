(() => {
  'use strict';
  const data = window.PREMIUM_DATA;
  const providers = data.providers;
  const escape = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
  const companyLink = id => 'company.html?v=2&provider=' + encodeURIComponent(id);
  const officialLink = (url, label, className = '') => '<a class="' + className + '" href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">' + escape(label) + '</a>';
  const date = value => new Date(value + 'T00:00:00Z').toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'});
  const logo = (provider, large = false) => '<img src="' + (large && provider.id === 'hostinger' ? 'assets/hostinger-logo.png' : '../logo/' + provider.id + '.png') + '" alt="" width="45" height="45">';

  const menu = document.querySelector('.menu-toggle');
  const header = document.querySelector('.site-header');
  function closeMenu() {
    header.classList.remove('menu-open');
    menu.setAttribute('aria-expanded', 'false');
  }
  menu.addEventListener('click', () => {
    const open = header.classList.toggle('menu-open');
    menu.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('#main-nav a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      closeMenu();
      menu.focus();
    }
  });

  const grid = document.querySelector('#provider-grid');
  if (grid) {
    const order = ['hostinger', 'bigcloudy', 'bluehost', 'dreamhost', 'hosting', 'namecheap', 'godaddy', 'ultahost', 'bigrock'];
    const ordered = order.map(id => providers.find(provider => provider.id === id));
    const strip = document.querySelector('#brand-strip-logos');
    strip.innerHTML = ['hostinger', 'bigcloudy', 'bluehost', 'godaddy', 'dreamhost'].map(id => {
      const provider = providers.find(provider => provider.id === id);
      return '<a class="brand-strip-link" href="' + companyLink(id) + '">' + logo(provider) + '<span>' + escape(provider.name) + '</span></a>';
    }).join('');

    const selected = new Set();
    const search = document.querySelector('#provider-search');
    const status = document.querySelector('#directory-status');
    const filters = [...document.querySelectorAll('[data-filter]')];
    const tray = document.querySelector('#compare-tray');
    const openCompare = document.querySelector('#compare-open');
    const dialog = document.querySelector('#compare-dialog');
    const showMore = document.createElement('button');
    showMore.type = 'button';
    showMore.className = 'show-more';
    showMore.textContent = 'Explore all ' + providers.length + ' companies';
    grid.insertAdjacentElement('afterend', showMore);
    let filter = 'all';
    let expanded = false;

    function card(provider) {
      const score = provider.feedback.trustpilot.score;
      const details = provider.highlights.slice(0, 5);
      return '<article class="provider-card">' +
        '<div class="provider-card-header"><a class="provider-identity" href="' + companyLink(provider.id) + '">' + logo(provider) + '<h3>' + escape(provider.name) + '</h3></a>' +
        '<label class="compare-toggle"><input type="checkbox" data-compare="' + provider.id + '" aria-label="Add ' + escape(provider.name) + ' to comparison"' + (selected.has(provider.id) ? ' checked' : '') + '>Compare</label></div>' +
        '<p class="provider-description">' + escape(provider.standouts.teaser || provider.overview) + '</p>' +
        '<dl class="provider-facts"><div><dt>Published hosting range</dt><dd>' + escape(provider.range) + '</dd><small>' + escape(provider.term) + '</small></div></dl>' +
        '<details class="feature-disclosure" open><summary>Five features at a glance</summary><ul>' + details.map(item => '<li>' + escape(item) + '</li>').join('') + '</ul></details>' +
        '<div class="card-footer"><a href="' + companyLink(provider.id) + '">Explore the review</a><span class="card-feedback">' +
        (score ? '<strong>' + escape(score) + '/5</strong> ' + officialLink(provider.feedback.trustpilot.url, 'Trustpilot') : 'Profile research') + '</span></div></article>';
    }

    function updateSelection() {
      tray.hidden = selected.size === 0;
      const names = [...selected].map(id => providers.find(provider => provider.id === id).name);
      document.querySelector('#compare-selection').textContent = names.join(' + ');
      openCompare.disabled = selected.size !== 2;
      openCompare.style.opacity = selected.size === 2 ? '1' : '.4';
      grid.querySelectorAll('[data-compare]').forEach(input => {
        input.checked = selected.has(input.dataset.compare);
        input.disabled = selected.size === 2 && !input.checked;
      });
    }

    function render() {
      const query = search.value.trim().toLowerCase();
      const matches = ordered.filter(provider =>
        (filter === 'all' || provider.categories.includes(filter)) &&
        (provider.name + ' ' + provider.highlights.join(' ') + ' ' + provider.family).toLowerCase().includes(query)
      );
      const visible = query || filter !== 'all' || expanded ? matches : matches.slice(0, 6);
      grid.innerHTML = visible.length ? visible.map(card).join('') : '<p class="empty-state">No companies match this search. Try another name or service.</p>';
      status.textContent = visible.length === matches.length ? visible.length + ' companies to explore' : 'Showing ' + visible.length + ' of ' + matches.length + ' companies';
      showMore.hidden = expanded || !!query || filter !== 'all';
      grid.querySelectorAll('[data-compare]').forEach(input => input.addEventListener('change', () => {
        if (input.checked && selected.size < 2) selected.add(input.dataset.compare);
        else selected.delete(input.dataset.compare);
        updateSelection();
      }));
      updateSelection();
    }

    filters.forEach(button => button.addEventListener('click', () => {
      filter = button.dataset.filter;
      filters.forEach(item => {
        item.classList.toggle('selected', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
      render();
    }));
    search.addEventListener('input', render);
    showMore.addEventListener('click', () => { expanded = true; render(); });
    document.querySelector('#compare-clear').addEventListener('click', () => { selected.clear(); updateSelection(); });

    openCompare.addEventListener('click', () => {
      if (selected.size !== 2) return;
      const choices = [...selected].map(id => providers.find(provider => provider.id === id));
      const rows = [
        ['Hosting range', provider => provider.range],
        ['Offer term', provider => provider.term],
        ['Entry plan', provider => provider.plans[0]?.name || 'Global quote required'],
        ['Entry-plan first payment', provider => provider.plans[0]?.firstPayment || 'Quote required'],
        ['Entry-plan storage', provider => provider.plans[0]?.storage || 'Confirm with provider'],
        ['Entry-plan backups', provider => provider.plans[0]?.backups || 'Confirm with provider'],
        ['Entry-plan renewal', provider => provider.plans[0]?.renewal || 'Quote required'],
        ['Plan source checked', provider => date(provider.checked)]
      ];
      document.querySelector('#compare-body').innerHTML = '<table class="comparison-table"><thead><tr><th scope="col">Compare</th>' +
        choices.map(provider => '<th scope="col">' + escape(provider.name) + '</th>').join('') + '</tr></thead><tbody>' +
        rows.map(([label, value]) => '<tr><th scope="row">' + label + '</th>' + choices.map(provider => '<td>' + escape(value(provider)) + '</td>').join('') + '</tr>').join('') +
        '<tr><th scope="row">Go deeper</th>' + choices.map(provider => '<td><a href="' + companyLink(provider.id) + '">Explore ' + escape(provider.name) + '</a></td>').join('') + '</tr></tbody></table>' +
        '<p class="comparison-note">Ranges cover the published plan family. Storage and backup details above refer to the entry plan. Confirm the final bill and current terms with the provider.</p>';
      dialog.showModal();
    });
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    document.querySelector('.directory-note').append(' Company-wide Trustpilot snapshots checked ' + date(data.feedbackChecked) + '.');
    render();
  }

  const companyContent = document.querySelector('#company-content');
  if (companyContent) {
    const id = new URLSearchParams(location.search).get('provider') || 'hostinger';
    const provider = providers.find(company => company.id === id) || providers.find(company => company.id === 'hostinger');
    const plan = provider.plans[0];
    const trust = provider.feedback.trustpilot;
    const topics = provider.standouts.items || [];
    document.title = provider.name + ', in perspective — Top Web Hosting Reviews 101';

    function planCards() {
      if (!provider.plans.length) return '<div class="plans-pending"><h3>Get a quote for the global offer.</h3><p>' + escape(provider.note) + '</p>' + officialLink(provider.official, 'Visit the official plan page', 'button button-dark') + '</div>';
      return '<div class="plan-grid">' + provider.plans.map((item, index) => {
        const features = [
          /domain|website|site/i.test(item.websites) ? item.websites : item.websites + (item.websites === '1' ? ' website' : ' websites'),
          'Storage: ' + item.storage,
          'Backups: ' + item.backups,
          'Email: ' + item.email,
          item.extra
        ];
        const featured = index === 1;
        return '<article class="plan-card' + (featured ? ' featured' : '') + '"><h3>' + escape(item.name) + '</h3><p class="plan-term">' + escape(item.billing) + '</p><p class="plan-price">' + escape(item.intro) + '</p><p class="renewal">Renews at ' + escape(item.renewal) + '</p><div class="plan-first-payment">First payment before extras<strong>' + escape(item.firstPayment) + '</strong></div><ul>' + features.map(feature => '<li>' + escape(feature) + '</li>').join('') + '</ul>' + officialLink(provider.official, 'Explore this plan', 'button ' + (featured ? 'button-light' : 'button-outline')) + '</article>';
      }).join('') + '</div>';
    }

    function feedbackCards() {
      const sources = [
        {name: 'Trustpilot', scope: 'Company-wide customer feedback', body: trust.positive, limit: trust.negative, url: trust.url, score: trust.score ? trust.score + '/5' : '', detail: trust.count ? trust.count + ' reviews' : ''},
        {name: 'HostAdvice', ...provider.feedback.hostadvice},
        {name: 'HostingSeekers', ...provider.feedback.hostingseekers}
      ];
      return sources.filter(source => source.url).map(source => '<article class="feedback-card"><h3>' + source.name + '</h3><p class="feedback-scope">' + escape(source.scope) + '</p>' + (source.score ? '<strong>' + escape(source.score) + '</strong><p class="feedback-scope">' + escape(source.detail) + '</p>' : '') + '<p>' + escape(source.body || source.finding) + '</p><p>' + escape(source.limit) + '</p>' + officialLink(source.url, 'Read the source') + '</article>').join('');
    }

    companyContent.innerHTML =
      '<section class="company-hero"><div class="breadcrumb"><a href="index.html?v=2#providers">All companies</a><span>/</span><span>' + escape(provider.name) + '</span></div><div class="company-hero-grid"><div class="company-heading"><p class="eyebrow">The company, the plans, the details</p><h1>' + escape(provider.name) + '<br><em>in perspective.</em></h1><p>' + escape(provider.overview) + '</p><div class="hero-actions"><a class="button button-dark" href="#plans">Explore the plans <span class="button-dot" aria-hidden="true"></span></a>' + officialLink(provider.official, 'Visit official website', 'quiet-link') + '</div><p class="author-note">Research by top web hosting reviews. · Plan sources checked ' + escape(date(provider.checked)) + '</p></div><figure class="company-brand-art"><img class="company-art-backdrop" src="assets/infrastructure.jpg" alt="" width="1500" height="1000"><div class="brand-disc">' + logo(provider, true) + '</div><figcaption class="brand-art-label"><div><strong>' + escape(provider.name) + '</strong><br><span>Global hosting &amp; website services</span></div><span>Editorial image</span></figcaption></figure></div><dl class="company-key-facts"><div><dt>Entry offer</dt><dd>' + escape(plan?.intro || 'Global quote required') + '</dd><small>' + escape(plan?.billing || 'Confirm the selected service') + '</small></div><div><dt>Plan family</dt><dd>' + escape(provider.plans.length) + ' plans compared</dd><small>' + escape(provider.family) + '</small></div><div><dt>Customer-feedback snapshot</dt><dd>' + (trust.score ? escape(trust.score) + ' / 5 on Trustpilot' : 'See the source profile') + '</dd><small>' + escape(date(data.feedbackChecked)) + ' · Company-wide feedback</small></div></dl><nav class="company-subnav" aria-label="On this review"><a href="#perspective">Our perspective</a><a href="#plans">The plans</a><a href="#possibilities">What stands out</a><a href="#feedback">Outside perspectives</a><a href="#questions">Your questions</a></nav></section>' +
      '<section class="section review-section" id="perspective"><div class="review-heading"><div><p class="eyebrow">Our perspective</p><h2>What stands out.<br><em>What to weigh.</em></h2></div><p>' + escape(provider.editorial.take) + '</p></div><div class="pros-cons"><div><h3>Reasons to consider it</h3><ul>' + provider.editorial.strengths.map(value => '<li>' + escape(value) + '</li>').join('') + '</ul></div><div><h3>Worth checking before you choose</h3><ul>' + provider.editorial.considerations.map(value => '<li>' + escape(value) + '</li>').join('') + '</ul></div></div></section>' +
      '<section class="section plans-section" id="plans"><div class="section-heading"><div><p class="eyebrow">The plans, in full view</p><h2>Find your<br><em>starting point.</em></h2></div><p>Introductory price, first payment, and renewal. See the commitment behind the monthly rate.</p></div>' + planCards() + '<p class="plan-scope">' + escape(provider.note) + ' Plan sources checked ' + escape(date(provider.checked)) + '. ' + officialLink(provider.official, 'Check the current offer') + '</p></section>' +
      '<section class="section story-section" id="possibilities"><div class="section-heading"><div><p class="eyebrow">Beyond the plan card</p><h2>More room for<br><em>what comes next.</em></h2></div><p>Explore the products and details that give this company its own character.</p></div><div class="story-grid">' +
      topics.slice(0, 2).map(item => '<article class="story-card"><p class="eyebrow">' + escape(item.audience || item.scope) + '</p><h3>' + escape(item.name) + '</h3><p>' + escape(item.benefit) + '</p><p class="story-check">' + escape(item.check) + '</p>' + (item.sources?.[0] ? officialLink(item.sources[0][1], item.sources[0][0]) : '') + '</article>').join('') +
      '</div></section><section class="section feedback-section" id="feedback"><div class="section-heading"><div><p class="eyebrow">Outside perspectives</p><h2>The wider<br><em>conversation.</em></h2></div><p>Customer experiences and editorial coverage, with their original context in view.</p></div><div class="feedback-grid">' + feedbackCards() + '</div><p class="feedback-note">Feedback snapshots checked ' + escape(date(data.feedbackChecked)) + '. Each source covers the products and markets it identifies. This website has not measured these hosts’ speed, uptime or support performance.</p></section>' +
      '<section class="section faq-section" id="questions"><div><p class="eyebrow">Before your next move</p><h2>A few<br><em>good questions.</em></h2></div><div>' +
      (provider.questions || []).slice(0, 4).map(item => {
        const question = Array.isArray(item) ? item[0] : item.question;
        const answer = Array.isArray(item) ? item[1] : item.answer;
        return '<details><summary>' + escape(question) + '</summary><p>' + escape(answer) + '</p></details>';
      }).join('') +
      '</div></section><section class="company-next"><h2>Ready for your <em>next move?</em></h2>' + officialLink(provider.official, 'Visit ' + provider.name, 'button button-dark') + '<a class="button button-outline" href="index.html?v=2#providers">Explore other companies</a></section>';
  }

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, {threshold: .08});
    document.querySelectorAll('.section-heading, .guide-card, .perspective-section, .review-heading, .plan-card, .story-card, .feedback-card').forEach(element => {
      element.classList.add('reveal-ready');
      observer.observe(element);
    });
  }
})();
