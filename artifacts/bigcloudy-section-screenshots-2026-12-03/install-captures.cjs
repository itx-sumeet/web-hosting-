const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../..');
const imageFile = path.join(root, 'data/bigcloudy-images.json');
const images = JSON.parse(fs.readFileSync(imageFile, 'utf8'));
const entries = [
  ['hero', 'hero', '#hero-section', 'Official homepage section', 'BigCloudy global homepage section showing its hosting offer, website navigation and promotional banner.', 'BigCloudy.com homepage. Captured 3 December 2026.'],
  ['plans', 'plans', '#pricing', 'Official shared-hosting plans', 'BigCloudy global shared-hosting section with USA selected, four plans, US-dollar prices and a 36-month term.', 'Global website, US-dollar prices · USA location · 36-month term. Captured 3 December 2026.'],
  ['features', 'features-section', '#home-hosting-tools', 'Official website feature cards', 'BigCloudy global website section showing app installation, backup and restore, developer tools and CloudLinux hosting.', 'BigCloudy.com feature section. Captured 3 December 2026. Plan limits and backup terms apply.']
];
const records = entries.map(([section, stem, selector, label, alt, caption]) => {
  const responseFile = section === 'features' ? 'features-capture-response.json' : stem + '-capture-response.json';
  const response = JSON.parse(fs.readFileSync(path.join(__dirname, responseFile), 'utf8'));
  assert.equal(response.status, 'success');
  assert.equal(new URL(response.data.url).hostname, 'www.bigcloudy.com');
  assert.equal(response.redirects.length, 0, 'Capture must stay on the global website');
  const bytes = fs.readFileSync(path.join(__dirname, stem + '-remote.png'));
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  assert.ok(width >= 1200 && height > 400, 'Screenshot must be readable at desktop resolution');
  const file = '/images/bigcloudy/global-' + section + '-section-2026-12-03.png';
  fs.writeFileSync(path.join(root, 'public', file), bytes);
  images[section] = {
    file, width, height, kind: 'screenshot', section, label, alt, caption,
    captured: '2026-12-03',
    sourcePage: 'https://www.bigcloudy.com/' + (section === 'hero' ? '' : selector),
    finalSourceUrl: response.data.url,
    captureService: section === 'features' ? 'https://image.thum.io/' : 'https://api.microlink.io/',
    captureResponse: path.relative(root, path.join(__dirname, responseFile)).replaceAll('\\', '/'),
    selector,
    sha256: crypto.createHash('sha256').update(bytes).digest('hex')
  };
  if (section === 'features') {
    // The first service verified the global source and copy but missed lazy images.
    // The second service loaded those images; retain its original viewport and crop.
    const capture = JSON.parse(fs.readFileSync(path.join(__dirname, 'features-thum-response.json')));
    assert.equal(capture.status, 200);
    assert.equal(new URL(capture.source).hostname, 'www.bigcloudy.com');
    delete images[section].finalSourceUrl;
    images[section].sourceVerification = images[section].captureResponse;
    images[section].captureResponse = path.relative(root, path.join(__dirname, 'features-thum-response.json')).replaceAll('\\', '/');
    images[section].crop = {x:60, y:150, width:1320, height:660};
    images[section].pixelChanges = 'Section crop only; no content, prices or branding altered.';
  }
  return {...images[section], bytes: bytes.length};
});
images.checked = '2026-12-03';
images.scope = 'Actual screenshots of the global BigCloudy.com homepage, shared-hosting plans and feature section, captured by a remote browser without regional redirects. The plan capture shows USA, US-dollar prices and 36 months. Images remain static, with no image links or enlargement controls. These dated captures do not change the separately checked plan facts.';
fs.writeFileSync(imageFile, JSON.stringify(images, null, 2) + '\n');
fs.writeFileSync(path.join(__dirname, 'capture-manifest.json'), JSON.stringify(records, null, 2) + '\n');
console.log(JSON.stringify(records.map(({section, file, width, height}) => ({section, file, width, height}))));
