// Local suitability is separate from the dated global and regional offers.
// A published plan source is not a completed UAE availability or latency check.
const directory = require('./directory-products');
const uae = require('./uae-hosting');

module.exports = Object.fromEntries(directory.order.map(id => {
  const company = directory.companies[id];
  const offer = company.products.all;
  // Regional storefront facts must not qualify a separately sourced global offer.
  const regional = uae.byId[id];
  const local = regional?.source === offer.source ? regional : null;
  return [id, {
    provider: company.name,
    product: offer.plan || offer.label,
    offerSource: offer.source,
    offerChecked: offer.checked || null,
    uaeAvailability: {status: 'unverified', checked: null, source: null},
    productLocation: local?.locationPublished ? {status:'confirmed',checked:local.checked,source:local.locationSource} : {status: 'unverified', checked: null, source: null},
    aedBilling: local?.aedPublished ? {status:'confirmed',checked:local.checked,source:local.source} : {status: 'unverified', checked: null, source: null},
    dubaiPerformance: {status: 'not-measured', checked: null, source: null},
    ...(local ? {uaeProvider:true, companyBase:local.base, companySource:local.companySource} : {})
  }];
}));
