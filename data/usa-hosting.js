const providers = require('./usa-hosting-providers.json');
const existingIds = new Set(require('./provider-research').providers.map(p => p.id));
const featuredIds = ['hostinger','bigcloudy','bluehost','siteground','dreamhost','godaddy','namecheap','inmotion-hosting','hostgator','wp-engine','greengeeks'];
const additionalIds = ['kinsta','scalahosting','ultahost','hosting','liquid-web','cloudways','hostwinds','ionos'];
const byId = Object.fromEntries(providers.map(p => [p.id, p]));
const labels = {all:'All hosting',shared:'Shared hosting','managed-wordpress':'Managed WordPress',cloud:'Cloud & VPS'};
module.exports = {
  checked:'2026-12-03', providers, byId, featuredIds, additionalIds, labels,
  featured:featuredIds.map(id=>byId[id]), additional:additionalIds.map(id=>byId[id]),
  newProviders:providers.filter(p=>!existingIds.has(p.id))
};
