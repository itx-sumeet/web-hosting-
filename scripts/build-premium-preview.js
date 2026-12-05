const fs = require('node:fs');
const path = require('node:path');
const research = require('../data/provider-research');
const catalogue = require('../data/provider-catalogue');
const editorial = require('../data/provider-editorial');
const standouts = require('../data/provider-standouts.json');
const photos = require('../data/guide-photography.json');

const fields = ['name', 'intro', 'renewal', 'billing', 'firstPayment', 'websites', 'storage', 'email', 'backups', 'extra'];
const providers = research.providers.map(provider => {
  const company = catalogue[provider.id];
  return {
    id: provider.id,
    name: provider.name,
    official: company.planSource,
    checked: company.planChecked,
    range: company.range,
    term: company.term,
    family: company.family,
    note: company.priceNote,
    overview: company.overview,
    highlights: company.highlights,
    features: company.features,
    categories: [...new Set(company.services.flatMap(service => service.categories))],
    plans: company.plans.map(plan => Object.fromEntries(fields.map(field => [field, plan[field]]))),
    editorial: editorial[provider.id],
    standouts: standouts.providers[provider.id],
    feedback: {
      trustpilot: provider.trustpilot,
      hostadvice: provider.hostadvice,
      hostingseekers: provider.hostingseekers
    },
    questions: provider.questions
  };
});

const data = {providers, photos, feedbackChecked: research.checked};
const directory = path.join(__dirname, '..', 'public', 'premium-preview');
fs.mkdirSync(directory, {recursive: true});
fs.writeFileSync(
  path.join(directory, 'data.js'),
  'window.PREMIUM_DATA = ' + JSON.stringify(data).replaceAll('<', '\\u003c') + ';\n'
);
console.log('Built the isolated preview data for ' + providers.length + ' providers.');
