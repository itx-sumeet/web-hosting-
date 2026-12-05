const bigcloudy = require('../data/bigcloudy-images.json');
const {providers} = require('../data/provider-screenshots.json');

// BigRock deliberately retains its existing images until global captures are available.
module.exports = id => id === 'bigcloudy' ? bigcloudy : providers[id];
