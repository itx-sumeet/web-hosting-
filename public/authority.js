(() => {
  const root = document.querySelector('#hosting-glass-page');
  const pageRoutes = JSON.parse(document.querySelector('#pg-page-routes')?.textContent || '{}');
  const sectionTarget = hash => {
    try { return document.getElementById(decodeURIComponent(hash.slice(1))); }
    catch { return null; }
  };
  const showSection = target => {
    // Deep links must reveal sections inside the compact review's disclosures.
    for (let detail = target.closest('details'); detail; detail = detail.parentElement?.closest('details')) detail.open = true;
    // Keep the heading's label visible as well as the heading itself.
    const label = target.previousElementSibling;
    const context = target.closest('.pg-questions-section') || target.closest('.pg-section-head') ||
      (label?.matches('.pg-eyebrow,.eyebrow') ? label : target);
    context.scrollIntoView({block: 'start'});
    if (/^H[1-6]$/.test(target.tagName)) {
      target.setAttribute('tabindex', '-1');
      target.focus({preventScroll: true});
    }
  };
  const resolveLegacyLink = () => {
    let hash;
    try { hash = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
    if (!hash) return;
    const pageId = Object.keys(pageRoutes).sort((a,b) => b.length-a.length).find(id => hash === id || /^(review-|category-)/.test(id) && hash.startsWith(id + '-'));
    const route = pageRoutes[pageId];
    if (route && route !== window.location.pathname) {
      window.location.replace(route + window.location.search);
      return;
    }
    const target = sectionTarget(window.location.hash);
    if (route || target) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      if (target) showSection(target);
    }
  };
  window.addEventListener('hashchange', resolveLegacyLink);
  resolveLegacyLink();
  root?.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search || !url.hash) return;
    const target = sectionTarget(url.hash);
    if (!target) return;
    event.preventDefault();
    showSection(target);
  });
  // Native named details provide exclusive answers; this also supports older browsers.
  for (const list of root?.querySelectorAll('.pg-faq-list') || []) {
    list.addEventListener('toggle', event => {
      const opened = event.target;
      if (!opened.matches('details.pg-faq-item') || !opened.open) return;
      for (const item of list.querySelectorAll('details.pg-faq-item[open]')) {
        if (item !== opened) item.open = false;
      }
    }, true);
  }
  const nav = root?.querySelector('.pg-nav');
  const menu = nav?.querySelector('.pg-menu-toggle');
  const hostingMenu = nav?.querySelector('.pg-hosting-menu');
  document.addEventListener('click', event => {
    if (hostingMenu && !hostingMenu.contains(event.target)) hostingMenu.open = false;
  });
  if (menu) {
    nav.classList.add('pg-menu-ready');
    const close = () => {nav.classList.remove('pg-menu-open'); menu.setAttribute('aria-expanded', 'false');};
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('pg-menu-open');
      menu.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      if (hostingMenu?.open) {hostingMenu.open = false; hostingMenu.querySelector('summary').focus();}
      else if (nav.classList.contains('pg-menu-open')) {close(); menu.focus();}
    });
    for (const link of nav.querySelectorAll('.pg-links a')) link.addEventListener('click', () => {close(); if (hostingMenu) hostingMenu.open = false;});
  }
  const tabs = [...(root?.querySelectorAll('.pg-hosting-tabs [role="tab"]') || [])];
  const selectTab = tab => {
    for (const item of tabs) {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    }
  };
  for (const tab of tabs) {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      const index = tabs.indexOf(tab);
      const next = event.key === 'ArrowRight' ? (index + 1) % tabs.length : event.key === 'ArrowLeft' ? (index + tabs.length - 1) % tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : -1;
      if (next < 0) return;
      event.preventDefault(); selectTab(tabs[next]); tabs[next].focus();
    });
  }
  const search = root?.querySelector('#pg-search');
  const providers = [...(root?.querySelectorAll('[data-provider]') || [])];
  const filters = [...(root?.querySelectorAll('[data-service-filter]') || [])];
  const status = root?.querySelector('#pg-search-status');
  const heroSearch = root?.querySelector('#pg-hero-search');
  const heroForm = root?.querySelector('#pg-hero-search-form');
  const results = root?.querySelector('#pg-hero-results');
  const entries = [...(results?.querySelectorAll('[data-search-entry]') || [])];
  if (heroSearch && results) {
    const visibleLinks = () => entries.filter(entry => !entry.hidden).map(entry => entry.querySelector('a'));
    const suggestions = () => {
      const query = heroSearch.value.trim().toLowerCase();
      for (const entry of entries) entry.hidden = !entry.dataset.searchTerms.toLowerCase().includes(query);
      const count = visibleLinks().length;
      results.querySelector('[role="status"]').textContent = count ? count + ' matching ' + (count === 1 ? 'result' : 'results') : 'No matching company or guide. Browse all reviews below.';
      results.hidden = !query;
    };
    heroSearch.addEventListener('input', suggestions);
    heroSearch.addEventListener('focus', suggestions);
    heroForm.addEventListener('keydown', event => {
      if (event.key === 'Escape') {results.hidden = true; heroSearch.focus(); return;}
      if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
      const links = visibleLinks();
      if (!heroSearch.value.trim() || !links.length) return;
      results.hidden = false;
      event.preventDefault();
      const index = links.indexOf(document.activeElement);
      const next = event.key === 'ArrowDown' ? (index + 1) % links.length : index < 0 ? links.length - 1 : (index + links.length - 1) % links.length;
      links[next].focus();
    });
    heroForm.addEventListener('submit', event => {
      event.preventDefault();
      const query = heroSearch.value.trim().toLowerCase();
      const exact = entries.find(entry => entry.dataset.searchAliases.split('|').includes(query));
      const matches = entries.filter(entry => entry.dataset.searchTerms.toLowerCase().includes(query));
      if (query && (exact || matches.length === 1)) {window.location.assign((exact || matches[0]).querySelector('a').href); return;}
      results.hidden = true;
      if (search) {
        search.value = heroSearch.value.trim();
        const all = filters.find(filter => !filter.dataset.serviceFilter);
        if (all) all.click();
        search.dispatchEvent(new Event('input'));
        document.getElementById('reviews')?.scrollIntoView({block:'start'});
        search.focus({preventScroll:true});
      }
    });
    document.addEventListener('click', event => {if (!heroForm.contains(event.target)) results.hidden = true;});
  }
  if (!search || !status) return;
  let selected = '';
  const update = () => {
    const query = search.value.trim().toLowerCase();
    for (const provider of providers) {
      const text = provider.dataset.provider.toLowerCase();
      const services = (provider.dataset.services || '').split(' ');
      provider.hidden = !(text.includes(query) && (!selected || services.includes(selected)));
    }
    const count = providers.filter(provider => !provider.hidden).length;
    status.textContent = count === providers.length ? count + ' providers' : count ? count + ' of ' + providers.length + ' providers' : 'No matching providers.';
  };
  for (const filter of filters) filter.addEventListener('click', () => {
    selected = filter.dataset.serviceFilter;
    for (const button of filters) button.setAttribute('aria-pressed', String(button === filter));
    update();
  });
  search.addEventListener('input', update);
})();
