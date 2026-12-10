// Shortlist cards link to independent comparison pages.
const arrow = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';

module.exports = () => `  <div class="pg-top-ten-page" data-page="top-10-hosting" data-title="Top 10 Hosting" data-description="Explore hosting shortlists and compare providers for your website." hidden>
    <div class="pg-shell pg-inner-header tl-header">
      <header class="tl-hero">
        <div><p class="tl-eyebrow"><span></span> The hosting shortlist collection</p><h1 id="pg-top-ten-title" tabindex="-1">Top 10 hosting<br><em>by region.</em></h1></div>
        <div class="tl-hero-intro"><p>Choose a region to start.</p><p>Compare providers for the UAE, USA, or India. Each list explains its plans, locations, prices, and source dates. The order is not a ranking based on speed tests.</p><a href="/how-we-review">How we research hosting ${arrow}</a></div>
      </header>
    </div>
    <section class="pg-shell tl-collection" aria-labelledby="tl-collection-title">
      <div class="tl-section-heading"><h2 id="tl-collection-title">Explore the shortlists</h2><span>03 <span aria-hidden="true">/</span> Regional collections</span></div>
      <div class="tl-shortlist-grid">
      <a class="tl-feature-card tl-uae-card" href="/web-hosting-providers-in-uae" aria-labelledby="tl-uae-title" aria-describedby="tl-uae-description">
        <div class="tl-cover tl-uae-cover" aria-hidden="true"><img src="/design/dubai-daylight-hero-v2.jpg" width="1448" height="1086" alt="" loading="lazy"><div class="tl-cover-title"><strong>UAE<span>.</span></strong></div></div>
        <div class="tl-card-copy"><h2 id="tl-uae-title">Closer to home.<br>Hosting in <em>the UAE.</em></h2><p id="tl-uae-description">Compare ${require('../data/uae-hosting').providers.length} local providers, from business websites to enterprise infrastructure. Company locations, server choices and source-based reviews.</p><div class="tl-card-footer"><span class="tl-card-cta">View comparison ${arrow}</span></div></div>
      </a>
      <a class="tl-feature-card" href="/top-10-web-hosting-providers-in-usa" aria-labelledby="tl-usa-title" aria-describedby="tl-usa-description">
        <div class="tl-cover" aria-hidden="true">
          <svg class="tl-globe" viewBox="0 0 520 400" fill="none" aria-hidden="true">
            <defs><radialGradient id="tl-globe-light"><stop stop-color="#bea4e3" stop-opacity=".22"/><stop offset="1" stop-color="#bea4e3" stop-opacity="0"/></radialGradient></defs>
            <circle cx="260" cy="195" r="177" fill="url(#tl-globe-light)"/>
            <g stroke="#bd9de0" stroke-opacity=".3"><circle cx="260" cy="195" r="146"/><ellipse cx="260" cy="195" rx="88" ry="146"/><ellipse cx="260" cy="195" rx="34" ry="146"/><ellipse cx="260" cy="195" rx="146" ry="57"/><ellipse cx="260" cy="195" rx="146" ry="108"/><path d="M114 195h292M260 49v292"/></g>
            <ellipse cx="260" cy="195" rx="221" ry="75" transform="rotate(-28 260 195)" stroke="#d2b2f2" stroke-opacity=".5" stroke-dasharray="3 8"/>
            <g fill="#e2c8ff"><circle cx="118" cy="271" r="5"/><circle cx="387" cy="106" r="5"/><circle cx="350" cy="308" r="3"/></g>
          </svg>
          <div class="tl-cover-title"><strong>USA<span>.</span></strong></div>
        </div>
        <div class="tl-card-copy">
          <h2 id="tl-usa-title">Hosting providers in <em>the USA.</em></h2>
          <p id="tl-usa-description">Compare 11 featured providers and 8 additional options by plans, payment terms and U.S. server locations.</p>
          <div class="tl-card-footer"><span class="tl-card-cta">View comparison ${arrow}</span></div>
        </div>
      </a>
      <a class="tl-feature-card" href="/top-10-web-hosting-providers-in-india" aria-labelledby="tl-india-title" aria-describedby="tl-india-description">
        <div class="tl-cover" aria-hidden="true">
          <svg class="tl-globe" viewBox="0 0 520 400" fill="none" aria-hidden="true">
            <defs><radialGradient id="tl-india-globe-light"><stop stop-color="#bea4e3" stop-opacity=".22"/><stop offset="1" stop-color="#bea4e3" stop-opacity="0"/></radialGradient></defs>
            <circle cx="260" cy="195" r="177" fill="url(#tl-india-globe-light)"/>
            <g stroke="#bd9de0" stroke-opacity=".3"><circle cx="260" cy="195" r="146"/><ellipse cx="260" cy="195" rx="88" ry="146"/><ellipse cx="260" cy="195" rx="34" ry="146"/><ellipse cx="260" cy="195" rx="146" ry="57"/><ellipse cx="260" cy="195" rx="146" ry="108"/><path d="M114 195h292M260 49v292"/></g>
            <ellipse cx="260" cy="195" rx="221" ry="75" transform="rotate(-28 260 195)" stroke="#d2b2f2" stroke-opacity=".5" stroke-dasharray="3 8"/>
            <g fill="#e2c8ff"><circle cx="118" cy="271" r="5"/><circle cx="387" cy="106" r="5"/><circle cx="350" cy="308" r="3"/></g>
          </svg>
          <div class="tl-cover-title"><strong>India<span>.</span></strong></div>
        </div>
        <div class="tl-card-copy">
          <h2 id="tl-india-title">Top 10 hosting in <em>India.</em></h2>
          <p id="tl-india-description">Compare local and global hosting options for your Indian website.</p>
          <div class="tl-card-footer"><span class="tl-card-cta">View comparison ${arrow}</span></div>
        </div>
      </a>
      </div>
    </section>
    <section class="pg-shell tl-guidance" aria-labelledby="tl-guidance-title">
      <div class="tl-guidance-heading"><p class="tl-eyebrow">A little clarity goes a long way</p><h2 id="tl-guidance-title">Choose with<br><em>the full picture.</em></h2></div>
      <div class="tl-guidance-items">
        <article><span class="tl-step">01</span><div><h3>Start with your audience.</h3><p>Look at the server locations available for your selected plan and the people your website needs to reach.</p></div></article>
        <article><span class="tl-step">02</span><div><h3>Look beyond the first price.</h3><p>Compare the upfront payment, renewal, backups and email costs. The smallest monthly figure is only part of the bill.</p></div></article>
        <article><span class="tl-step">03</span><div><h3>Find the right kind of hosting.</h3><p>Shared, managed WordPress and cloud services suit different needs. <a href="/hosting-types">Explore the service guides ${arrow}</a></p></div></article>
      </div>
    </section>
  </div>\n\n`;
