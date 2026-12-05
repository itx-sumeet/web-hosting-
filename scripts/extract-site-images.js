const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');

// Move existing bytes into cacheable files without altering the images.
module.exports = (html, root) => {
  const directory = path.join(root, 'public', 'images');
  fs.mkdirSync(directory, {recursive: true});
  return html.replace(/src="data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)"/g, (_match, type, encoded) => {
    const bytes = Buffer.from(encoded, 'base64');
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 20);
    const name = hash + '.' + (type === 'jpeg' ? 'jpg' : type);
    const target = path.join(directory, name);
    if (!fs.existsSync(target)) fs.writeFileSync(target, bytes);
    return 'src="/images/' + name + '"';
  }).replace(/<img\b[^>]*\bsrc="[^"]+"[^>]*>/g, tag => tag.includes('decoding=') ? tag : tag.replace(/>$/, ' decoding="async">'));
};
