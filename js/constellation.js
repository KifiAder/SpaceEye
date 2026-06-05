(function(){
  const SpaceEye=window.SpaceEye; const {qs}=SpaceEye.get('utils'); let current=null, renderer=null, selected=[];
  function params(){ return new URLSearchParams(location.search); }
  function renderInfo(c){ qs('#title').textContent=c.name; qs('#latinName').textContent=c.latinName; qs('#mythology').textContent=c.mythology; qs('#scienceData').innerHTML=`<dt>Сезон</dt><dd>${c.season}</dd><dt>Культура</dt><dd>${c.culture}</dd><dt>Площадь</dt><dd>${c.area} кв. градусов</dd><dt>Главных звёзд</dt><dd>${c.mainStars.length}</dd>`; qs('#starsList').innerHTML=c.mainStars.map(s=>`<div class="star-row"><div><strong>${s.name}</strong><br><small>${s.temperature} K · ${s.distance} св. лет</small></div><span>${s.magnitude}</span></div>`).join(''); qs('#generatedMyth').textContent=SpaceEye.get('mythGenerator').generate(c); }
  async function init(){
    const id=params().get('id')||'orion'; current=await SpaceEye.get('data').getConstellationById(id); if(!current){ location.href='explore.html'; return; }
    await SpaceEye.get('db').addViewHistory({id:current.id,name:current.name}); renderInfo(current);
    renderer=SpaceEye.get('canvasConstellation').createRenderer(qs('#detailCanvas'),qs('#starTooltip')); renderer.render(current);
    qs('#addBtn').addEventListener('click',async()=>{ await SpaceEye.get('db').addToCollection(current); qs('#addBtn').textContent='В коллекции'; });
    qs('#audioBtn').addEventListener('click',async e=>{ const audio=SpaceEye.get('audio'); if(audio.isPlaying()){ audio.stop(); e.target.classList.remove('audio-active'); e.target.textContent='Звуки созвездия'; } else { await audio.play(current); e.target.classList.add('audio-active'); e.target.textContent='Пауза звука'; } });
    qs('#vrBtn').addEventListener('click',async()=>alert((await SpaceEye.get('xr').startVR()).message)); qs('#arBtn').addEventListener('click',async()=>alert((await SpaceEye.get('xr').startAR()).message));
    qs('#mythBtn').addEventListener('click',()=>qs('#generatedMyth').textContent=SpaceEye.get('mythGenerator').generate(current));
    qs('#timeSlider').addEventListener('input',e=>{ qs('#yearOutput').textContent=e.target.value; renderer.setYear(e.target.value); });
    qs('#detailCanvas').addEventListener('click',e=>{ const i=renderer.hitTest(e); if(i>=0 && !selected.includes(i)){ selected.push(i); renderer.setSelected(selected); } });
    qs('#saveAsterismBtn').addEventListener('click',async()=>{ const name=qs('#asterismName').value.trim(); if(!name||selected.length<2){ qs('#asterismStatus').textContent='Нужно имя и минимум две выбранные звезды.'; return; } await SpaceEye.get('db').addCustomAsterism({name,constellationId:current.id,starIndexes:selected}); qs('#asterismStatus').textContent='Астеризм сохранён.'; });
  }
  document.addEventListener('DOMContentLoaded',init);
})();
