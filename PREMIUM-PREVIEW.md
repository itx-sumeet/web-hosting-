# Premium design preview

Open `http://127.0.0.1:4173/premium-preview/` while the preview server is running.

The homepage and company page also open directly from `public/premium-preview/index.html` and `public/premium-preview/company.html`. The default company is Hostinger; the directory links to all ten company profiles. Hosting guide links open the existing public website.

This is the retained design reference, marked noindex. The approved design is now implemented in the main website through `scripts/premium-design.js`, `scripts/build-premium-assets.js` and the production premium styles. Existing research content, routes and metadata are preserved.

The visual direction combines pale lavender backgrounds, full-width dark plum header and footer, violet accents, Instrument Sans and Instrument Serif, photography, translucent interface panels, and restrained motion. The directory shows five features by default. The research panel, company highlights and guide cards use contrasting surfaces within the existing section order. Self-hosted fonts and the generated server photograph are included locally. Photography prompt and official Hostinger logo attribution are recorded in `public/premium-preview/assets/image-details.json`.

The directory supports search, product filters, feature disclosures, and a two-company comparison. Company pages include dated plan research, upfront commitments, renewal rates, editorial considerations, product highlights, attributed feedback and FAQs. Data comes from the project's existing provider research; this design pass does not refresh prices or external review snapshots.

To restart the server from the project root:

```powershell
node -e "require('./index').listen(4173, '127.0.0.1')"
```

To regenerate preview data after an approved research update:

```powershell
node scripts/build-premium-preview.js
```

Validation completed: desktop and mobile browser checks at 1440, 1024, 768, 390 and 320 pixels; all ten company pages; local file opening; keyboard menu and modal behavior; search, filters, and comparison; existing `npm test` suite.
