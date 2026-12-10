// Search intent and concise metadata for every public editorial page.
module.exports = {
  '/': {
    title: 'Web Hosting Reviews for Dubai | Plans, Costs & Comparisons',
    description: 'Explore 22 hosting company reviews for Dubai buyers. Compare published plans, full payment terms, features and dated evidence before choosing a web host.',
    label: 'Web hosting reviews for Dubai', type: 'CollectionPage',
    intent: 'Compare hosting providers and choose a suitable service'
  },
  '/top-10-hosting': {
    title: 'Top 10 Hosting: Regional Provider Shortlists',
    description: 'Explore hosting shortlists for your website. Compare India and USA hosting shortlists, provider plans, currencies, billing terms and server locations.',
    label: 'Top 10 Hosting', type: 'CollectionPage',
    intent: 'Find a regional hosting shortlist and compare providers for the intended audience',
    itemListName: 'Regional hosting shortlists',
    itemLinks: [{name: 'USA web hosting providers', path: '/top-10-web-hosting-providers-in-usa'}]
  },
  '/top-10-web-hosting-providers-in-usa': {
    title: 'Top 10 Web Hosting Providers in USA: Plans & Reviews',
    description: 'Compare web hosting providers for the USA. Explore the featured shortlist, additional options, current plan terms, U.S. locations and linked company reviews.',
    label: 'Top 10 USA hosting providers', type: 'CollectionPage',
    parent: {path: '/top-10-hosting', label: 'Top 10 Hosting'}
  },
  '/reviews': {
    title: 'Web Hosting Company Reviews: Plans, Features & Costs',
    description: 'Explore hosting company reviews, including the U.S. shortlist. Compare named plans, features, billing terms, location information and dated source evidence.',
    label: 'Hosting company reviews', type: 'CollectionPage'
  },
  '/hosting-types': {
    title: 'Hosting Guides: Find the Right Service for Your Website',
    description: 'Not sure which hosting you need? Explore 23 plain-English guides to hosting, email, domains and website tools, with links to relevant provider reviews.',
    label: 'Hosting types and guides', type: 'CollectionPage'
  },
  '/bigcloudy': {
    title: 'BigCloudy Review: Hosting Plans, Features & Pricing',
    description: 'Compare BigCloudy hosting plans, website limits, storage and email. Understand the backup exclusions and payment terms before choosing a plan.',
    label: 'BigCloudy review', related: ['hostinger', 'namecheap', 'ultahost']
  },
  '/bigrock': {
    title: 'BigRock Review: Hosting Options & Buying Guide',
    description: 'Explore BigRock hosting options and control panels. See which global prices and plan limits need a confirmed quote, plus the questions to ask before buying.',
    label: 'BigRock review', related: ['godaddy', 'namecheap', 'bluehost']
  },
  '/bluehost': {
    title: 'Bluehost Review: Hosting Plans, Features & Pricing',
    description: 'Compare Bluehost Starter, Business and eCommerce Essentials. Check storage, website limits, weekly backups, support and email terms before you buy.',
    label: 'Bluehost review', related: ['dreamhost', 'hostinger', 'hosting']
  },
  '/dreamhost': {
    title: 'DreamHost Review: Hosting Plans, Features & Pricing',
    description: 'Compare DreamHost Launch, Growth and Scale plans. See website limits, NVMe storage, daily backups and email costs, with clear advice on what to check.',
    label: 'DreamHost review', related: ['bluehost', 'hostinger', 'namecheap']
  },
  '/godaddy': {
    title: 'GoDaddy Review: Hosting Plans, Features & Pricing',
    description: 'Compare GoDaddy Economy, Deluxe and Ultimate plans. Understand website limits, storage, SSL options, backups and the full cost before choosing.',
    label: 'GoDaddy review', related: ['bigrock', 'namecheap', 'bluehost']
  },
  '/hosting': {
    title: 'Hosting.com Review: Plans, Features & Pricing',
    description: 'Compare Hosting.com Starter, Pro and Max plans, storage, email and backups. Check Hosting Panel options, developer tools and one-year offer terms.',
    label: 'Hosting.com review', related: ['bluehost', 'hostinger', 'ultahost']
  },
  '/hostinger': {
    title: 'Hostinger Review: Hosting Plans, Features & Pricing',
    description: 'Compare Hostinger Premium, Unlimited and Cloud Startup. Check storage, websites, backups, email and the four-year upfront payment before you choose.',
    label: 'Hostinger review', related: ['bigcloudy', 'hosting', 'dreamhost']
  },
  '/namecheap': {
    title: 'Namecheap Review: Shared Hosting Plans & Features',
    description: 'Compare Namecheap Stellar, Stellar Plus and Stellar Business by websites, storage, email and backup coverage. Check trial terms and standard prices.',
    label: 'Namecheap review', related: ['dreamhost', 'godaddy', 'bigcloudy']
  },
  '/ultahost': {
    title: 'UltaHost Review: Shared Hosting Plans & Features',
    description: 'Compare UltaHost shared hosting plans by domains, NVMe storage, SSL and backups. Check billing terms, mailbox limits and what to confirm before buying.',
    label: 'UltaHost review', related: ['bigcloudy', 'hosting', 'hostinger']
  },
  '/compare': {
    title: 'Compare Web Hosting Plans, Prices & Features',
    description: 'Compare web hosting plans side by side. Check prices, website limits, storage, email and backups, then see the payment terms and costs that need confirmation.',
    label: 'Compare hosting plans', type: 'CollectionPage',
    intent: 'Compare hosting features and billing terms side by side'
  },
  '/compression': {
    title: 'Gzip & Brotli in Hosting Reviews: What to Compare',
    description: 'Understand compression claims in hosting reviews. Compare evidence by file size, tested plan, CDN path and conditions, using an illustrative sample.',
    label: 'Website compression guide',
    intent: 'Understand Gzip, Brotli and hosting compression checks'
  },
  '/how-we-review': {
    title: 'How We Research Hosting Providers & Plans',
    description: 'See how we check hosting prices and features, use outside reviews and show missing facts. Find our sources, dates and the limits of our research.',
    label: 'How we research hosting',
    intent: 'Assess the sources, scope and limits of the hosting research'
  },
  '/about': {
    title: 'About top web hosting reviews. & Contact',
    description: 'Learn about top web hosting reviews., our hosting comparison approach, contact details and how to report a possible content error.',
    label: 'About and contact',
    intent: 'Learn about top web hosting reviews., understand the website and find a direct way to report a possible error.'
  }
};

