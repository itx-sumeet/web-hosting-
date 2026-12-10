// Each directory filter uses one named product and its own checked offer.
// Existing price records remain the source of truth; no shared-price fallback.
const details = require('./provider-details.json');
const catalogue = require('./provider-catalogue');
const research = require('./provider-research');
const standouts = require('./provider-standouts.json');
const services = require('./provider-services.json');
const additionalProviders = require('./additional-providers');
const companyLogo = require('./company-logos');

const labels = {all:'All companies',wordpress:'WordPress',vps:'VPS',woocommerce:'WooCommerce'};
const fromProduct = product => ({
  label:product.name, plan:product.plan, description:product.purpose,
  price:product.price, term:product.term, features:product.features.flatMap(feature=>feature.split('; ')),
  source:product.source, checked:product.checked, status:product.status,
  note:product.note || ''
});
const product = (id, category, name) => details.providers[id].products.find(p => p.category===category && (!name || p.name===name));
const companies = Object.fromEntries(research.providers.map(provider => {
  const id = provider.id, family = catalogue[id];
  const wordpress = product(id,'wordpress');
  const vps = product(id,'vps',id==='hosting'?'Unmanaged Linux VPS':undefined);
  const products = {
    all:{label:'Published hosting range',plan:null,description:standouts.providers[id].teaser,
      price:family.range,term:family.term,features:family.highlights.slice(0,5),
      source:family.planSource,checked:family.planChecked,status:family.plans.length?'confirmed':'global-unconfirmed',note:''}
  };
  if(wordpress) products.wordpress = fromProduct(wordpress);
  else {
    const listing = services.providers[id].services.find(p=>p.key==='wordpress-hosting');
    if(listing) products.wordpress = {label:'WordPress hosting',plan:null,
      description:'A documented WordPress offering; current global plan details need confirmation.',
      price:null,term:'Request the global plan, billing term and full invoice',
      features:['Confirm WordPress website and storage limits','Confirm updates, backups and restore tools'],
      source:listing.source,checked:listing.checked || services.providers[id].checked,
      status:'global-unconfirmed',note:'Current global WordPress specifications and prices are unverified.'};
  }
  if(vps) products.vps = fromProduct(vps);
  const woo = details.providers[id].products.find(p=>/WooCommerce/i.test(p.name));
  if(woo) products.woocommerce = fromProduct(woo);
  return [id,{name:provider.name,logo:companyLogo(id).file,logoShape:companyLogo(id).shape,products}];
}));

// Additional WooCommerce evidence checked on 30 November 2026.
// These are product-page observations, not checkout or performance tests.
companies.bigcloudy.products.woocommerce.features = [
  '10 websites; 150 GB disk storage','20 email accounts',
  'Managed WooCommerce and one-click installer','LiteSpeed and Cloudflare CDN',
  'SSL and Storefront theme support listed'
];
companies.bluehost.products.woocommerce.features = [
  'Subscriptions and recurring payments','Memberships and gated content',
  'Courses and digital downloads','Secure checkout and payment tools',
  'Commerce tools pre-installed; built-in SEO tools'
];
companies.dreamhost.products.woocommerce = {
  ...fromProduct(product('dreamhost','wordpress')),
  label:'DreamPress for WooCommerce',
  description:'DreamHost recommends DreamPress for WooCommerce stores; plugins and extensions can add separate costs.',
  features:['WooCommerce setup through the WordPress installer','DreamPress 1: 1 website; 15 GB NVMe','Staging environment','Bunny CDN and daily backups','Third-party themes and extensions supported'],
  source:'https://www.dreamhost.com/hosting/online-store/',
  note:'The quoted offer is DreamPress 1, not the cheaper Ecwid/web-hosting offer. Paid store extensions cost extra.'
};

// Reuse the named, dated offers already published on the additional reviews.
// A provider appears in a service tab only when that product is documented.
for(const provider of additionalProviders) {
  const category = provider.category==='managed-wordpress'?'Managed WordPress':provider.category==='vps'?'VPS hosting':provider.category==='cloud'?'Cloud hosting':'Shared hosting';
  const offer = {
    label:category,plan:provider.plan,description:provider.summary,
    price:provider.price,term:provider.term,features:provider.features,
    source:provider.source,checked:provider.checked,
    status:provider.price?'confirmed':'global-unconfirmed',
    note:provider.price?provider.tradeoff:'Current prices need confirmation. Ask for the total due today and the renewal bill for the selected plan.'
  };
  const products={all:offer};
  if(['managed-wordpress','wordpress'].includes(provider.category))products.wordpress=offer;
  if(provider.category==='vps')products.vps=offer;
  companies[provider.id]={name:provider.name,logo:companyLogo(provider.id).file,logoShape:companyLogo(provider.id).shape,products};
}

const order = ['hostinger','bigcloudy','bluehost','dreamhost','hosting','namecheap','godaddy','ultahost','bigrock',...additionalProviders.map(p=>p.id)];
const readingCopy = require('./plain-language-copy');
for (const id of order) {
  const description = readingCopy.cardSummary(id);
  if (description) companies[id].products.all = {...companies[id].products.all, description};
}
module.exports = {labels,companies,order};
