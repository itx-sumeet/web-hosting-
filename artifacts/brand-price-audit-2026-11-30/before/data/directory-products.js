// Each directory filter uses one named product and its own checked offer.
// Existing price records remain the source of truth; no shared-price fallback.
const details = require('./provider-details.json');
const catalogue = require('./provider-catalogue');
const research = require('./provider-research');
const standouts = require('./provider-standouts.json');
const services = require('./provider-services.json');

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
  return [id,{name:provider.name,products}];
}));

// Additional WooCommerce evidence checked on 21 November 2026.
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
companies.hostinger.products.woocommerce = {
  label:'Managed WooCommerce',plan:'Unlimited',
  description:'WooCommerce hosting with store setup, daily backups and a CDN on the Unlimited plan.',
  price:'US$2.79/mo',term:'48 months prepaid; US$133.92 upfront; renews at US$16.99/mo',
  features:['50 GB NVMe on the Unlimited card','Daily backups and restore tools','CDN included','One-click WooCommerce installation','Automatic updates and vulnerability scanning'],
  source:'https://www.hostinger.com/woocommerce-hosting',checked:'2026-11-21',status:'confirmed',
  note:'Unlimited allowances follow fair-use terms. The named card specifies 50 GB; broader FAQ storage wording differs.'
};
companies.hosting.products.woocommerce = {
  label:'Managed WooCommerce',plan:'Entry configuration',
  description:'A managed WooCommerce platform with Cloudflare Enterprise, caching and store-maintenance tools.',
  price:null,term:'Monthly or yearly options; current price requires confirmation',
  features:['1 WordPress install; 20 GB NVMe','Automatic WordPress and WooCommerce updates','Daily backups; 14-day retention','Staging, WP Rocket and Object Cache Pro','Cloudflare Enterprise CDN and firewall'],
  source:'https://hosting.com/hosting/platforms/hosting-for-wordpress/woocommerce-hosting/',checked:'2026-11-21',status:'price-unconfirmed',
  note:'The product page lists features but did not expose a readable price. Request a WooCommerce quote.'
};
companies.dreamhost.products.woocommerce = {
  ...fromProduct(product('dreamhost','wordpress')),
  label:'DreamPress for WooCommerce',
  description:'DreamHost recommends DreamPress for WooCommerce stores; plugins and extensions can add separate costs.',
  features:['WooCommerce setup through the WordPress installer','DreamPress 1: 1 website; 15 GB NVMe','Staging environment','Bunny CDN and daily backups','Third-party themes and extensions supported'],
  source:'https://www.dreamhost.com/hosting/online-store/',
  note:'The quoted offer is DreamPress 1, not the cheaper Ecwid/web-hosting offer. Paid store extensions cost extra.'
};
companies.ultahost.products.woocommerce = {
  label:'WooCommerce on eCommerce hosting',plan:'SHARED Starter',
  description:'UltaHost lists WooCommerce support on its eCommerce range; this offer uses the SHARED Starter card.',
  price:'US$4.39/mo',term:'Monthly card; advertised renewal US$4.39/month',
  features:['1 domain; 30 GB NVMe','WooCommerce platform support','LiteSpeed WordPress module','SSL and DDoS protection listed','WP-CLI, SSH and PHP version controls'],
  source:'https://ultahost.com/ecommerce-hosting',checked:'2026-11-21',status:'confirmed',
  note:'The page also lists VPS and dedicated products. This price applies only to its SHARED Starter card.'
};

module.exports = {labels,companies};
