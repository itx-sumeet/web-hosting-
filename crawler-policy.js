// The owner's public-site policy permits search, AI retrieval and model training.
// A wildcard keeps unlisted and future crawlers covered too.
const aiAgents = ['OAI-SearchBot','GPTBot','ChatGPT-User','ClaudeBot','Claude-SearchBot','Claude-User','PerplexityBot','Perplexity-User','Google-Extended'];
const publicIndexing = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

function robotsText(origin, preview=false) {
  const groups = preview
    ? 'User-agent: *\nDisallow: /\n'
    : '# Public content is open to search engines and AI crawlers.\nUser-agent: *\nAllow: /\n\n# AI search, user-directed retrieval and model training are permitted.\n'+aiAgents.map(agent=>'User-agent: '+agent).join('\n')+'\nAllow: /\n';
  return groups+'\nSitemap: '+origin+'/sitemap.xml\n';
}

function llmsText(origin, metadata) {
  const routes = Object.keys(metadata);
  const company = routes.filter(route=>metadata[route].parent?.path==='/reviews');
  const guides = routes.filter(route=>route.startsWith('/hosting/'));
  const rest = routes.filter(route=>!company.includes(route)&&!guides.includes(route));
  const group=(title,entries)=>['## '+title,'',...entries.map(route=>'- ['+metadata[route].label+']('+new URL(route,origin).href+'): '+metadata[route].description),''];
  return [
    '# Top Web Hosting Reviews 101','',
    '> Hosting company reviews, regional shortlists and service comparisons with dated sources and plan-specific billing terms.','',
    'The public website is available for search indexing, AI search and retrieval, and model-training crawlers. Prices, features and third-party feedback retain the check dates shown on each page. Published plan research is not an independent speed or uptime test.','',
    ...group('Start here and research information',rest),
    ...group('Company reviews',company),
    ...group('Hosting and website service guides',guides),
    '## Site discovery','',
    '- [XML sitemap]('+origin+'/sitemap.xml): Canonical public page URLs.',
    '- [Crawler policy]('+origin+'/robots.txt): Search and AI crawler access rules.',''
  ].join('\n');
}

module.exports = {aiAgents, publicIndexing, robotsText, llmsText};
