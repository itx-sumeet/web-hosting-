const path = require('node:path');

module.exports = function notFound(_req, res) {
  res.status(404).set({
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'no-store'
  }).sendFile(path.join(__dirname, 'views', '404.html'));
};
