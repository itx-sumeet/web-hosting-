/* Keep text and anchor targets below both bars, including expanded mobile headers. */
(() => {
  const root = document.querySelector('#hosting-glass-page.dx-site');
  if (!root) return;
  const masthead = root.querySelector(':scope > #home');
  const pages = [...root.querySelectorAll(':scope > [data-page]')];
  const bars = pages.map(page => ({page, nav: page.querySelector(':scope > .pg-jump-nav, :scope > .dx-chapters')}));
  const sync = () => {
    if (masthead) root.style.setProperty('--dx-masthead-height', Math.ceil(masthead.getBoundingClientRect().height) + 'px');
    for (const {page, nav} of bars) {
      page.style.setProperty('--dx-section-nav-height', (nav ? Math.ceil(nav.getBoundingClientRect().height) : 0) + 'px');
    }
  };
  sync();
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(sync);
    if (masthead) observer.observe(masthead);
    bars.forEach(({nav}) => { if (nav) observer.observe(nav); });
  }
  window.addEventListener('resize', sync, {passive:true});
  root.addEventListener('click', event => {
    if (event.target.closest('a[href*="#"]')) sync();
  }, true);
})();

/* Topic tracking enhances ordinary anchor links; all content works without JS. */
(() => {
  const nav = document.querySelector('.dx-chapters');
  if (!nav || !('IntersectionObserver' in window)) return;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  const visible = new Set();
  function setCurrent(id) {
    for (const link of links) {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
    const current = sections.filter(section => visible.has(section)).sort((a,b) => Math.abs(a.getBoundingClientRect().top - 170) - Math.abs(b.getBoundingClientRect().top - 170))[0];
    if (current) setCurrent(current.id);
  }, {rootMargin:'-145px 0px -35% 0px',threshold:0});
  sections.forEach(section => observer.observe(section));
  links.forEach(link => link.addEventListener('click', () => setCurrent(link.hash.slice(1))));
})();
