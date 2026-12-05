// The canonical domain was confirmed by the site owner on 19 November 2026.
const origin = new URL(process.env.SITE_URL || 'https://www.topwebhostingreviews101.com/');
if (!['https:', 'http:'].includes(origin.protocol) || origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash) {
  throw new Error('SITE_URL must be a public HTTP(S) origin without a path, query or credentials.');
}
module.exports = {
  origin: origin.origin,
  name: 'Top Web Hosting Reviews 101',
  favicon: '/favicon.png',
  touchIcon: '/apple-touch-icon.png',
  language: 'en',
  author: {name: 'top web hosting reviews.', email: 'click2sumeet5660@gmail.com', path: '/about#editorial'},
  socialImage: '/images/19e65ebeea5e6ce184bc.png',
  preview: process.env.VERCEL_ENV === 'preview'
};
