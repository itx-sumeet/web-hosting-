# Service icon sources

The original downloaded SVG files are retained in this directory. Source URLs,
repository revisions and SHA-256 checksums are recorded in
`data/service-icon-catalogue.json` at the project root.

- Generic service symbols: Tabler Icons, MIT licence. See `TABLER-LICENSE.txt`.
- cPanel, WordPress, Windows and Magento marks: Font Awesome Free Brands,
  CC BY 4.0 for icons. See the attribution comments in each SVG and
  `FONT-AWESOME-LICENSE.txt`.
- n8n: connected-node SVG supplied by the website owner on 30 November 2026.
  Its original path, even-odd fill rule and pink `#ea4b71` color are preserved.
  The renderer trims only blank space above and below the artwork so it fits
  the wider white tile. Asset refreshes retain this supplied file.
- CDN and performance tools: the original two-tone Cloudflare symbol, selected
  by the website owner, from Cloudflare's official documentation repository:
  https://github.com/cloudflare/cloudflare-docs/blob/production/src/assets/logo.svg.
  Its original orange colors and proportions are preserved.

For Cloudflare, the inline renderer removes only the export's redundant
full-canvas clipping definitions and references to avoid duplicate IDs when
the logos are reused. The visible artwork is unchanged.

The cPanel renderer trims blank canvas space using the SVG viewBox. No logo paths
are redrawn. Brand icons identify the subjects of independent editorial guides;
they do not identify these brands as owners of the comparison website.