const {categories, providersFor} = require('./hosting-categories');
const catalogue = require('./provider-catalogue');
for (const category of Object.values(categories)) {
  module.exports[category.path] = {
    title: category.seoTitle || category.label + ': What It Is, Uses & Companies',
    description: category.description,
    label: category.label, type: 'CollectionPage',
    intent: 'Understand ' + category.label + ', why to use it, practical use cases and relevant companies',
    parent: {path: '/hosting-types', label: 'Service guides'},
    providerIds: providersFor(category, catalogue).map(item => item.id),
    citations: [...new Set([...category.sources, ...(category.education.references || []), ...category.editorial.references].map(([,url]) => url))]
  };
}
module.exports['/hosting-types'].itemLinks = Object.values(categories).map(category => ({name: category.label, path: category.path}));
for (const id of Object.keys(catalogue)) module.exports['/' + id].parent = {path: '/reviews', label: 'Hosting reviews'};
const standouts = require('./provider-standouts.json');
for (const [id, entry] of Object.entries(standouts.providers)) module.exports['/' + id].description = entry.description;

// Keep each page focused on the question its reader needs answered.
const usaHosting = require('./usa-hosting');
const directory = require('./directory-products');
module.exports['/'].description = 'Find web hosting that fits your website. Compare '+directory.order.length+' companies by plans, prices, storage, backups and support, with clear reviews and buying guides.';
module.exports['/'].itemLinks = directory.order.map(id => ({name: directory.companies[id].name+' hosting review', path: '/'+id}));
module.exports['/'].itemListName = 'Hosting company reviews';
for(const p of usaHosting.newProviders){
  module.exports['/'+p.id]={
    title:p.name+' Review: U.S. Hosting Plans, Features & Costs',
    description:'Explore '+p.name+' hosting for a U.S. audience. Check '+p.plan+', payment terms, website limits, backups, support and the official sources.',
    label:p.name+' review', parent:{path:'/reviews',label:'Hosting reviews'},
    citations:[...new Set(p.sources.map(s=>s.url))]
  };
}
module.exports['/top-10-web-hosting-providers-in-usa'].itemLinks=[...usaHosting.featured,...usaHosting.additional].map(p=>({name:p.name+' hosting review',path:'/'+p.id}));
module.exports['/top-10-web-hosting-providers-in-usa'].itemListName='USA hosting provider shortlist';
module.exports['/reviews'].itemLinks=[...require('./provider-research').providers,...require('./additional-providers')].map(p=>({name:p.name+' hosting review',path:'/'+p.id}));
module.exports['/reviews'].itemListName='Hosting company reviews';
const indiaHosting=require('./india-hosting');
module.exports['/top-10-hosting'].itemLinks.push({name:'Top 10 web hosting providers in India',path:'/top-10-web-hosting-providers-in-india'});
module.exports['/top-10-web-hosting-providers-in-india']={title:'Top 10 Web Hosting Providers in India: Plans & Reviews',description:'Compare ten hosting providers for India, including Hostinger, BigCloudy and MilesWeb. Check rupee and dollar offers, payment terms, locations and company reviews.',label:'Top 10 India hosting providers',type:'CollectionPage',parent:{path:'/top-10-hosting',label:'Top 10 Hosting'},itemListName:'India hosting provider shortlist',itemLinks:indiaHosting.providers.map(p=>({name:p.name+' hosting review',path:'/'+p.id}))};
for(const p of indiaHosting.newProviders)module.exports['/'+p.id]={title:p.name+' Review: Hosting Plans, Features & Costs',description:'Read our '+p.name+' review for Indian website owners. Compare '+p.plan+', pricing terms, storage, backups, support and server-location details.',label:p.name+' review',parent:{path:'/reviews',label:'Hosting reviews'},citations:p.sources.map(s=>s.url)};
const uaeHosting = require('./uae-hosting');
module.exports[uaeHosting.comparisonPath] = {
  title:'UAE Web Hosting Providers: Local Companies, Plans & Reviews',
  description:'Compare eight UAE hosting providers, including BigCloudy, AEserver, Buzinessware and Tasjeel. Check business plans, enterprise services, locations and costs.',
  label:'UAE hosting providers',type:'CollectionPage',parent:{path:'/top-10-hosting',label:'Hosting shortlists'},
  itemListName:'UAE hosting provider shortlist',itemLinks:uaeHosting.providers.map(p=>({name:p.name+' hosting review',path:'/'+p.id}))
};
module.exports['/top-10-hosting'].itemLinks.unshift({name:'UAE hosting providers',path:uaeHosting.comparisonPath});
for (const p of uaeHosting.newProviders) module.exports['/'+p.id] = {
  title:p.name+' Review: UAE Hosting, Services & Costs',
  description:'Read the '+p.name+' UAE hosting review. Check its company location, selected service, server-location evidence, published costs, support and purchase terms.',
  label:p.name+' review',parent:{path:'/reviews',label:'Hosting reviews'},citations:p.sources.map(s=>s.url)
};
for (const [route, reader] of Object.entries(require('./reader-intent'))) {
  module.exports[route].intent = reader.goal;
}
module.exports['/how-we-review'].title = 'Hosting Review Method: Sources, Checks & Limits';
module.exports['/how-we-review'].label = 'Hosting review method';
module.exports['/how-we-review'].description = 'Understand how hosting plans, sources and payment terms are assessed. Read the research limits, selection approach and correction policy.';
module.exports['/about'].description = 'Learn about the publication behind these research-based hosting reviews, its source standards, editorial responsibility and correction contact.';
module.exports['/top-10-web-hosting-providers-in-usa'].title = 'USA Web Hosting Providers: Plans, Costs & Reviews';
module.exports['/top-10-web-hosting-providers-in-usa'].label = 'USA hosting providers';
module.exports['/top-10-web-hosting-providers-in-usa'].description = 'Compare 11 featured hosting providers and 8 additional USA options. Explore named plans, payment terms, server locations and source-based company reviews.';
for (const page of Object.values(module.exports)) {
  for (const field of ['title','description','label']) page[field] = require('../scripts/editorial-copy').text(page[field]);
}
