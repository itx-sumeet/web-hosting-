const fs = require('node:fs');
const path = require('node:path');
const data = require('../../data/uae-hosting');
async function main() {
  for (const provider of data.providers) {
    try {
      const url = provider.id === 'ehdf' ? provider.source : provider.official;
      const response = await fetch(url, {signal: AbortSignal.timeout(25000)});
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const html = await response.text();
      fs.writeFileSync(path.join(__dirname, provider.id + '.html'), html);
      const candidates = [...html.matchAll(/<(?:img|link)\b[^>]*>/gi)]
        .map(match => match[0]).filter(tag => /logo|apple-touch|icon|datafort/i.test(tag));
      console.log(JSON.stringify({id: provider.id, url: response.url, candidates: candidates.slice(0, 14)}));
    } catch (error) { console.log(JSON.stringify({id: provider.id, error: error.message, cause: error.cause?.code})); }
  }
}
main();
