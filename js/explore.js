(function(){
  const SpaceEye=window.SpaceEye; const {qs}=SpaceEye.get('utils'); let renderer=null, active=null;
  function card(c){ return `<article class="card constellation-card" data-id="${c.id}"><div class="mini-stars"></div><p class="eyebrow">${c.latinName}</p><h3>${c.name}</h3><p>${c.mythology.slice(0,140)}...</p><span class="tag">${c.season}</span><span class="tag">${c.culture}</span><span class="tag">${c.mainStars.length} звёзд</span><div class="card-actions"><a class="btn ghost" href="constellation.html?id=${c.id}">Подробнее</a><button class="btn primary add" data-id="${c.id}">Добавить</button></div></article>`; }
  async function drawResults(){
    const q=qs('#searchInput').value; const season=qs('#seasonFilter').value; const culture=qs('#cultureFilter').value;
    try{ const list=await SpaceEye.get('data').searchConstellations(q,{season,culture}); qs('#cardsGrid').innerHTML=list.map(card).join(''); qs('#emptyState').hidden=list.length>0; if(list[0]) showPreview(list[0]); }
    catch(e){ qs('#cardsGrid').innerHTML=`<article class="card"><h3>Ошибка загрузки</h3><p>${e.message}</p></article>`; }
  }
  function showPreview(c){ active=c; qs('#previewTitle').textContent=c.name; qs('#previewHint').textContent=`${c.latinName}: ${c.mainStars.map(s=>s.name).slice(0,3).join(', ')}`; renderer.render(c,{year:qs('#timeSlider').value}); }
  async function init(){
    renderer=SpaceEye.get('canvasConstellation').createRenderer(qs('#constellationCanvas'),qs('#starTooltip'));
    qs('#searchBtn').addEventListener('click',drawResults); ['searchInput','seasonFilter','cultureFilter'].forEach(id=>qs('#'+id).addEventListener('input',drawResults));
    qs('#timeSlider').addEventListener('input',e=>{ qs('#yearOutput').textContent=e.target.value; if(active) renderer.setYear(e.target.value); });
    qs('#cardsGrid').addEventListener('click',async e=>{ const card=e.target.closest('.constellation-card'); const add=e.target.closest('.add'); if(add){ const c=await SpaceEye.get('data').getConstellationById(add.dataset.id); await SpaceEye.get('db').addToCollection(c); add.textContent='Добавлено'; return; } if(card){ const c=await SpaceEye.get('data').getConstellationById(card.dataset.id); showPreview(c); } });
    qs('#overlayBtn').addEventListener('click',()=>{ const a=qs('#cultureA').value,b=qs('#cultureB').value; qs('#overlayText').innerHTML=`<span style="color:#31d6ff">${a}</span> и <span style="color:#d7bcff">${b}</span>: линии на карте можно интерпретировать как два слоя одного участка неба. В демо данные культур ограничены локальным JSON.`; });
    drawResults();
  }
  document.addEventListener('DOMContentLoaded',init);
})();
