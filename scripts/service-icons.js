// Render original SVG artwork vendored from the sources in the catalogue.
// Brand marks keep their original filled shapes and colors; Tabler stays outlined.
const fs = require('node:fs');
const path = require('node:path');
const {icons} = require('../data/service-icon-catalogue');
const artwork = new Map(Object.entries(icons).map(([key, record]) => {
  const source = fs.readFileSync(path.join(__dirname, '../public/icons/services', record.file), 'utf8');
  const match = source.match(/<svg\b([^>]*)>([\s\S]*?)<\/svg>/);
  if (!match) throw new Error('Invalid service SVG: ' + record.file);
  const viewBox = record.viewBox || match[1].match(/\bviewBox="([^"]+)"/)?.[1];
  if (!viewBox) throw new Error('Missing SVG viewBox: ' + record.file);
  const fillRules = [...match[1].matchAll(/\b(?:fill-rule|clip-rule)="(?:evenodd|nonzero)"/g)].map(item => item[0]).join(' ');
  let body = match[2].replace(/<title\b[^>]*>[\s\S]*?<\/title>/g, '');
  if (['n8n', 'cloudflare'].includes(record.library)) {
    // This export clips to its exact canvas. Removing the redundant clip lets
    // the same unaltered path appear repeatedly without duplicate document IDs.
    body = body.replace(/<defs\b[^>]*>[\s\S]*?<\/defs>/g, '')
      .replace(/\sclip-path="url\(#[^"]+\)"/g, '');
  }
  if (/\bid="/.test(body)) throw new Error('Unexpected reusable SVG ID: ' + record.file);
  return [key, {record, viewBox, fillRules, body: body.trim()}];
}));

module.exports = function serviceIcon(kind) {
  const item = artwork.get(kind);
  if (!item) throw new Error('Missing sourced icon for service: ' + kind);
  const {record, viewBox, fillRules, body} = item;
  const variant = record.library === 'tabler' ? 'outline' : 'brand';
  const paint = variant === 'outline'
    ? 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'
    : 'fill="currentColor" stroke="none"';
  return `<svg class="pg-service-icon pg-service-icon-${variant}${record.wide ? ' pg-service-icon-wide' : ''}" data-service-icon="${kind}" data-icon-library="${record.library}" data-icon-name="${record.name}" width="26" height="26" viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet" ${paint}${fillRules ? ' ' + fillRules : ''} aria-hidden="true" focusable="false">${body}</svg>`;
};
