// Maintenance helper: vendor original, version-pinned SVG assets.
// Run only when intentionally updating icon sources; website builds stay offline.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const output = path.join(__dirname, '../public/icons/services');
const definitions = {
  vps: ['tabler', 'server-2'], dedicated: ['tabler', 'server'],
  cpanel: ['fontawesome', 'cpanel'], ecommerce: ['tabler', 'shopping-cart'],
  shared: ['tabler', 'network'], wordpress: ['fontawesome', 'wordpress-simple'],
  cloud: ['tabler', 'cloud'], reseller: ['tabler', 'users-group'],
  windows: ['fontawesome', 'windows'], applications: ['tabler', 'automation'],
  gaming: ['tabler', 'device-gamepad-2'], email: ['tabler', 'mail'],
  domains: ['tabler', 'world-www'], builders: ['tabler', 'browser-plus'],
  security: ['tabler', 'shield-lock'], professional: ['tabler', 'speakerphone'],
  storage: ['tabler', 'database-export'], performance: ['cloudflare', 'cloudflare'],
  'forex-vps': ['tabler', 'chart-candle'], 'seo-vps': ['tabler', 'seo'],
  'n8n-vps': ['n8n', 'n8n-connected-nodes'],
  'dmca-ignored-vps': ['tabler', 'file-certificate'], magento: ['fontawesome', 'magento'],
  server: ['tabler', 'server'], panel: ['tabler', 'layout-dashboard'],
  cart: ['tabler', 'shopping-cart'], grid: ['tabler', 'layout-grid'],
  document: ['tabler', 'file-text'], accounts: ['tabler', 'users']
};
async function read(url) {
  const response = await fetch(url, {headers: {'User-Agent': 'HostingGuideIconMaintenance'}, signal: AbortSignal.timeout(20000)});
  if (!response.ok) throw new Error(response.status+' downloading '+url);
  return response.text();
}
async function main() {
  const revisions = Object.fromEntries(await Promise.all([
    ['tabler', 'https://api.github.com/repos/tabler/tabler-icons/commits/main'],
    ['fontawesome', 'https://api.github.com/repos/FortAwesome/Font-Awesome/commits/7.x'],
    ['cloudflare', 'https://api.github.com/repos/cloudflare/cloudflare-docs/commits/production']
  ].map(async ([name,url])=>[name, JSON.parse(await read(url)).sha])));
  const assets = new Map();
  const icons = Object.fromEntries(await Promise.all(Object.entries(definitions).map(async ([key,[library,name]])=>{
    const file = library+'-'+name+'.svg';
    const url = library==='tabler'
      ? 'https://raw.githubusercontent.com/tabler/tabler-icons/'+revisions.tabler+'/icons/outline/'+name+'.svg'
      : library==='fontawesome'
        ? 'https://raw.githubusercontent.com/FortAwesome/Font-Awesome/'+revisions.fontawesome+'/svgs/brands/'+name+'.svg'
        : library==='cloudflare'
          ? 'https://raw.githubusercontent.com/cloudflare/cloudflare-docs/'+revisions.cloudflare+'/src/assets/logo.svg'
          : null;
    // The owner supplied this n8n artwork. Keep it through future source refreshes.
    if (!assets.has(file)) assets.set(file, library==='n8n'
      ? Promise.resolve(fs.readFileSync(path.join(output,file),'utf8'))
      : read(url));
    const svg = await assets.get(file);
    if (!/<svg\b/.test(svg) || /<script\b|<foreignObject\b|\bonload\s*=/i.test(svg)) throw new Error('Unexpected SVG content: '+file);
    const record = {file, library, name, source:library==='n8n' ? 'User-supplied SVG (2026-11-30)' : url, sha256:createHash('sha256').update(svg).digest('hex')};
    if (['cpanel','n8n-vps','performance'].includes(key)) record.wide = true;
    if (key==='cpanel') record.viewBox = '0 170 640 160';
    if (key==='n8n-vps') record.viewBox = '0 128 512 256';
    return [key, record];
  })));
  const licences = await Promise.all([
    ['TABLER-LICENSE.txt', 'https://raw.githubusercontent.com/tabler/tabler-icons/'+revisions.tabler+'/LICENSE'],
    ['FONT-AWESOME-LICENSE.txt', 'https://raw.githubusercontent.com/FortAwesome/Font-Awesome/'+revisions.fontawesome+'/LICENSE.txt']
  ].map(async ([file,url])=>[file,await read(url)]));
  fs.mkdirSync(output,{recursive:true});
  for (const [file,contents] of assets) fs.writeFileSync(path.join(output,file),await contents);
  for (const [file,contents] of licences) fs.writeFileSync(path.join(output,file),contents);
  const catalogue = {checked:'2026-11-30',revisions,brandReference:'User-supplied n8n SVG (2026-11-30)',notes:['Original visible SVG path geometry is preserved.','n8n uses the owner-supplied connected-node SVG in its original pink color. Its viewBox trims blank canvas space without changing its path.','The owner selected the original Cloudflare logo for CDN and performance tools. The asset comes from Cloudflare’s official documentation repository.','cPanel viewBox trims the source canvas whitespace without changing its path.'],icons};
  fs.writeFileSync(path.join(__dirname,'../data/service-icon-catalogue.json'),JSON.stringify(catalogue,null,2)+'\n');
  console.log('Saved '+assets.size+' sourced SVG files for '+Object.keys(icons).length+' icon mappings and their licence notices.');
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
