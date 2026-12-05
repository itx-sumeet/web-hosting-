const money = require('../public/price-format').format;
const {companies,labels} = require('../data/directory-products');

module.exports = ({escape,external}) => {
  const initial = ['hostinger','bigcloudy'];
  const rows = [['Selected product','label'],['Named plan','plan'],['Advertised price','price'],['Billing term','term'],['Product features','features'],['Source checked','checked'],['Before you choose','note']];
  const value = (product,key) => key==='features' ? product.features.join(' · ') : product[key] || (key==='price'?'Quote required':'Confirm selected offer');
  return `<section class="pg-shell pg-chunk" id="pg-product-comparison" aria-labelledby="pg-product-comparison-title" hidden>
    <div class="pg-section-head"><h2 id="pg-product-comparison-title" tabindex="-1">Compare product offers</h2></div>
    <p>Each column describes one named offer. Compare its payment period, included features and management responsibilities. A company-wide rating does not measure this product’s performance.</p>
    <div class="pg-pickers">${initial.map((selected,i)=>`<label>${i?'Second':'First'} company<select data-product-picker>${Object.entries(companies).map(([id,c])=>`<option value="${id}"${id===selected?' selected':''}>${escape(c.name)}</option>`).join('')}</select></label>`).join('')}</div>
    <p class="pg-sr" id="pg-product-comparison-status" role="status"></p>
    <div class="pg-table-frame" role="region" tabindex="0" aria-label="Scroll to compare the selected product offers"><table class="pg-table pg-product-comparison-table"><thead><tr><th scope="col">Product detail</th>${initial.map(id=>`<th scope="col" data-product-company>${escape(companies[id].name)}</th>`).join('')}</tr></thead><tbody>${rows.map(([label,key])=>`<tr><th scope="row">${label}</th>${initial.map(id=>`<td data-product-field="${key}">${money(value(companies[id].products.wordpress,key))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="pg-two-grid">${initial.map(id=>`<article class="pg-card pg-card-copy"><h3 data-product-source-title>${escape(companies[id].name)}</h3><p>${external(companies[id].products.wordpress.source,'Official product details').replace('<a ','<a data-product-source ')}<br><a data-product-review href="/${id}">Read the company review</a></p></article>`).join('')}</div>
    <script type="application/json" id="directory-product-index">${JSON.stringify({companies,labels}).replaceAll('<','\\u003c')}</script>
  </section>`;
};
