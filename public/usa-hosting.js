(() => {
  const root=document.querySelector('#us-hosting-comparison, #india-hosting-comparison');
  if(!root)return;
  const tools=root.querySelector('[data-us-tools]');
  const search=root.querySelector('[data-us-search]');
  const filters=[...root.querySelectorAll('[data-us-filter]')];
  const rows=[...root.querySelectorAll('[data-us-provider]')];
  const sections=[...root.querySelectorAll('[data-us-section]')];
  const status=root.querySelector('[data-us-status]');
  const empty=root.querySelector('[data-us-empty]');
  const normalize=value=>value.toLowerCase().replace(/[^a-z0-9]+/g,'');
  let kind='all';
  function update(){
    const query=normalize(search.value);
    let visible=0;
    rows.forEach(row=>{
      row.hidden=!(normalize(row.dataset.usName).includes(query)&&(kind==='all'||row.dataset.usKind===kind));
      if(!row.hidden)visible++;
    });
    sections.forEach(section=>section.hidden=![...section.querySelectorAll('[data-us-provider]')].some(row=>!row.hidden));
    filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.usFilter===kind)));
    status.textContent=visible+' '+(visible===1?'provider':'providers')+' '+(visible===rows.length?'to explore':visible===1?'matches your selection':'match your selection');
    empty.hidden=visible>0;
  }
  filters.forEach(button=>button.addEventListener('click',()=>{kind=button.dataset.usFilter;update();}));
  search.addEventListener('input',update);
  root.querySelector('[data-us-reset]').addEventListener('click',()=>{kind='all';search.value='';update();search.focus();});
  tools.hidden=false;
  update();
})();
