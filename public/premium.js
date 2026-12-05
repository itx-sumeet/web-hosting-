(() => {
  const normalizeSearch = value => String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const findSearchSuggestions = (entries, query, limit = 6) => {
    const normalized = normalizeSearch(query);
    if (!normalized) return ['/hostinger','/hosting/wordpress','/compare','/hosting/cpanel'].map(path => entries.find(entry => entry.path===path)).filter(Boolean).slice(0,limit);
    const words = normalized.split(/\s+/);
    return entries.map(entry => {
      const title = normalizeSearch(entry.title);
      const searchable = title+' '+normalizeSearch(entry.keywords || '');
      if (!words.every(word => searchable.includes(word))) return null;
      const score = (title===normalized?1000:title.startsWith(normalized+' ')?300:title.startsWith(normalized)?200:(' '+title+' ').includes(' '+normalized+' ')?150:title.includes(normalized)?100:0)+words.filter(word=>title.includes(word)).length*20+(entry.type==='Company review'?5:entry.type==='Service guide'?2:0);
      return {entry,score};
    }).filter(Boolean).sort((a,b)=>b.score-a.score || a.entry.title.localeCompare(b.entry.title)).slice(0,limit).map(match=>match.entry);
  };
  if (typeof module!=='undefined' && module.exports) module.exports={findSearchSuggestions};
  if (typeof document==='undefined') return;

  const header=document.querySelector('.site-header');
  if(window.location.pathname.startsWith('/hosting/')) header?.querySelector('[data-nav="hosting-types"]')?.setAttribute('aria-current','location');
  const navBar=header?.querySelector('nav.header-nav');
  if(header){
    let lastScrollY=window.scrollY || 0;
    const syncHeaderScroll=()=>{
      const y=Math.max(0,window.scrollY || 0);
      header.dataset.scrolled=String(y>24);
      if(y<=24) header.dataset.scrollDir='up';
      else if(y>lastScrollY+3) header.dataset.scrollDir='down';
      else if(y<lastScrollY-3) header.dataset.scrollDir='up';
      lastScrollY=y;
    };
    window.addEventListener('scroll',syncHeaderScroll,{passive:true});
    syncHeaderScroll();
  }
  if(navBar){
    const movePill=link=>{
      navBar.style.setProperty('--nav-pill-x',link.offsetLeft+'px');
      navBar.style.setProperty('--nav-pill-w',link.offsetWidth+'px');
      navBar.style.setProperty('--nav-pill-o','1');
    };
    const hidePill=()=>navBar.style.setProperty('--nav-pill-o','0');
    navBar.querySelectorAll('a').forEach(link=>{
      link.addEventListener('pointerenter',()=>movePill(link));
      link.addEventListener('focus',()=>movePill(link));
    });
    navBar.addEventListener('pointerleave',hidePill);
    navBar.addEventListener('focusout',event=>{if(!navBar.contains(event.relatedTarget))hidePill();});
  }
  const menu=header?.querySelector('.menu-toggle');
  const closeMenu=()=>{header?.classList.remove('menu-open');menu?.setAttribute('aria-expanded','false');};
  if(menu){
    header.classList.add('menu-ready');
    menu.addEventListener('click',()=>{
      const open=header.classList.toggle('menu-open');
      menu.setAttribute('aria-expanded',String(open));
      if(open) header.querySelector('nav a')?.focus();
    });
    header.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',closeMenu));
    document.addEventListener('keydown',event=>{if(!event.defaultPrevented&&event.key==='Escape'&&header.classList.contains('menu-open')){closeMenu();menu.focus();}});
    document.addEventListener('pointerdown',event=>{if(!header.contains(event.target))closeMenu();});
    header.addEventListener('focusout',event=>{if(!header.contains(event.relatedTarget))closeMenu();});
    window.matchMedia('(max-width: 1200px)').addEventListener('change',closeMenu);
  }

  const searchForm=header?.querySelector('.header-search');
  if(searchForm){
    const searchToggle=header.querySelector('.header-search-toggle');
    const mobileSearch=window.matchMedia('(max-width: 760px)');
    const input=searchForm.querySelector('input');
    const panel=searchForm.querySelector('.header-search-panel');
    const results=searchForm.querySelector('[role="listbox"]');
    const caption=searchForm.querySelector('.header-search-caption');
    const empty=searchForm.querySelector('.header-search-empty');
    const clear=searchForm.querySelector('.header-search-clear');
    const searchStatus=searchForm.querySelector('[role="status"]');
    const entries=JSON.parse(document.querySelector('#site-search-index')?.textContent || '[]');
    let suggestions=[], active=-1;
    function closeSearch(){
      panel.hidden=true;
      input.setAttribute('aria-expanded','false');
      input.removeAttribute('aria-activedescendant');
      active=-1;
    }
    function closeMobileSearch(restoreFocus=false){
      closeSearch();
      header.classList.remove('search-open');
      searchToggle?.setAttribute('aria-expanded','false');
      searchToggle?.setAttribute('aria-label','Search');
      if(restoreFocus)searchToggle?.focus();
    }
    if(searchToggle){
      header.classList.add('search-ready');
      searchToggle.addEventListener('click',()=>{
        if(header.classList.contains('search-open'))closeMobileSearch();
        else{
          closeMenu();
          header.classList.add('search-open');
          searchToggle.setAttribute('aria-expanded','true');
          searchToggle.setAttribute('aria-label','Close search');
          input.focus();
        }
      });
      mobileSearch.addEventListener('change',()=>{
        const hadFocus=searchForm.contains(document.activeElement)||document.activeElement===searchToggle;
        closeMobileSearch();
        if(hadFocus)(mobileSearch.matches?searchToggle:input).focus({preventScroll:true});
      });
    }
    function selectSuggestion(index){
      active=index;
      [...results.children].forEach((option,i)=>option.setAttribute('aria-selected',String(i===active)));
      if(active<0) input.removeAttribute('aria-activedescendant');
      else {
        input.setAttribute('aria-activedescendant',results.children[active].id);
        results.children[active].scrollIntoView({block:'nearest'});
      }
    }
    function renderSuggestions(){
      suggestions=findSearchSuggestions(entries,input.value);
      active=-1;
      results.replaceChildren();
      input.removeAttribute('aria-activedescendant');
      clear.hidden=!input.value;
      caption.textContent=input.value.trim()?'Suggested pages':'Popular pages';
      empty.hidden=!!suggestions.length;
      suggestions.forEach((entry,index)=>{
        const option=document.createElement('li');
        option.className='header-search-option';
        option.id='site-search-option-'+index;
        option.setAttribute('role','option');
        option.setAttribute('aria-selected','false');
        const link=document.createElement('a');
        link.href=entry.path;
        link.tabIndex=-1;
        const title=document.createElement('span');
        title.textContent=entry.title;
        const type=document.createElement('span');
        type.className='header-search-type';
        type.textContent=entry.type;
        link.append(title,type);
        link.addEventListener('click',closeSearch);
        option.append(link);
        results.append(option);
      });
      panel.hidden=false;
      input.setAttribute('aria-expanded','true');
      searchStatus.textContent=suggestions.length?suggestions.length+' suggested pages available. Use the up and down arrow keys to choose a page.':'No matching pages. Try another company or service.';
    }
    function openSuggestion(){
      if(panel.hidden)renderSuggestions();
      if(!input.value.trim()&&active<0)return;
      const selected=suggestions[active<0?0:active];
      if(selected){closeSearch();window.location.assign(selected.path);}
    }
    input.addEventListener('focus',()=>{closeMenu();renderSuggestions();});
    input.addEventListener('input',renderSuggestions);
    input.addEventListener('keydown',event=>{
      if(event.isComposing)return;
      if(event.key==='ArrowDown'||event.key==='ArrowUp'){
        event.preventDefault();
        if(panel.hidden)renderSuggestions();
        if(suggestions.length)selectSuggestion(event.key==='ArrowDown'?(active+1)%suggestions.length:active<=0?suggestions.length-1:active-1);
      }else if(event.key==='Enter'){
        event.preventDefault();openSuggestion();
      }else if(event.key==='Escape'){
        event.preventDefault();event.stopPropagation();
        if(mobileSearch.matches&&header.classList.contains('search-open'))closeMobileSearch(true);
        else closeSearch();
      }
    });
    searchForm.addEventListener('submit',event=>{event.preventDefault();openSuggestion();});
    clear.addEventListener('click',()=>{input.value='';input.focus();renderSuggestions();});
    results.addEventListener('mousedown',event=>{if(event.button===0)event.preventDefault();});
    searchForm.addEventListener('focusout',event=>{
      if(!searchForm.contains(event.relatedTarget)&&event.relatedTarget!==searchToggle){
        if(mobileSearch.matches)closeMobileSearch();else closeSearch();
      }
    });
    document.addEventListener('pointerdown',event=>{
      if(!searchForm.contains(event.target)&&!searchToggle?.contains(event.target)){
        if(mobileSearch.matches)closeMobileSearch();else closeSearch();
      }
    });
    menu?.addEventListener('click',()=>{if(mobileSearch.matches)closeMobileSearch();else closeSearch();});
  }

  // Product comparisons keep the category selected in the directory.
  const productComparison=document.querySelector('#pg-product-comparison');
  if(productComparison){
    const params=new URLSearchParams(window.location.search);
    const type=params.get('type');
    const index=JSON.parse(document.querySelector('#directory-product-index').textContent);
    if(type!=='all' && Object.hasOwn(index.labels,type)){
      const available=Object.keys(index.companies).filter(id=>Object.hasOwn(index.companies[id].products,type));
      const pickers=[...productComparison.querySelectorAll('[data-product-picker]')];
      const requested=[params.get('first'),params.get('second')];
      const chosen=[];
      pickers.forEach((control,i)=>{
        control.replaceChildren(...available.map(id=>{
          const option=document.createElement('option');option.value=id;option.textContent=index.companies[id].name;return option;
        }));
        const id=available.includes(requested[i])&&!chosen.includes(requested[i])?requested[i]:available.find(id=>!chosen.includes(id));
        control.value=id;chosen.push(id);
      });
      document.querySelectorAll('[data-standard-comparison]').forEach(el=>el.hidden=true);
      document.querySelectorAll('a[href="#pg-side-by-side-title"]').forEach(link=>link.setAttribute('href','#pg-product-comparison-title'));
      const hero=document.querySelector('#pg-compare-title').closest('header');
      document.querySelector('#pg-compare-title').textContent='Compare '+index.labels[type]+' hosting offers';
      hero.querySelector('.pg-hero-copy').textContent='Compare the selected product from each company, with its own features, advertised price and billing term.';
      hero.querySelectorAll('.pg-meta').forEach(el=>el.hidden=true);
      document.querySelector('#pg-product-comparison-title').textContent=index.labels[type]+' offers side by side';
      productComparison.hidden=false;
      function updateProductComparison(announce=false){
        const selected=pickers.map(control=>control.value);
        pickers.forEach((control,i)=>{
          [...control.options].forEach(option=>option.disabled=option.value===selected[1-i]);
          const company=index.companies[control.value], product=company.products[type];
          productComparison.querySelectorAll('[data-product-company]')[i].textContent=company.name;
          for(const key of ['label','plan','price','term','features','checked','note']){
            const cell=productComparison.querySelectorAll('[data-product-field="'+key+'"]')[i];
            if(key==='features'){
              const list=document.createElement('ul');
              list.append(...product.features.map(feature=>{const li=document.createElement('li');li.textContent=feature;return li;}));
              cell.replaceChildren(list);
            }else { const value=product[key] || (key==='price'?'Quote required':key==='note'?'Confirm the current order, taxes and optional extras.':'Confirm selected offer'); if(window.SitePricing) window.SitePricing.write(cell,value); else cell.textContent=value; }
          }
          productComparison.querySelectorAll('[data-product-source-title]')[i].textContent=company.name+' · '+product.label;
          const source=productComparison.querySelectorAll('[data-product-source]')[i];source.href=product.source;
          const review=productComparison.querySelectorAll('[data-product-review]')[i];review.href='/'+control.value;review.textContent='Read the '+company.name+' review';
        });
        if(announce) document.querySelector('#pg-product-comparison-status').textContent='Comparing '+selected.map(id=>index.companies[id].name).join(' and ')+' '+index.labels[type]+' offers.';
      }
      pickers.forEach(control=>control.addEventListener('change',()=>updateProductComparison(true)));
      updateProductComparison();
    }
  }

  const scrollTopButton=document.querySelector('#pg-scroll-top');
  if(scrollTopButton){
    const numberNode=scrollTopButton.querySelector('[data-scroll-number]');
    const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let targetPercent=0, displayedPercent=0, frameId=0;
    const readScrollPercent=()=>{
      const doc=document.documentElement;
      const maxScroll=Math.max(0,doc.scrollHeight-window.innerHeight);
      return maxScroll>0?Math.min(100,Math.max(0,(window.scrollY/maxScroll)*100)):0;
    };
    const renderPercent=value=>{
      const rounded=Math.round(value);
      if(numberNode) numberNode.textContent=String(rounded);
      scrollTopButton.dataset.scrolled=String(window.scrollY>16);
      scrollTopButton.setAttribute('aria-label','Back to top ('+rounded+'% scrolled)');
    };
    const stepPercent=()=>{
      frameId=0;
      const diff=targetPercent-displayedPercent;
      if(reducedMotion?.matches||Math.abs(diff)<0.35){
        displayedPercent=targetPercent;
        renderPercent(displayedPercent);
        return;
      }
      displayedPercent+=diff*0.22;
      renderPercent(displayedPercent);
      frameId=window.requestAnimationFrame(stepPercent);
    };
    const syncScrollPercent=(immediate=false)=>{
      targetPercent=readScrollPercent();
      if(immediate||reducedMotion?.matches){
        if(frameId){window.cancelAnimationFrame(frameId);frameId=0;}
        displayedPercent=targetPercent;
        renderPercent(displayedPercent);
        return;
      }
      if(!frameId) frameId=window.requestAnimationFrame(stepPercent);
    };
    window.addEventListener('scroll',()=>syncScrollPercent(false),{passive:true});
    window.addEventListener('resize',()=>syncScrollPercent(true),{passive:true});
    document.addEventListener('toggle',()=>syncScrollPercent(false),true);
    syncScrollPercent(true);
    scrollTopButton.addEventListener('click',()=>{
      window.scrollTo({top:0,behavior:reducedMotion?.matches?'auto':'smooth'});
      const heading=document.querySelector('#hosting-glass-page [data-page]:not([hidden]) h1');
      if(heading){
        heading.setAttribute('tabindex','-1');
        heading.focus({preventScroll:true});
      }
    });
  }

  // Enhance content already present in the HTML; never hide it while waiting
  // for JavaScript, scrolling, or animation support.
  const motionRoot=document.querySelector('#hosting-glass-page [data-page]:not([hidden])');
  if(motionRoot){
    const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
    const revealed=new WeakSet();
    const running=new Set();
    const revealTargets='.pg-section-head, .section-heading, .provider-card, .guide-card, .pg-card, .pg-card-copy, .pg-research-card, .pg-category-provider, .pg-service-definition, .pg-service-reasons, .pg-use-case, .pg-specialist-card, .pg-guide-alternatives > article, .pg-editorial-alternatives > article, .pg-faq-introduction, .pg-faq-panel, .tl-feature-card, .us-host-row';
    let observer;
    const syncMotion=()=>{
      observer?.disconnect();
      running.forEach(animation=>animation.cancel());
      running.clear();
      if(motionPreference.matches||!window.IntersectionObserver||!window.Element?.prototype.animate)return;
      observer=new window.IntersectionObserver(entries=>{
        if(motionPreference.matches)return;
        let sequence=0;
        entries.forEach(entry=>{
          if(!entry.isIntersecting)return;
          const element=entry.target;
          observer.unobserve(element);
          if(revealed.has(element))return;
          revealed.add(element);
          if(element.contains(document.activeElement))return;
          // Fast scrolls and anchor jumps should show content immediately,
          // rather than fading a card that has already reached the reading area.
          if(element.getBoundingClientRect().top<window.innerHeight*.8)return;
          const animation=element.animate([
            {opacity:.8,translate:'0 12px'},
            {opacity:1,translate:'0 0'}
          ],{duration:680,delay:Math.min(sequence++*50,100),easing:'cubic-bezier(.4,0,.2,1)',fill:'backwards'});
          running.add(animation);
          const complete=()=>running.delete(animation);
          animation.addEventListener('finish',complete,{once:true});
          animation.addEventListener('cancel',complete,{once:true});
        });
      },{threshold:0,rootMargin:'0px 0px 120px 0px'});
      motionRoot.querySelectorAll(revealTargets).forEach(element=>{
        if(revealed.has(element)||element.parentElement.closest(revealTargets))return;
        // Keep the initial view static, including headings and above-fold cards.
        if(element.getClientRects().length&&element.getBoundingClientRect().top<window.innerHeight){
          revealed.add(element);
          return;
        }
        observer.observe(element);
      });
    };
    motionPreference.addEventListener('change',syncMotion);
    syncMotion();
  }

  const grid=document.querySelector('#provider-grid');
  if(!grid)return;
  const cards=[...grid.querySelectorAll('[data-provider-id]')];
  const search=document.querySelector('#provider-search');
  const status=document.querySelector('#directory-status');
  const more=document.querySelector('#providers-more');
  const emptyDirectory=document.querySelector('#providers-empty');
  const filters=[...document.querySelectorAll('[data-filter]')];
  const selected=new Set();
  const tray=document.querySelector('#compare-tray');
  const compare=document.querySelector('#compare-open');
  let filter='all', expanded=false;
  function selection(){
    tray.hidden=!selected.size;
    document.querySelector('#compare-selection').textContent=[...selected].map(id=>cards.find(c=>c.dataset.providerId===id).dataset.companyName).join(' + ');
    compare.disabled=selected.size!==2;
    const label=filters.find(button=>button.dataset.filter===filter)?.textContent || '';
    document.querySelector('#compare-context').textContent=filter==='all'?'Compare named hosting plans and billing terms.':'Compare the selected '+label+' offers and billing terms.';
    cards.forEach(c=>{const input=c.querySelector('[data-compare]');input.checked=selected.has(c.dataset.providerId);input.disabled=selected.size===2&&!input.checked;});
  }
  function render(){
    const query=search.value.trim().toLowerCase();
    const matches=cards.filter(c=>{
      const panel=c.querySelector('[data-product-view="'+filter+'"]');
      const searchable=filter==='all'?c.dataset.search:c.dataset.companyName+' '+(panel?.textContent || '');
      return !!panel&&searchable.toLowerCase().includes(query);
    });
    const visible=expanded||query||filter!=='all'?matches:matches.slice(0,6);
    cards.forEach(c=>{
      c.hidden=!visible.includes(c);
      c.querySelectorAll('[data-product-view]').forEach(panel=>panel.hidden=panel.dataset.productView!==filter);
    });
    const label=filters.find(button=>button.dataset.filter===filter)?.textContent || '';
    status.textContent=!matches.length?'No matching companies':visible.length===matches.length?visible.length+' '+(visible.length===1?'company':'companies')+(filter==='all'?' to explore':' with '+label+' offers'):'Showing '+visible.length+' of '+matches.length+' companies';
    emptyDirectory.hidden=!!matches.length;
    more.hidden=expanded||!!query||filter!=='all';
  }
  filters.forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;filters.forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',String(b===button));});for(const id of selected){if(!cards.find(c=>c.dataset.providerId===id).querySelector('[data-product-view="'+filter+'"]'))selected.delete(id);}render();selection();}));
  search.addEventListener('input',render);
  more.addEventListener('click',()=>{expanded=true;render();});
  grid.addEventListener('change',event=>{const input=event.target.closest('[data-compare]');if(!input)return;if(input.checked&&selected.size<2)selected.add(input.dataset.compare);else selected.delete(input.dataset.compare);selection();});
  document.querySelector('#compare-clear').addEventListener('click',()=>{selected.clear();selection();});
  compare.addEventListener('click',()=>{if(selected.size===2){const ids=[...selected];location.assign('/compare?first='+encodeURIComponent(ids[0])+'&second='+encodeURIComponent(ids[1])+(filter==='all'?'':'&type='+encodeURIComponent(filter)));}});
  render();
})();
