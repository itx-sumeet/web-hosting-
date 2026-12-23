# Source fixes to apply

The generated `hosting-demo.html` and `README.md` were updated on 23 December 2026. The Windows file access in this chat cannot edit `.js` program files directly, so apply the source changes below before running `npm run content:refresh`. Otherwise regeneration will overwrite the generated HTML fixes.

## 1. `scripts/dubai-design.js`: Dubai-first homepage hero

Replace the hero eyebrow, H1, introduction and actions with:

```html
<p class="eyebrow">DUBAI AND UAE FIRST</p>
<h1 id="pg-title" tabindex="-1">Web hosting reviews<br><span>for Dubai.</span></h1>
<p>Start with UAE providers, then compare global companies where they fit. Check server location, AED or other billing currency, VAT, first payment, renewal price and plan limits before you choose.</p>
<div class="hero-actions"><a class="button button-dark" href="/web-hosting-providers-in-uae">Compare UAE providers</a><a class="button button-outline" href="#providers">See all company reviews</a></div>
```

## 2. `scripts/dubai-design.js`: BigCloudy global versus UAE offer

In `buyerNotes(id)`, before the final return for non-UAE offers, add:

```js
const scopeNote = id === 'bigcloudy'
  ? 'This review covers the separately sourced global BigCloudy offer. The UAE collection records the UAE storefront and AED pricing separately, so do not mix the two offers when comparing the final bill.'
  : 'UAE availability, UAE servers, and AED billing are not confirmed for this offer.';
```

Then use `${scopeNote}` in the paragraph instead of the fixed UAE availability sentence.

## 3. `data/seo-pages.js`: metadata direction

- Homepage description: `Compare web hosting for Dubai and the UAE first, then global providers. Check 29 companies by server location, billing currency, plans, renewal prices, backups and support.` Keep the company count dynamic in code.
- `/top-10-hosting` description: `Explore hosting shortlists for your website. Compare UAE, USA and India hosting providers by plans, currencies, billing terms and server locations.`

## 4. `scripts/editorial-policies.js`: commercial disclosure

Add this section to the About page after the editorial judgment paragraph:

```html
<h3>Commercial disclosure</h3>
<p>Provider links are included so readers can inspect the source offer. Any affiliate, referral, sponsorship or paid-placement arrangement must be clearly labelled where it appears and must not change the source-based findings, limitations or correction process. Inclusion in a shortlist is not a paid ranking, and list order is not presented as a measured performance ranking.</p>
```

In the review method, replace the paid promotion sentence with:

> Any affiliate, referral, sponsorship or paid-placement arrangement must be clearly labelled where it appears and kept separate from the source-based judgment. Commercial arrangements must not remove limitations, change source dates or alter the correction process.

Update the editorial policy date to 23 December 2026.

## 5. `scripts/top-ten-hosting.js`: Dubai guidance

Add a fourth guidance item after step 03:

```html
<article><span class="tl-step">04</span><div><h3>For Dubai, check the local details.</h3><p>Start with the <a href="/web-hosting-providers-in-uae">UAE provider collection</a>. Confirm the origin-server location, AED invoice total, VAT treatment, renewal price, support hours, migration scope and backup restore process. A UAE office or nearby CDN does not prove where the website will run.</p></div></article>
```

## 6. `scripts/uae-company-review.js`: UAE buyer checklist

In the buying section, after the paragraph beginning `Request the exact product`, add:

```html
<h3>Dubai and UAE buyer checklist</h3>
<ul>
  <li><strong>Final bill:</strong> confirm the AED total, VAT treatment, setup fees, licence charges and renewal invoice.</li>
  <li><strong>Server and data location:</strong> confirm the production origin, backup location and any data-residency requirement in writing.</li>
  <li><strong>Support:</strong> confirm support hours, language, escalation route and what managed work is included.</li>
  <li><strong>Migration and exit:</strong> confirm migration scope, downtime responsibility, account ownership and how website, email and DNS data can be exported.</li>
  <li><strong>Recovery:</strong> confirm backup frequency, retention, restore time and whether restores are charged.</li>
</ul>
```

## 7. Reconcile local and live before deployment

The live sitemap checked on 23 December 2026 contained WordPress and Node.js provider pages plus Kamatera, HostArmada, InterServer, OVHcloud and Heroku. This local build contains the UAE collection and seven UAE reviews instead. Merge or intentionally retire those live-only routes in source before deploying, then run:

```sh
npm run content:refresh
npm test
npm run seo:check
npm run seo:audit
```
