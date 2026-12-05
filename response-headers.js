// Apply the same baseline to HTML, static assets, redirects and error pages.
// The site uses inline code and a separately managed Tag Manager container;
// resource allowlists need their own audit before adding script-src/default-src.
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy': "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'"
};
const hsts = 'max-age=63072000';

module.exports = {securityHeaders, hsts};
