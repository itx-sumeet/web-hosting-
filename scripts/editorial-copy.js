const replacements = require('../data/editorial-voice.json');

function text(value) {
  let result = String(value);
  for (const [before, after] of replacements) result = result.split(before).join(after);
  return result;
}

function html(value) {
  // Keep URLs, attributes, code, structured data and comparison models intact.
  return value.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>|<[^>]+>|[^<]+/gi,
    part => part.startsWith('<') ? part : text(part));
}

module.exports = {text, html};
