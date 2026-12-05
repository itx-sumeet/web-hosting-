// Page-specific introductions share a layout without changing dated product facts.
module.exports = ({research, catalogue, escape}) => html => {
  const count = Object.keys(require('../data/hosting-categories').categories).length;
  const pages = {
    'pg-reviews-title': {label:'Company reviews', title:'Find your shortlist', items:[`${Object.keys(require('../data/directory-products').companies).length} company profiles`,'Plan features and full prices','Customer feedback with source dates'], href:'/compare', action:'Compare hosting plans'},
    'pg-hosting-types-title': {label:'Help choosing',title:'Start with what you need',items:[`${count} plain-English guides`,'Features and costs explained','Provider reviews to explore'],href:'/reviews',action:'Read provider reviews'},
    'pg-compare-title': {label:'Plan comparison',title:'Look beyond the monthly rate',items:['Match the product and billing term','Compare capacity and included tools','Check the full first payment'],href:'#pg-side-by-side-title',action:'Compare two plans'},
    'pg-lab-title': {label:'Website performance',title:'Understand the speed results',items:['The named plan and test file','The CDN and cache conditions','The encoding actually measured'],href:'#pg-compression-choices',action:'Read the compression guide'},
    'pg-methods-title': {label:'Our research method',title:'Know where the facts come from',items:['Official global product information','Customer feedback and outside reviews','Check dates and unanswered questions'],href:'#pg-methods-sources',action:'Explore the source policy'},
    'pg-about-title': {label:'About this website',title:'Written by top web hosting reviews.',items:['Hosting comparisons in plain English','Published sources you can inspect','A direct contact for corrections'],href:'#contact',action:'Contact top web hosting reviews.'}
  };
  return html.replace(/<header class="pg-inner-hero pg-glass(?: pg-utility-hero)?">([\s\S]*?)<\/header>/g,(whole,body)=>{
    const copy = body.match(/<!-- Hero copy -->([\s\S]*?)<!-- End hero copy -->/)?.[1] ?? body;
    const id = copy.match(/<h1\b[^>]*id="([^"]+)"/)?.[1];
    const p = pages[id];
    if(!p)throw new Error('Missing hero design for '+id);
    const labelledCopy = /class="pg-eyebrow"/.test(copy) ? copy : `<p class="pg-eyebrow">${escape(p.label)}</p>${copy}`;
    return `<header class="pg-inner-hero pg-glass pg-utility-hero"><div class="pg-utility-copy"><!-- Hero copy -->${labelledCopy}<!-- End hero copy --></div><aside class="pg-utility-aside"><p class="pg-eyebrow">${escape(p.label)}</p><h2>${escape(p.title)}</h2><ul>${p.items.map(item=>`<li>${escape(item)}</li>`).join('')}</ul><a href="${p.href}">${escape(p.action)}</a></aside></header>`;
  });
};
