// Shared presentation only: source amounts, precision and billing text stay exact.
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else {
    root.SitePricing = api;
    const refresh = () => document.querySelectorAll('.plan-price,.renewal,.plan-first-payment strong,.provider-facts dd,.provider-facts small,.company-key-facts dd,.pg-product-price,.pg-product-term,.pg-specialist-price strong,.pg-table td').forEach(api.formatElement);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh, {once:true});
    else refresh();
  }
})(typeof window === 'undefined' ? this : window, function () {
  const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
  function format(value) {
    const text = value == null ? '' : String(value);
    const matches = [...text.matchAll(/(AED\s+|US\$|\$|₹)(\d+(?:,\d{2,3})*(?:\.\d+)?)(\/(?:mailbox\/(?:month|mo)|(?:month|mo)(?: per mailbox)?|year|yr)(?![a-z]))?/gi)];
    if (!matches.length) return escape(text);
    const range = matches.length===2 && !text.slice(0,matches[0].index).trim() && /^[\s–—-]+$/.test(text.slice(matches[0].index+matches[0][0].length,matches[1].index));
    let result='', end=0;
    matches.forEach((match,index) => {
      const between=text.slice(end,match.index);
      result += range && index ? '<span class="pg-money-separator">'+escape(between)+'</span>' : escape(between);
      result += '<span class="pg-money"><span class="pg-money-currency'+(range&&index?' pg-money-repeat':'')+'">'+escape(match[1])+'</span><span class="pg-money-amount">'+escape(match[2])+'</span>'+(match[3]?'<span class="pg-money-period">'+escape(match[3])+'</span>':'')+'</span>';
      end=match.index+match[0].length;
    });
    const suffix=text.slice(end);
    const qualifier=suffix && !text.slice(0,matches[0].index).trim() ? '<span class="pg-price-qualifier">'+escape(suffix)+'</span>' : escape(suffix);
    return '<span class="pg-price-value'+(range?' pg-price-range':'')+'" data-price-value="'+escape(text)+'">'+result+qualifier+'</span>';
  }
  function write(element,value) { element.innerHTML=format(value); }
  function formatElement(element) {
    if (element.querySelector('.pg-price-value')) return;
    // Do not replace existing links, tables or other structured content.
    if (element.children.length || !/(?:AED\s+|US\$|\$|₹)\d/.test(element.textContent)) return;
    write(element,element.textContent);
  }
  return {format,write,formatElement};
});
