
async function fetchJSON(url){
  const res = await fetch(url, {cache:'no-store'});
  if(!res.ok) throw new Error('fetch failed '+url);
  return res.json();
}
window.CMS_DATA = { site: null, products: [] };

(async()=>{
  try{
    const base = (window.APP_CONFIG && window.APP_CONFIG.baseDataUrl) || "";
    const site = await fetchJSON(`${base}/site.json`);
    window.CMS_DATA.site = site;

    const nameEl = document.getElementById('footerName');
    if(nameEl) nameEl.textContent = site.title || 'Moto44';
    const addrEl = document.getElementById('footerAddress');
    if(addrEl) addrEl.textContent = site.address || '';
    const phoneEl = document.getElementById('footerPhone');
    if(phoneEl) phoneEl.textContent = (site.phone || '').trim();
    const waFloat = document.getElementById('waFloat');
    const waNum = (site.whatsapp || site.phone || '').replace(/[^0-9]/g,'');
    if(waFloat && waNum){ waFloat.href = `https://wa.me/${waNum}`; }

    const index = await fetchJSON(`${base}/products/index.json`).catch(()=>({items:[]}));
    const items = index.items || [];
    const prods = [];
    for(const it of items){
      try{ prods.push(await fetchJSON(`${base}/products/${it.file}`)); }catch(e){}
    }
    window.CMS_DATA.products = prods;
    if(typeof window.renderProductsFromCMS === 'function'){
      window.renderProductsFromCMS(prods);
    }
  }catch(err){ console.error('CMS runtime error', err); }
})();
