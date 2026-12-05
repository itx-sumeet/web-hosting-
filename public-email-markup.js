// Cloudflare otherwise turns public/example email text into crawlable links to
// /cdn-cgi/l/email-protection, which returns 404 on the deployed site.
// Opt out for individual public addresses, without changing zone settings.
// https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/
module.exports = function publicEmailMarkup(html) {
  const body = /<body\b[^>]*>/i.exec(html);
  if(!body)return html;
  const start = body.index + body[0].length;
  const protect = value => '<!--email_off-->'+value+'<!--/email_off-->';
  const tokens = /<!--email_off-->[\s\S]*?<!--\/email_off-->|<(?:script|style|textarea|noscript)\b[^>]*>[\s\S]*?<\/(?:script|style|textarea|noscript)\s*>|<a\b[^>]*\bhref\s*=\s*["']mailto:[^"']*["'][^>]*>[\s\S]*?<\/a\s*>|<!--[\s\S]*?-->|<[^>]*>|[^<]+/gi;
  return html.slice(0,start)+html.slice(start).replace(tokens,part=>{
    if(/^<a\b[^>]*\bhref\s*=\s*["']mailto:/i.test(part))return protect(part);
    if(part.startsWith('<'))return part;
    return /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(part)?protect(part):part;
  });
};
