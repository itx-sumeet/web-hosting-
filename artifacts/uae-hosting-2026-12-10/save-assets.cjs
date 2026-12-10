const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const root = path.resolve(__dirname, '../..');
const manifestPath = path.join(root, 'data/company-logo-assets.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const providers = require('../../data/uae-hosting').byId;
const assets = [
  ['aeserver', 'https://www.aeserver.com/wp-content/uploads/2026/08/cropped-favicon-192x192-1-192x192.png', 192, 192],
  ['buzinessware', 'https://assets.buzinessware.com/bw/bw.svg', 1000, 1000],
  ['bigbang-its', 'https://its.ae/wp-content/uploads/2020/05/bigbang-logo.svg', 160, 20],
  ['gcc-web-hosting', 'https://www.gccwebhosting.com/reference/0499311d19e13d84.svg', 0, 0],
  ['aspgulf', 'https://www.aspgulf.com/wp-content/themes/twentytwenty/assets/img/fav/apple-touch-icon.png', 180, 180],
  ['ehdf', 'https://www.midisgroup.com/wp-content/uploads/2021/03/ehdf-logo.svg', 0, 0]
];
async function main() {
  for (let [id, url, width, height] of assets) {
    const response = await fetch(url, {signal: AbortSignal.timeout(25000)});
    if (!response.ok) throw new Error(id + ': HTTP ' + response.status);
    let bytes = Buffer.from(await response.arrayBuffer());
    let extension = new URL(url).pathname.endsWith('.svg') ? '.svg' : '.png';
    if (extension === '.svg') {
      const svg = bytes.toString();
      if (!/<svg\b/.test(svg) || /<script\b|<foreignObject\b|\bonload\s*=/i.test(svg)) throw new Error(id + ': unsuitable SVG');
      const box = svg.match(/viewBox=["']([\d.\s,-]+)["']/i)?.[1].trim().split(/[\s,]+/).map(Number);
      width = box?.[2] || Number(svg.match(/\bwidth=["']([\d.]+)/)?.[1]) || width;
      height = box?.[3] || Number(svg.match(/\bheight=["']([\d.]+)/)?.[1]) || height;
      if (!(width > 0 && height > 0)) throw new Error(id + ': missing SVG dimensions');
      if (/<use\b/i.test(svg)) {
        const {Resvg} = require('@resvg/resvg-js');
        const png = new Resvg(svg, {fitTo: {mode: 'width', value: 1200}}).render();
        bytes = png.asPng(); width = png.width; height = png.height; extension = '.png';
      }
    }
    const file = '/logo/official/' + id + extension;
    fs.writeFileSync(path.join(root, 'public', file), bytes);
    manifest.companies[id] = {file, width, height, shape: width / height > 1.5 ? 'wide' : 'square',
      sourcePage: id === 'ehdf' ? providers[id].source : providers[id].official,
      sourceAsset: url, checked: '2026-12-10', sha256: createHash('sha256').update(bytes).digest('hex')};
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
    console.log(JSON.stringify({id, file, bytes: bytes.length, width, height}));
  }
  const response = await fetch('https://my.tasjeel.ae/store/cpanel-web-hosting', {signal: AbortSignal.timeout(25000)});
  console.log('Tasjeel store status:', response.status);
  if (response.ok) {
    const html = await response.text();
    fs.writeFileSync(path.join(__dirname, 'tasjeel-store.html'), html);
    console.log(JSON.stringify([...html.matchAll(/<img\b[^>]*>/gi)].map(m => m[0]).filter(t => /logo|tasjeel/i.test(t)).slice(0, 8)));
  }
}
main().catch(error => {console.error(error.message); process.exitCode = 1;});
